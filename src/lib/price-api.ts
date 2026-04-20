// Unified Price API for VFPilot
// Fetches live prices from Binance (spot + futures) and Forex API

export interface PriceData {
  symbol: string
  price: number
  change24h?: number
  source: 'binance-spot' | 'binance-futures' | 'forex' | 'stock'
  updatedAt: number
}

// Cache prices for 30 seconds to avoid rate limiting
const CACHE_TTL = 30_000
const priceCache = new Map<string, { data: PriceData; timestamp: number }>()

// Mock stock prices for demo (in production, use Alpha Vantage, Finnhub, or similar)
const STOCK_MOCK_PRICES: Record<string, number> = {
  'AAPL': 178.35, 'MSFT': 425.50, 'GOOGL': 165.20, 'AMZN': 185.80,
  'TSLA': 245.60, 'NVDA': 890.15, 'META': 505.75, 'NFLX': 485.30
}

// Binance spot symbols - Crypto
const BINANCE_SPOT_SYMBOLS = [
  'BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT',
  'ADAUSDT', 'DOGEUSDT', 'LINKUSDT', 'LTCUSDT', 'DOTUSDT',
  'AVAXUSDT', 'MATICUSDT', 'ATOMUSDT', 'UNIUSDT', 'AAVEUSDT'
]

// Binance futures symbols - Commodities (Gold & Silver)
const BINANCE_FUTURES_SYMBOLS = ['XAUUSDT', 'XAGUSDT']

// Forex pairs - Major pairs (12 pairs)
const FOREX_PAIRS = [
  'EURUSD', 'USDJPY', 'GBPUSD', 'AUDUSD',
  'USDCHF', 'NZDUSD', 'EURGBP', 'EURJPY',
  'GBPJPY', 'AUDJPY', 'CADJPY', 'EURAUD'
]

// Major Stocks - Using Alpha Vantage or mock data (8 stocks)
const STOCK_SYMBOLS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 
  'TSLA', 'NVDA', 'META', 'NFLX'
]

function isBinanceSpot(symbol: string): boolean {
  return BINANCE_SPOT_SYMBOLS.includes(symbol.toUpperCase())
}

function isBinanceFutures(symbol: string): boolean {
  return BINANCE_FUTURES_SYMBOLS.includes(symbol.toUpperCase())
}

function isForex(symbol: string): boolean {
  return FOREX_PAIRS.includes(symbol.toUpperCase())
}

function isStock(symbol: string): boolean {
  return STOCK_SYMBOLS.includes(symbol.toUpperCase())
}

async function fetchBinanceSpotPrice(symbol: string): Promise<PriceData> {
  const res = await fetch(
    `https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol.toUpperCase()}`
  )
  if (!res.ok) throw new Error(`Binance spot error: ${res.status}`)
  const data = await res.json()
  return {
    symbol: symbol.toUpperCase(),
    price: parseFloat(data.lastPrice),
    change24h: parseFloat(data.priceChangePercent),
    source: 'binance-spot',
    updatedAt: Date.now(),
  }
}

async function fetchBinanceFuturesPrice(symbol: string): Promise<PriceData> {
  const res = await fetch(
    `https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=${symbol.toUpperCase()}`
  )
  if (!res.ok) throw new Error(`Binance futures error: ${res.status}`)
  const data = await res.json()
  return {
    symbol: symbol.toUpperCase(),
    price: parseFloat(data.lastPrice),
    change24h: parseFloat(data.priceChangePercent),
    source: 'binance-futures',
    updatedAt: Date.now(),
  }
}

async function fetchForexPrice(pairs: string[]): Promise<PriceData[]> {
  if (pairs.length === 0) return []
  
  const pairsParam = pairs.join(',')
  const res = await fetch(
    `https://www.freeforexapi.com/api/live?pairs=${pairsParam}`
  )
  if (!res.ok) throw new Error(`Forex API error: ${res.status}`)
  const data = await res.json()
  
  if (!data.rates) return []
  
  return Object.entries(data.rates).map(([pair, info]: [string, any]) => ({
    symbol: pair,
    price: info.rate,
    change24h: 0,
    source: 'forex' as const,
    updatedAt: Date.now(),
  }))
}

// Main price fetcher — routes to correct API
export async function getPrice(symbol: string): Promise<PriceData> {
  const upper = symbol.toUpperCase()
  
  // Check cache first
  const cached = priceCache.get(upper)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data
  }
  
  let data: PriceData
  
  if (isBinanceSpot(upper)) {
    data = await fetchBinanceSpotPrice(upper)
  } else if (isBinanceFutures(upper)) {
    data = await fetchBinanceFuturesPrice(upper)
  } else if (isForex(upper)) {
    const results = await fetchForexPrice([upper])
    if (results.length === 0) throw new Error(`No forex data for ${upper}`)
    data = results[0]
  } else if (isStock(upper)) {
    // Mock stock data for demo
    const mockPrice = STOCK_MOCK_PRICES[upper] || 100 + Math.random() * 50
    data = {
      symbol: upper,
      price: mockPrice,
      change24h: (Math.random() - 0.5) * 5, // Random change between -2.5% and +2.5%
      source: 'stock',
      updatedAt: Date.now(),
    }
  } else {
    throw new Error(`Unknown symbol: ${symbol}`)
  }
  
  priceCache.set(upper, { data, timestamp: Date.now() })
  return data
}

// Fetch all tracked prices at once
// Interleaved order: ensures BTC, ETH, XAU, XAG always visible with balanced categories
export async function getAllPrices(): Promise<PriceData[]> {
  const cryptoSymbols = BINANCE_SPOT_SYMBOLS
  const commoditySymbols = BINANCE_FUTURES_SYMBOLS
  const forexSymbols = FOREX_PAIRS
  const stockSymbols = STOCK_SYMBOLS
  
  // Fetch all data in parallel
  const results: PriceData[] = []
  const errors: string[] = []
  
  await Promise.all([
    // Crypto
    ...cryptoSymbols.map(async (s) => {
      try { results.push(await getPrice(s)) } catch { errors.push(s) }
    }),
    // Commodities (Gold & Silver)
    ...commoditySymbols.map(async (s) => {
      try { results.push(await getPrice(s)) } catch { errors.push(s) }
    }),
    // Forex
    fetchForexPrice(forexSymbols)
      .then((data) => results.push(...data))
      .catch(() => errors.push('forex')),
    // Stocks (mock data)
    ...stockSymbols.map(async (s) => {
      try { results.push(await getPrice(s)) } catch { errors.push(s) }
    }),
  ])
  
  // Separate results by category
  const priorityAssets = ['BTCUSDT', 'ETHUSDT', 'XAUUSDT', 'XAGUSDT']
  const priorityResults = results.filter(r => priorityAssets.includes(r.symbol))
  const cryptoResults = results.filter(r => r.source === 'binance-spot' && !priorityAssets.includes(r.symbol))
  const commodityResults = results.filter(r => r.source === 'binance-futures' && !priorityAssets.includes(r.symbol))
  const forexResults = results.filter(r => r.source === 'forex')
  const stockResults = results.filter(r => r.source === 'stock')
  
  // Interleave: Priority first, then distribute evenly
  const interleaved: PriceData[] = []
  
  // Always start with priority: BTC, ETH, XAU, XAG
  priorityResults.sort((a, b) => priorityAssets.indexOf(a.symbol) - priorityAssets.indexOf(b.symbol))
  interleaved.push(...priorityResults)
  
  // Then interleave remaining evenly
  const maxLength = Math.max(cryptoResults.length, forexResults.length, stockResults.length)
  for (let i = 0; i < maxLength; i++) {
    if (cryptoResults[i]) interleaved.push(cryptoResults[i])
    if (forexResults[i]) interleaved.push(forexResults[i])
    if (stockResults[i]) interleaved.push(stockResults[i])
  }
  
  // Add any remaining commodities
  interleaved.push(...commodityResults)
  
  if (errors.length > 0 && interleaved.length === 0) {
    // Return fallback data if all APIs fail
    return [...cryptoSymbols, ...commoditySymbols, ...forexSymbols, ...stockSymbols].map((s) => ({
      symbol: s,
      price: 0,
      change24h: 0,
      source: isBinanceSpot(s) ? 'binance-spot' : isBinanceFutures(s) ? 'binance-futures' : isForex(s) ? 'forex' : 'stock',
      updatedAt: Date.now(),
    }))
  }
  
  return interleaved
}

// Format price for display
export function formatPrice(price: number, symbol: string): string {
  if (symbol.includes('JPY')) return price.toFixed(2)
  if (symbol === 'XAUUSDT') return price.toFixed(2)
  if (symbol === 'XAGUSDT') return price.toFixed(3)
  if (['BTCUSDT', 'ETHUSDT'].includes(symbol)) return price.toFixed(2)
  if (symbol.startsWith('EUR') || symbol.startsWith('GBP') || symbol.startsWith('AUD')) {
    return price.toFixed(5)
  }
  // Stocks and other crypto
  if (STOCK_SYMBOLS.includes(symbol) || symbol.includes('USDT')) {
    return price.toFixed(2)
  }
  return price.toFixed(2)
}
