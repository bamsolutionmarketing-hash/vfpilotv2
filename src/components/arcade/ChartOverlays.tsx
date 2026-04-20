'use client'

import { useMemo } from 'react'
import { Candle } from '@/lib/arcade/market-engine'

interface ChartOverlaysProps {
  candles: Candle[]
  width: number
  height: number
  padding: { top: number; right: number; bottom: number; left: number }
  showMA?: boolean
  showSR?: boolean
  showBollinger?: boolean
  showPattern?: boolean
}

// ── Moving Average Calculation ────────────────────────────────────────────────
function calculateMA(candles: Candle[], period: number): (number | null)[] {
  const result: (number | null)[] = []
  for (let i = 0; i < candles.length; i++) {
    if (i < period - 1) {
      result.push(null)
      continue
    }
    let sum = 0
    for (let j = i - period + 1; j <= i; j++) {
      sum += candles[j]!.close
    }
    result.push(sum / period)
  }
  return result
}

// ── Bollinger Bands Calculation ───────────────────────────────────────────────
function calculateBollinger(candles: Candle[], period: number = 20, multiplier: number = 2): {
  upper: (number | null)[]
  middle: (number | null)[]
  lower: (number | null)[]
} {
  const middle = calculateMA(candles, period)
  const upper: (number | null)[] = []
  const lower: (number | null)[] = []

  for (let i = 0; i < candles.length; i++) {
    if (middle[i] === null) {
      upper.push(null)
      lower.push(null)
      continue
    }
    let sumSq = 0
    for (let j = i - period + 1; j <= i; j++) {
      const diff = candles[j]!.close - middle[i]!
      sumSq += diff * diff
    }
    const stdDev = Math.sqrt(sumSq / period)
    upper.push(middle[i]! + multiplier * stdDev)
    lower.push(middle[i]! - multiplier * stdDev)
  }

  return { upper, middle, lower }
}

// ── Support/Resistance Detection ──────────────────────────────────────────────
function detectSR(candles: Candle[]): { level: number; type: 'support' | 'resistance' }[] {
  const levels: { level: number; type: 'support' | 'resistance'; touches: number }[] = []
  const tolerance = 0.005 // 0.5% tolerance for clustering

  for (let i = 2; i < candles.length - 2; i++) {
    const c = candles[i]!
    // Local high (resistance)
    if (c.high > candles[i - 1]!.high && c.high > candles[i - 2]!.high &&
        c.high > candles[i + 1]!.high && c.high > candles[i + 2]!.high) {
      const existing = levels.find(l => l.type === 'resistance' && Math.abs(l.level - c.high) / c.high < tolerance)
      if (existing) {
        existing.touches++
        existing.level = (existing.level + c.high) / 2
      } else {
        levels.push({ level: c.high, type: 'resistance', touches: 1 })
      }
    }
    // Local low (support)
    if (c.low < candles[i - 1]!.low && c.low < candles[i - 2]!.low &&
        c.low < candles[i + 1]!.low && c.low < candles[i + 2]!.low) {
      const existing = levels.find(l => l.type === 'support' && Math.abs(l.level - c.low) / c.low < tolerance)
      if (existing) {
        existing.touches++
        existing.level = (existing.level + c.low) / 2
      } else {
        levels.push({ level: c.low, type: 'support', touches: 1 })
      }
    }
  }

  // Return levels with at least 2 touches, max 4 of each type
  return levels
    .filter(l => l.touches >= 1)
    .sort((a, b) => b.touches - a.touches)
    .slice(0, 8)
    .map(({ level, type }) => ({ level, type }))
}

// ── Pattern Detection (basic) ─────────────────────────────────────────────────
interface PatternZone {
  startIndex: number
  endIndex: number
  type: 'double_top' | 'double_bottom' | 'channel_up' | 'channel_down'
}

function detectPatterns(candles: Candle[]): PatternZone[] {
  const patterns: PatternZone[] = []
  if (candles.length < 20) return patterns

  // Simple channel detection
  const recent = candles.slice(-20)
  const firstHigh = Math.max(...recent.slice(0, 10).map(c => c.high))
  const secondHigh = Math.max(...recent.slice(10).map(c => c.high))
  const firstLow = Math.min(...recent.slice(0, 10).map(c => c.low))
  const secondLow = Math.min(...recent.slice(10).map(c => c.low))

  if (secondHigh > firstHigh && secondLow > firstLow) {
    patterns.push({ startIndex: candles.length - 20, endIndex: candles.length - 1, type: 'channel_up' })
  }
  if (secondHigh < firstHigh && secondLow < firstLow) {
    patterns.push({ startIndex: candles.length - 20, endIndex: candles.length - 1, type: 'channel_down' })
  }

  return patterns
}

export default function ChartOverlays({
  candles,
  width,
  height,
  padding,
  showMA = true,
  showSR = true,
  showBollinger = false,
  showPattern = false,
}: ChartOverlaysProps) {
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const { xScale, yScale, minPrice, maxPrice } = useMemo(() => {
    if (candles.length === 0) {
      return { xScale: () => 0, yScale: () => 0, minPrice: 0, maxPrice: 0 }
    }
    const minPrice = Math.min(...candles.map(c => c.low))
    const maxPrice = Math.max(...candles.map(c => c.high))
    const priceRange = maxPrice - minPrice || 1
    return {
      xScale: (i: number) => padding.left + i * (chartWidth / candles.length),
      yScale: (price: number) => padding.top + (1 - (price - minPrice) / priceRange) * chartHeight,
      minPrice,
      maxPrice,
    }
  }, [candles, chartWidth, chartHeight, padding.left, padding.top])

  if (candles.length === 0) return null

  // Calculate overlays
  const ma50 = showMA ? calculateMA(candles, Math.min(50, Math.floor(candles.length / 2))) : []
  const ma200 = showMA ? calculateMA(candles, Math.min(200, candles.length)) : []
  const srLevels = showSR ? detectSR(candles) : []
  const bollinger = showBollinger ? calculateBollinger(candles) : null
  const patterns = showPattern ? detectPatterns(candles) : []

  const patternColors: Record<string, string> = {
    channel_up: 'rgba(16, 185, 129, 0.1)',
    channel_down: 'rgba(239, 68, 68, 0.1)',
    double_top: 'rgba(245, 158, 11, 0.1)',
    double_bottom: 'rgba(59, 130, 246, 0.1)',
  }

  return (
    <g>
      {/* Moving Average 50 */}
      {showMA && ma50.map((val, i) => {
        if (val === null || i === 0) return null
        const prev = ma50[i - 1]
        if (prev === null) return null
        return (
          <line
            key={`ma50-${i}`}
            x1={xScale(i - 1)}
            y1={yScale(prev)}
            x2={xScale(i)}
            y2={yScale(val)}
            stroke="#3b82f6"
            strokeWidth={1.5}
            opacity={0.7}
          />
        )
      })}

      {/* Moving Average 200 */}
      {showMA && ma200.map((val, i) => {
        if (val === null || i === 0) return null
        const prev = ma200[i - 1]
        if (prev === null) return null
        return (
          <line
            key={`ma200-${i}`}
            x1={xScale(i - 1)}
            y1={yScale(prev)}
            x2={xScale(i)}
            y2={yScale(val)}
            stroke="#f59e0b"
            strokeWidth={1.5}
            opacity={0.7}
          />
        )
      })}

      {/* Support/Resistance Lines */}
      {showSR && srLevels.map((sr, i) => (
        <g key={`sr-${i}`}>
          <line
            x1={padding.left}
            y1={yScale(sr.level)}
            x2={width - padding.right}
            y2={yScale(sr.level)}
            stroke={sr.type === 'resistance' ? '#ef4444' : '#10b981'}
            strokeWidth={1}
            strokeDasharray="6 3"
            opacity={0.5}
          />
          <text
            x={width - padding.right + 3}
            y={yScale(sr.level)}
            textAnchor="start"
            dominantBaseline="middle"
            fontSize="9"
            fill={sr.type === 'resistance' ? '#ef4444' : '#10b981'}
            opacity={0.7}
          >
            {sr.type === 'resistance' ? 'R' : 'S'}
          </text>
        </g>
      ))}

      {/* Bollinger Bands */}
      {showBollinger && bollinger && (
        <g>
          {/* Upper band */}
          {bollinger.upper.map((val, i) => {
            if (val === null || i === 0) return null
            const prev = bollinger.upper[i - 1]
            if (prev === null) return null
            return (
              <line
                key={`bb-u-${i}`}
                x1={xScale(i - 1)}
                y1={yScale(prev)}
                x2={xScale(i)}
                y2={yScale(val)}
                stroke="#8b5cf6"
                strokeWidth={1}
                opacity={0.4}
              />
            )
          })}
          {/* Lower band */}
          {bollinger.lower.map((val, i) => {
            if (val === null || i === 0) return null
            const prev = bollinger.lower[i - 1]
            if (prev === null) return null
            return (
              <line
                key={`bb-l-${i}`}
                x1={xScale(i - 1)}
                y1={yScale(prev)}
                x2={xScale(i)}
                y2={yScale(val)}
                stroke="#8b5cf6"
                strokeWidth={1}
                opacity={0.4}
              />
            )
          })}
          {/* Fill between bands */}
          {bollinger.upper.map((upperVal, i) => {
            const lowerVal = bollinger.lower[i]
            if (upperVal === null || lowerVal === null) return null
            return (
              <rect
                key={`bb-f-${i}`}
                x={xScale(i)}
                y={yScale(upperVal)}
                width={chartWidth / candles.length}
                height={yScale(lowerVal) - yScale(upperVal)}
                fill="#8b5cf6"
                opacity={0.05}
              />
            )
          })}
        </g>
      )}

      {/* Pattern Overlays */}
      {showPattern && patterns.map((p, i) => {
        const x1 = xScale(p.startIndex)
        const x2 = xScale(p.endIndex)
        return (
          <rect
            key={`pat-${i}`}
            x={x1}
            y={padding.top}
            width={x2 - x1}
            height={chartHeight}
            fill={patternColors[p.type] || 'rgba(255,255,255,0.05)'}
            rx={4}
          />
        )
      })}
    </g>
  )
}
