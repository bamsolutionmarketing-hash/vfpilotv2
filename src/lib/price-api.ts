// Unified Price API for VFPilot
// Fetches live prices from Binance (spot + futures) and Forex API

export interface PriceData {
  symbol: string
  price: number
  change24h?: number
  source: 'binance-spot' | 'binance-futures' | 'forex'
  updatedAt: number
}

// Cache prices for 30 seconds to avoid rate limiting
const CACHE_TTL = 30_000
const priceCache = new Map<string, { data: PriceData; timestamp: number }>()

// Binance spot symbols
const BINANCE_SPOT_SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT']

// Binance futures symbols (XAUUSDT only available on futures)
const BINANCE_FUTURES_SYMBOLS = ['XAUUSDT']

// Forex pairs
const FOREX_PAIRS = ['EURUSD', 'USDJPY', 'GBPUSD', 'AUDUSD']

function isBinanceSpot(symbol: string): boolean {
  return BINANCE_SPOT_SYMBOLS.includes(symbol.toUpperCase())
}

function isBinanceFutures(symbol: string): boolean {
  return BINANCE_FUTURES_SYMBOLS.includes(symbol.toUpperCase())
}

function isForex(symbol: string): boolean {
  return FOREX_PAIRS.includes(symbol.toUpperCase())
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
  } else {
    throw new Error(`Unknown symbol: ${symbol}`)
  }
  
  priceCache.set(upper, { data, timestamp: Date.now() })
  return data
}

// Fetch all tracked prices at once
export async function getAllPrices(): Promise<PriceData[]> {
  const symbols = [
    ...BINANCE_SPOT_SYMBOLS,
    ...BINANCE_FUTURES_SYMBOLS,
    ...FOREX_PAIRS,
  ]
  
  const results: PriceData[] = []
  const errors: string[] = []
  
  // Fetch Binance spot prices in parallel
  const spotPromises = BINANCE_SPOT_SYMBOLS.map(async (s) => {
    try {
      results.push(await getPrice(s))
    } catch (e) {
      errors.push(s)
    }
  })
  
  // Fetch Binance futures prices in parallel
  const futuresPromises = BINANCE_FUTURES_SYMBOLS.map(async (s) => {
    try {
      results.push(await getPrice(s))
    } catch (e) {
      errors.push(s)
    }
  })
  
  // Fetch forex prices
  const forexPromise = fetchForexPrice(FOREX_PAIRS)
    .then((data) => results.push(...data))
    .catch(() => errors.push('forex'))
  
  await Promise.all([...spotPromises, ...futuresPromises, forexPromise])
  
  if (errors.length > 0 && results.length === 0) {
    // Return fallback data if all APIs fail
    return symbols.map((s) => ({
      symbol: s,
      price: 0,
      change24h: 0,
      source: isBinanceSpot(s) ? 'binance-spot' : isBinanceFutures(s) ? 'binance-futures' : 'forex',
      updatedAt: Date.now(),
    }))
  }
  
  return results
}

// Format price for display
export function formatPrice(price: number, symbol: string): string {
  if (symbol.includes('JPY')) return price.toFixed(2)
  if (symbol === 'XAUUSDT') return price.toFixed(2)
  if (['BTCUSDT', 'ETHUSDT'].includes(symbol)) return price.toFixed(2)
  if (symbol.startsWith('EUR') || symbol.startsWith('GBP') || symbol.startsWith('AUD')) {
    return price.toFixed(5)
  }
  return price.toFixed(2)
}
