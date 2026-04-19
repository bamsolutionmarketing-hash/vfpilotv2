'use client'

import { useMemo } from 'react'
import { Candle } from '@/lib/arcade/market-engine'

interface CandleChartProps {
  candles: Candle[]
  width?: number
  height?: number
  highlightIndex?: number
  showVolume?: boolean
}

export default function CandleChart({
  candles,
  width = 600,
  height = 300,
  highlightIndex = -1,
  showVolume = false,
}: CandleChartProps) {
  const padding = { top: 20, right: 20, bottom: showVolume ? 60 : 20, left: 50 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const { candleWidth, xScale, yScale, volScale, minPrice, maxPrice } = useMemo(() => {
    if (candles.length === 0) {
      return { candleWidth: 0, xScale: () => 0, yScale: () => 0, volScale: () => 0, minPrice: 0, maxPrice: 0 }
    }

    const minPrice = Math.min(...candles.map(c => c.low))
    const maxPrice = Math.max(...candles.map(c => c.high))
    const priceRange = maxPrice - minPrice || 1

    const maxVol = Math.max(...candles.map(c => c.volume))

    const candleWidth = chartWidth / candles.length * 0.7
    const gap = chartWidth / candles.length * 0.3

    return {
      candleWidth,
      gap,
      xScale: (i: number) => padding.left + i * (chartWidth / candles.length) + gap / 2,
      yScale: (price: number) => padding.top + (1 - (price - minPrice) / priceRange) * chartHeight,
      volScale: (vol: number) => (vol / maxVol) * 40,
      minPrice,
      maxPrice,
    }
  }, [candles, chartWidth, chartHeight, padding.left, padding.top])

  if (candles.length === 0) {
    return (
      <div className="flex items-center justify-center" style={{ width, height }}>
        <span className="text-surface-500 text-sm">Loading chart...</span>
      </div>
    )
  }

  const formatPrice = (p: number) => {
    const range = maxPrice - minPrice
    if (range < 1) return p.toFixed(4)
    if (range < 10) return p.toFixed(2)
    return p.toFixed(0)
  }

  return (
    <svg width={width} height={height} className="bg-surface-900">
      {/* Grid lines */}
      {Array.from({ length: 5 }, (_, i) => {
        const y = padding.top + (i / 4) * chartHeight
        const price = maxPrice - (i / 4) * (maxPrice - minPrice)
        return (
          <g key={i}>
            <line
              x1={padding.left}
              y1={y}
              x2={width - padding.right}
              y2={y}
              stroke="#334155"
              strokeWidth={0.5}
              opacity={0.5}
            />
            <text
              x={padding.left - 5}
              y={y}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize="10"
              fill="#64748b"
            >
              {formatPrice(price)}
            </text>
          </g>
        )
      })}

      {/* Candles */}
      {candles.map((c, i) => {
        const x = xScale(i)
        const isGreen = c.close >= c.open
        const color = isGreen ? '#10b981' : '#ef4444'
        const bodyTop = yScale(Math.max(c.open, c.close))
        const bodyBottom = yScale(Math.min(c.open, c.close))
        const bodyHeight = Math.max(1, bodyBottom - bodyTop)
        const wickTop = yScale(c.high)
        const wickBottom = yScale(c.low)
        const isHighlighted = i === highlightIndex

        return (
          <g key={i}>
            {/* Wick */}
            <line
              x1={x + candleWidth / 2}
              y1={wickTop}
              x2={x + candleWidth / 2}
              y2={wickBottom}
              stroke={color}
              strokeWidth={1}
            />
            {/* Body */}
            <rect
              x={x}
              y={bodyTop}
              width={candleWidth}
              height={bodyHeight}
              fill={isGreen ? color : color}
              stroke={color}
              strokeWidth={isHighlighted ? 2 : 0}
              opacity={isHighlighted ? 1 : 0.9}
            />
            {/* Highlight ring */}
            {isHighlighted && (
              <rect
                x={x - 2}
                y={wickTop - 2}
                width={candleWidth + 4}
                height={wickBottom - wickTop + 4}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={2}
                rx={2}
              />
            )}
          </g>
        )
      })}

      {/* Volume bars */}
      {showVolume && candles.map((c, i) => {
        const x = xScale(i)
        const volHeight = volScale(c.volume)
        const isGreen = c.close >= c.open
        return (
          <rect
            key={`vol-${i}`}
            x={x}
            y={height - padding.bottom - volHeight}
            width={candleWidth}
            height={volHeight}
            fill={isGreen ? '#10b981' : '#ef4444'}
            opacity={0.3}
          />
        )
      })}
    </svg>
  )
}
