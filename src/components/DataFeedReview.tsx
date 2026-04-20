'use client'

import { useEffect, useState } from 'react'
import { getAllPrices, formatPrice, type PriceData } from '@/lib/price-api'
import { RefreshCw, CheckCircle, XCircle, TrendingUp, TrendingDown, Clock } from 'lucide-react'

interface FeedStatus {
  symbol: string
  price: number
  change24h?: number
  source: string
  lastUpdate: Date
  status: 'active' | 'error' | 'stale'
  latency: number
}

const SOURCE_COLORS: Record<string, string> = {
  'binance-spot': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  'binance-futures': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  'forex': 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  'stock': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
}

const SOURCE_LABELS: Record<string, string> = {
  'binance-spot': 'Binance Spot',
  'binance-futures': 'Binance Futures',
  'forex': 'Forex API',
  'stock': 'Stock Data',
}

export default function DataFeedReview() {
  const [feeds, setFeeds] = useState<FeedStatus[]>([])
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    error: 0,
    avgLatency: 0,
  })

  const fetchAllFeeds = async () => {
    const startTime = performance.now()
    setLoading(true)
    
    try {
      const prices = await getAllPrices()
      const latency = performance.now() - startTime
      
      const feedStatuses: FeedStatus[] = prices.map(p => ({
        symbol: p.symbol,
        price: p.price,
        change24h: p.change24h,
        source: p.source,
        lastUpdate: new Date(p.updatedAt),
        status: p.price > 0 ? 'active' : 'error',
        latency: Math.round(latency / prices.length),
      }))

      setFeeds(feedStatuses)
      setLastRefresh(new Date())
      
      // Calculate stats
      const active = feedStatuses.filter(f => f.status === 'active').length
      const errors = feedStatuses.filter(f => f.status === 'error').length
      setStats({
        total: feedStatuses.length,
        active,
        error: errors,
        avgLatency: Math.round(latency),
      })
    } catch (error) {
      console.error('Failed to fetch feeds:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAllFeeds()
    // Auto refresh every 30 seconds
    const interval = setInterval(fetchAllFeeds, 30_000)
    return () => clearInterval(interval)
  }, [])

  const cryptoFeeds = feeds.filter(f => f.source === 'binance-spot')
  const commodityFeeds = feeds.filter(f => f.source === 'binance-futures')
  const forexFeeds = feeds.filter(f => f.source === 'forex')
  const stockFeeds = feeds.filter(f => f.source === 'stock')

  return (
    <div className="glass rounded-xl p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-surface-200 flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-400" />
            Data Feed Review
          </h3>
          <p className="text-xs text-surface-500">
            Last update: {lastRefresh.toLocaleTimeString()}
          </p>
        </div>
        <button
          onClick={fetchAllFeeds}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-800 hover:bg-surface-700 text-xs font-medium transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-3">
        <div className="glass rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-surface-200">{stats.total}</div>
          <div className="text-[10px] text-surface-500 uppercase">Total Feeds</div>
        </div>
        <div className="glass rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-emerald-400">{stats.active}</div>
          <div className="text-[10px] text-surface-500 uppercase">Active</div>
        </div>
        <div className="glass rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-red-400">{stats.error}</div>
          <div className="text-[10px] text-surface-500 uppercase">Errors</div>
        </div>
        <div className="glass rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-blue-400">{stats.avgLatency}ms</div>
          <div className="text-[10px] text-surface-500 uppercase">Avg Latency</div>
        </div>
      </div>

      {/* Category Sections */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {/* Crypto Section */}
        {cryptoFeeds.length > 0 && (
          <FeedSection 
            title="Crypto (Binance Spot)" 
            feeds={cryptoFeeds} 
            color="amber" 
          />
        )}
        
        {/* Commodities Section */}
        {commodityFeeds.length > 0 && (
          <FeedSection 
            title="Commodities (Futures)" 
            feeds={commodityFeeds} 
            color="yellow" 
          />
        )}
        
        {/* Forex Section */}
        {forexFeeds.length > 0 && (
          <FeedSection 
            title="Forex" 
            feeds={forexFeeds} 
            color="cyan" 
          />
        )}
        
        {/* Stocks Section */}
        {stockFeeds.length > 0 && (
          <FeedSection 
            title="Stocks" 
            feeds={stockFeeds} 
            color="emerald" 
          />
        )}
      </div>
    </div>
  )
}

function FeedSection({ 
  title, 
  feeds, 
  color 
}: { 
  title: string
  feeds: FeedStatus[]
  color: string 
}) {
  return (
    <div className="space-y-2">
      <h4 className={`text-xs font-bold uppercase text-${color}-400`}>
        {title} ({feeds.length})
      </h4>
      <div className="grid grid-cols-2 gap-2">
        {feeds.map((feed) => (
          <div 
            key={feed.symbol}
            className="flex items-center justify-between p-2 rounded-lg bg-surface-800/50 hover:bg-surface-800 transition-colors"
          >
            <div className="flex items-center gap-2">
              {feed.status === 'active' ? (
                <CheckCircle size={12} className="text-emerald-400" />
              ) : (
                <XCircle size={12} className="text-red-400" />
              )}
              <span className="text-xs font-medium text-surface-300">
                {feed.symbol.replace('USDT', '')}
              </span>
            </div>
            <div className="flex items-center gap-2 text-right">
              <span className="text-xs font-mono text-surface-200">
                {formatPrice(feed.price, feed.symbol)}
              </span>
              {feed.change24h !== undefined && feed.change24h !== 0 && (
                <span className={`text-[10px] ${feed.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {feed.change24h >= 0 ? '+' : ''}{feed.change24h.toFixed(1)}%
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
