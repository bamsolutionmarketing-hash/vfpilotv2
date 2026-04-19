'use client'

import { useEffect, useState, useCallback } from 'react'
import { getAllPrices, formatPrice, type PriceData } from '@/lib/price-api'

export default function PriceTicker() {
  const [prices, setPrices] = useState<PriceData[]>([])
  const [loading, setLoading] = useState(true)
  const [copiedSymbol, setCopiedSymbol] = useState<string | null>(null)

  const fetchPrices = useCallback(async () => {
    try {
      const data = await getAllPrices()
      setPrices(data)
    } catch {
      // Silently fail — ticker is non-critical
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 30_000)
    return () => clearInterval(interval)
  }, [fetchPrices])

  const handleCopyPrice = async (price: PriceData) => {
    try {
      await navigator.clipboard.writeText(price.price.toString())
      setCopiedSymbol(price.symbol)
      setTimeout(() => setCopiedSymbol(null), 1500)
    } catch {
      // Clipboard not available
    }
  }

  if (loading) {
    return (
      <div className="h-8 bg-surface-950 border-b border-surface-800 flex items-center px-4">
        <span className="text-xs text-surface-500">Loading prices...</span>
      </div>
    )
  }

  if (prices.length === 0) return null

  return (
    <div className="h-8 bg-surface-950 border-b border-surface-800 overflow-hidden">
      <div className="flex items-center h-full gap-6 px-4 animate-marquee whitespace-nowrap">
        {prices.map((p) => (
          <button
            key={p.symbol}
            onClick={() => handleCopyPrice(p)}
            className="flex items-center gap-1.5 text-xs hover:bg-surface-800 px-2 py-0.5 rounded transition-colors relative group"
            title="Click to copy price"
          >
            <span className="text-surface-400 font-medium">{p.symbol.replace('USDT', '')}</span>
            <span className="text-white font-mono">{formatPrice(p.price, p.symbol)}</span>
            {p.change24h !== undefined && p.change24h !== 0 && (
              <span className={p.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                {p.change24h >= 0 ? '+' : ''}{p.change24h.toFixed(2)}%
              </span>
            )}
            {copiedSymbol === p.symbol && (
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] bg-emerald-500 text-white px-1.5 py-0.5 rounded">
                Đã copy!
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
