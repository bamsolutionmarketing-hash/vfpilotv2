// ── Market Data Engine for Arcade Games ──────────────────────────────────────
// Real data from Binance + 40+ fake symbols for disguised game display

export interface Candle {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

// ── 8 Real Symbols (data source from Binance) ─────────────────────────────────
export const REAL_SYMBOLS = [
  'BTCUSDT',  // Bitcoin
  'ETHUSDT',  // Ethereum
  'SOLUSDT',  // Solana
  'BNBUSDT',  // BNB
  'XRPUSDT',  // Ripple
  'ADAUSDT',  // Cardano
  'DOGEUSDT', // Dogecoin
  'LTCUSDT',  // Litecoin
] as const

// ── 40+ Fake Symbols (display only, never reveal real source) ────────────────
export const FAKE_SYMBOLS = [
  { name: 'XAUUSD', type: 'metal', icon: '🥇' },
  { name: 'EURUSD', type: 'forex', icon: '💶' },
  { name: 'USDJPY', type: 'forex', icon: '💴' },
  { name: 'GBPUSD', type: 'forex', icon: '💷' },
  { name: 'AAPL', type: 'stock', icon: '🍎' },
  { name: 'TSLA', type: 'stock', icon: '🚗' },
  { name: 'MSFT', type: 'stock', icon: '🪟' },
  { name: 'AMZN', type: 'stock', icon: '📦' },
  { name: 'GOOGL', type: 'stock', icon: '🔍' },
  { name: 'META', type: 'stock', icon: '👤' },
  { name: 'NVDA', type: 'stock', icon: '🎮' },
  { name: 'DAX40', type: 'index', icon: '🇩🇪' },
  { name: 'SP500', type: 'index', icon: '🇺🇸' },
  { name: 'NASDAQ', type: 'index', icon: '📈' },
  { name: 'NIKKEI', type: 'index', icon: '🇯🇵' },
  { name: 'CRUDE', type: 'commodity', icon: '🛢️' },
  { name: 'NATGAS', type: 'commodity', icon: '🔥' },
  { name: 'WHEAT', type: 'commodity', icon: '🌾' },
  { name: 'COFFEE', type: 'commodity', icon: '☕' },
  { name: 'CORN', type: 'commodity', icon: '🌽' },
  { name: 'COPPER', type: 'metal', icon: '🔧' },
  { name: 'SILVER', type: 'metal', icon: '🥈' },
  { name: 'PLATINUM', type: 'metal', icon: '💎' },
  { name: 'VIX', type: 'index', icon: '😰' },
  { name: 'FTSE', type: 'index', icon: '🇬🇧' },
  { name: 'CAC', type: 'index', icon: '🇫🇷' },
  { name: 'HSI', type: 'index', icon: '🇭🇰' },
  { name: 'AUDUSD', type: 'forex', icon: '🇦🇺' },
  { name: 'USDCAD', type: 'forex', icon: '🇨🇦' },
  { name: 'NZDUSD', type: 'forex', icon: '🇳🇿' },
  { name: 'USDCHF', type: 'forex', icon: '🇨🇭' },
  { name: 'US30Y', type: 'bond', icon: '📜' },
  { name: 'US10Y', type: 'bond', icon: '📄' },
  { name: 'EURJPY', type: 'forex', icon: '🇪🇺💴' },
  { name: 'GBPJPY', type: 'forex', icon: '🇬🇧💴' },
  { name: 'EURAUD', type: 'forex', icon: '🇪🇺🇦🇺' },
  { name: 'OIL_BRENT', type: 'commodity', icon: '🛢️' },
  { name: 'GOLD_MINI', type: 'metal', icon: '🪙' },
  { name: 'SILVER_MINI', type: 'metal', icon: '🪙' },
  { name: 'BITCOIN_CASH', type: 'crypto', icon: '₿' },
] as const

// ── Timeframes ─────────────────────────────────────────────────────────────────
export const FAKE_TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1'] as const

// ── Cache ──────────────────────────────────────────────────────────────────────
const CACHE = new Map<string, { data: Candle[]; timestamp: number }>()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

function cacheKey(symbol: string, interval: string, limit: number): string {
  return `${symbol}:${interval}:${limit}`
}

// ── Fetch Klines from Binance ──────────────────────────────────────────────────
export async function fetchKlines(symbol: string, interval: string = '1h', limit: number = 100): Promise<Candle[]> {
  const key = cacheKey(symbol, interval, limit)
  const cached = CACHE.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data
  }

  try {
    const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) throw new Error(`Binance error: ${res.status}`)
    
    const raw = await res.json()
    // Binance kline format: [time, open, high, low, close, volume, ...]
    const candles: Candle[] = raw.map((k: string[]) => ({
      time: k[0] ? parseInt(k[0]) : 0,
      open: k[1] ? parseFloat(k[1]) : 0,
      high: k[2] ? parseFloat(k[2]) : 0,
      low: k[3] ? parseFloat(k[3]) : 0,
      close: k[4] ? parseFloat(k[4]) : 0,
      volume: k[5] ? parseFloat(k[5]) : 0,
    }))

    CACHE.set(key, { data: candles, timestamp: Date.now() })
    return candles
  } catch (err) {
    console.warn('Binance fetch failed, using fallback:', err)
    return generateSimulatedCandles(limit)
  }
}

// ── Fetch Current Price ───────────────────────────────────────────────────────
export async function fetchPrice(symbol: string): Promise<number> {
  try {
    const url = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) throw new Error(`Binance error: ${res.status}`)
    const data = await res.json()
    return parseFloat(data.price || '0')
  } catch (err) {
    console.warn('Price fetch failed:', err)
    return 0
  }
}

// ── Get Random Historical Window ───────────────────────────────────────────────
export async function getRandomHistoricalWindow(symbol: string, count: number = 50): Promise<Candle[]> {
  // Fetch extra data so we can pick a random segment
  const extra = Math.max(50, count * 2)
  const all = await fetchKlines(symbol, '1h', extra)
  
  if (all.length <= count) return all
  
  const maxStart = all.length - count
  const startIndex = Math.floor(Math.random() * maxStart)
  return all.slice(startIndex, startIndex + count)
}

// ── Generate Simulated Candles (fallback) ──────────────────────────────────────
export function generateSimulatedCandles(count: number, basePrice: number = 100): Candle[] {
  const candles: Candle[] = []
  let price = basePrice
  let time = Date.now() - count * 3600000 // Start count hours ago
  
  for (let i = 0; i < count; i++) {
    const volatility = price * 0.01 // 1% volatility
    const trend = (Math.random() - 0.5) * volatility * 0.5
    
    const open = price
    const close = price + trend + (Math.random() - 0.5) * volatility
    const high = Math.max(open, close) + Math.random() * volatility * 0.5
    const low = Math.min(open, close) - Math.random() * volatility * 0.5
    const volume = Math.random() * 1000 + 500
    
    candles.push({
      time,
      open: parseFloat(open.toFixed(4)),
      high: parseFloat(high.toFixed(4)),
      low: parseFloat(low.toFixed(4)),
      close: parseFloat(close.toFixed(4)),
      volume: parseFloat(volume.toFixed(2)),
    })
    
    price = close
    time += 3600000 // +1 hour
  }
  
  return candles
}

// ── Get Game Display (fake symbol + timeframe) ────────────────────────────────
export function getGameDisplay(realSymbol?: string): { 
  realSymbol: string
  fakeSymbol: typeof FAKE_SYMBOLS[number]
  fakeTimeframe: typeof FAKE_TIMEFRAMES[number]
} {
  const real = realSymbol || REAL_SYMBOLS[Math.floor(Math.random() * REAL_SYMBOLS.length)]!
  const fake = FAKE_SYMBOLS[Math.floor(Math.random() * FAKE_SYMBOLS.length)]!
  const tf = FAKE_TIMEFRAMES[Math.floor(Math.random() * FAKE_TIMEFRAMES.length)]!
  
  return { realSymbol: real, fakeSymbol: fake, fakeTimeframe: tf }
}

// ── Clear Cache (for testing) ──────────────────────────────────────────────────
export function clearMarketCache(): void {
  CACHE.clear()
}
