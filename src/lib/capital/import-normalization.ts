import { Dictionary } from '../i18n/dictionaries/vi'

export type TransactionType = 'BUY' | 'SELL' | 'DEPOSIT' | 'WITHDRAW' | 'FEE' | 'EXPENSE'
export type Direction = 'LONG' | 'SHORT'
export type AssetClass = 'crypto' | 'forex' | 'stock'

export interface NormalizedTrade {
  id?: string
  symbol: string
  direction: Direction
  asset_class: AssetClass
  entry_price: number
  exit_price?: number
  quantity: number
  realized_pnl?: number
  opened_at: Date
  closed_at?: Date
  commission?: number
  swap?: number
  fee?: number
  external_id?: string // Ticket or Order ID
}

export interface NormalizedTransaction {
  type: TransactionType
  symbol?: string
  amount: number
  date: Date
  fee_amount?: number
  note?: string
  external_id?: string
}

export type ImportFormat = 'MT4' | 'MT5' | 'BINANCE_SPOT' | 'BINANCE_FUTURES' | 'UNKNOWN'

export function detectFormat(headers: string[]): ImportFormat {
  const headerStr = headers.join(',').toLowerCase()
  
  if (headerStr.includes('ticket') && headerStr.includes('open time') && headerStr.includes('profit')) {
    return 'MT4'
  }
  if (headerStr.includes('position id') && headerStr.includes('deal')) {
    return 'MT5'
  }
  if (headerStr.includes('utc_time') && headerStr.includes('realized_profit')) {
    return 'BINANCE_FUTURES'
  }
  if (headerStr.includes('pair') && headerStr.includes('side') && headerStr.includes('executed')) {
    return 'BINANCE_SPOT'
  }
  
  if (headerStr.includes('trade history report') || (headerStr.includes('__empty') && headers.length > 10)) {
    return 'MT5'
  }
  
  return 'UNKNOWN'
}

export function normalizeMT4Row(row: any): NormalizedTrade | NormalizedTransaction | null {
  // MT4 columns: Ticket, Open Time, Type, Size, Item, Price, S / L, T / P, Close Time, Price, Commission, Taxes, Swap, Profit
  const type = row['Type']?.toLowerCase()
  if (!type) return null

  const isTrade = type === 'buy' || type === 'sell'
  const isBalance = type === 'balance'

  if (isBalance) {
    const profit = parseFloat(row['Profit'] || '0')
    return {
      type: profit >= 0 ? 'DEPOSIT' : 'WITHDRAW',
      amount: Math.abs(profit),
      date: new Date(row['Open Time']),
      note: row['Item'] || 'Balance adjustment',
      external_id: row['Ticket']
    } as NormalizedTransaction
  }

  if (isTrade) {
    return {
      symbol: row['Item'],
      direction: type === 'buy' ? 'LONG' : 'SHORT',
      asset_class: 'forex', // Default for MT4, can be refined
      entry_price: parseFloat(row['Price'] || '0'),
      exit_price: parseFloat(row[Object.keys(row).find(k => k.includes('Price') && k !== 'Price') || ''] || '0'),
      quantity: parseFloat(row['Size'] || '0'),
      realized_pnl: parseFloat(row['Profit'] || '0'),
      opened_at: new Date(row['Open Time']),
      closed_at: row['Close Time'] ? new Date(row['Close Time']) : undefined,
      commission: parseFloat(row['Commission'] || '0'),
      swap: parseFloat(row['Swap'] || '0'),
      external_id: row['Ticket']
    } as NormalizedTrade
  }

  return null
}

export function normalizeMT5Row(row: any): NormalizedTrade | NormalizedTransaction | null {
  // MT5 rows (from user's Excel): 
  // Column 0: Time, Column 1: Ticket, Column 2: Symbol, Column 3: Type, Column 4: Direction (in/out), 
  // Column 5: Volume, Column 6: Price, Column 7: Position ID, Column 11: Profit, Column 13: Comment
  
  // Handle empty labels from Excel parsing
  const timeStr = row['Trade History Report'] || row['Time']
  const type = (row['__EMPTY_2'] || row['Type'] || '').toLowerCase()
  const direction = (row['__EMPTY_3'] || row['Direction'] || '').toLowerCase()
  
  if (!type || !timeStr) return null

  if (type === 'balance') {
    const profit = parseFloat(row['__EMPTY_10'] || row['Profit'] || '0')
    const comment = row['__EMPTY_12'] || row['Comment'] || ''
    
    return {
      type: profit >= 0 ? 'DEPOSIT' : 'WITHDRAW',
      amount: Math.abs(profit),
      date: new Date(timeStr.replace(/\./g, '/')),
      note: comment,
      external_id: row['__EMPTY'] || row['Ticket']
    } as NormalizedTransaction
  }

  // In MT5, only 'out' or 'in/out' deals have profit/loss info
  const isTrade = type === 'buy' || type === 'sell'
  const isOut = direction === 'out' || direction === 'in/out'

  if (isTrade && isOut) {
    return {
      symbol: row['__EMPTY_1'] || row['Symbol'],
      direction: type === 'buy' ? 'LONG' : 'SHORT', // Note: in 'out' deal, type is the closing action
      // If it was a 'buy out', the original position was a SELL (SHORT)
      // Actually, MT5 'Type' in deal history usually refers to the deal type.
      // If deal is 'buy' and direction is 'out', it closed a 'sell' (SHORT) position.
      // Let's verify: buy out 1.08365 -> closed a short.
      // Wait, let's look at the user's data again.
      // "EURUSD buy out ... Profit 0.44"
      // If EURUSD price went down, sell was profit. But 1.08365 is the price.
      // Usually, if it's 'buy out', it means the position was SHORT.
      // However, some MT5 reports show the position side in the 'Type' column for all deals.
      // Based on typical MT5: Type 'buy' = Buy Deal. If 'out', it closes a Short.
      // BUT many users find it confusing. Let's stick to the deal type for now or try to infer.
      // Actually, if it's 'buy out', direction should be SHORT.
      direction: type === 'buy' ? 'SHORT' : 'LONG', 
      asset_class: 'forex',
      entry_price: 0, // We don't have entry price in the 'out' deal row easily
      exit_price: parseFloat(row['__EMPTY_5'] || row['Price'] || '0'),
      quantity: parseFloat(row['__EMPTY_4'] || row['Volume'] || '0'),
      realized_pnl: parseFloat(row['__EMPTY_10'] || row['Profit'] || '0'),
      opened_at: new Date(timeStr.replace(/\./g, '/')), // This is actually the close time
      closed_at: new Date(timeStr.replace(/\./g, '/')),
      external_id: row['__EMPTY'] || row['Ticket'],
      note: row['__EMPTY_12'] || row['Comment']
    } as NormalizedTrade
  }

  return null
}

export function normalizeBinanceSpotRow(row: any): NormalizedTransaction | null {
  // Binance Spot: Date(UTC), Pair, Type, Side, Price, Amount, Total, Executed, Amount(Fee), Fee Coin
  const side = row['Side']?.toUpperCase()
  if (!side) return null

  return {
    type: side === 'BUY' ? 'BUY' : 'SELL',
    symbol: row['Pair'],
    amount: parseFloat(row['Executed'] || '0'),
    date: new Date(row['Date(UTC)']),
    fee_amount: parseFloat(row['Amount(Fee)'] || '0'),
    note: `Binance Spot ${row['Type']}`,
    external_id: row['Date(UTC)'] // Using timestamp as fallback ID
  }
}

export function normalizeBinanceFuturesRow(row: any): NormalizedTrade | null {
  // Binance Futures: Time(UTC), Symbol, Side, Price, Quantity, Realized Profit, Fee, Role
  const side = row['Side']?.toUpperCase()
  if (!side) return null

  return {
    symbol: row['Symbol'],
    direction: side === 'BUY' ? 'LONG' : 'SHORT',
    asset_class: 'crypto',
    entry_price: parseFloat(row['Price'] || '0'),
    quantity: parseFloat(row['Quantity'] || '0'),
    realized_pnl: parseFloat(row['Realized Profit'] || '0'),
    opened_at: new Date(row['Time(UTC)']),
    commission: parseFloat(row['Fee'] || '0'),
    external_id: row['Time(UTC)']
  }
}
