'use client'

interface EmotionData {
  date: string
  emotion: string
  result?: 'win' | 'loss' | undefined
  symbol?: string
}

interface EmotionChartProps {
  data: EmotionData[]
  height?: number
  className?: string
}

// Map emotions to scores (-100 to +100, 0 is neutral)
const EMOTION_SCORES: Record<string, number> = {
  'in_the_zone': 100,
  'confident': 80,
  'excited': 70,
  'calm': 50,
  'relieved': 40,
  'neutral': 0,
  'nervous': -40,
  'disappointed': -60,
  'frustrated': -80,
}

// Map emotions to colors - positive=emerald, neutral=slate, negative=red
const getEmotionColor = (score: number): string => {
  if (score > 50) return '#2563eb' // blue-600 (very positive)
  if (score > 20) return '#3b82f6' // blue-500 (positive)
  if (score > 0) return '#60a5fa' // blue-400 (slightly positive)
  if (score === 0) return '#64748b' // slate-500 (neutral)
  if (score > -30) return '#fb923c' // orange-400 (slightly negative)
  if (score > -60) return '#f87171' // red-400 (negative)
  return '#dc2626' // red-600 (very negative)
}

const EMOTION_EMOJIS: Record<string, string> = {
  'in_the_zone': '🔥',
  'confident': '😎',
  'excited': '🤩',
  'calm': '😌',
  'relieved': '😮‍💨',
  'neutral': '😐',
  'nervous': '😰',
  'disappointed': '😞',
  'frustrated': '😤',
}

export default function EmotionChart({ data, height = 180, className = '' }: EmotionChartProps) {
  // Limit to 12 most recent trades for better spacing
  const chartData = [...data].slice(-12).reverse()
  
  if (chartData.length === 0) return null

  const svgWidth = 400
  const svgHeight = height
  const padding = { top: 25, right: 20, bottom: 35, left: 45 }
  const chartWidth = svgWidth - padding.left - padding.right
  const chartHeight = svgHeight - padding.top - padding.bottom
  const pointWidth = chartData.length > 1 ? chartWidth / (chartData.length - 1) : chartWidth / 2

  // Calculate points for SVG path
  const getY = (score: number) => {
    // Map -100..100 to chart height (inverted, because SVG Y=0 is top)
    const normalized = (score + 100) / 200 // -100..100 -> 0..1
    return padding.top + (1 - normalized) * chartHeight
  }

  const getX = (index: number) => {
    if (chartData.length === 1) return padding.left + chartWidth / 2
    return padding.left + (index * pointWidth)
  }

  // Build heartbeat path
  const buildPath = () => {
    if (chartData.length === 0) return ''
    
    let path = `M ${getX(0)} ${getY(EMOTION_SCORES[chartData[0].emotion] || 0)}`
    
    for (let i = 1; i < chartData.length; i++) {
      const x = getX(i)
      const y = getY(EMOTION_SCORES[chartData[i].emotion] || 0)
      const prevX = getX(i - 1)
      const prevY = getY(EMOTION_SCORES[chartData[i - 1].emotion] || 0)
      
      // Bezier curve for smooth heartbeat-like transition
      const cp1x = prevX + (x - prevX) * 0.3
      const cp1y = prevY
      const cp2x = prevX + (x - prevX) * 0.7
      const cp2y = y
      
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y}`
    }
    
    return path
  }

  // Build area path (for gradient fill)
  const buildAreaPath = () => {
    const zeroY = getY(0)
    const linePath = buildPath()
    const lastX = getX(chartData.length - 1)
    const firstX = getX(0)
    
    return `${linePath} L ${lastX} ${zeroY} L ${firstX} ${zeroY} Z`
  }

  return (
    <div className={`w-full ${className}`} style={{ height }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${svgWidth} ${svgHeight}`} preserveAspectRatio="xMidYMid meet">
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="positiveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="negativeGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Zero line (center) */}
        <line
          x1={padding.left}
          y1={getY(0)}
          x2={svgWidth - padding.right}
          y2={getY(0)}
          stroke="#64748b"
          strokeWidth="1"
          strokeDasharray="4,4"
        />

        {/* Grid lines */}
        {[-75, -50, -25, 25, 50, 75].map((score) => (
          <line
            key={score}
            x1={padding.left}
            y1={getY(score)}
            x2={svgWidth - padding.right}
            y2={getY(score)}
            stroke="#e2e8f0"
            strokeWidth="1"
            opacity="0.5"
          />
        ))}

        {/* Positive area fill */}
        <path
          d={buildAreaPath()}
          fill="url(#positiveGradient)"
          opacity="0.5"
        />

        {/* Negative area fill (below zero) */}
        <path
          d={buildAreaPath()}
          fill="url(#negativeGradient)"
          opacity="0.5"
        />

        {/* Heartbeat line - segmented by positive/negative */}
        {chartData.map((item, idx) => {
          if (idx === 0) return null
          const prevScore = EMOTION_SCORES[chartData[idx - 1].emotion] || 0
          const currScore = EMOTION_SCORES[item.emotion] || 0
          const x1 = getX(idx - 1)
          const y1 = getY(prevScore)
          const x2 = getX(idx)
          const y2 = getY(currScore)
          const isNegative = currScore < 0 || prevScore < 0
          const strokeColor = isNegative ? '#dc2626' : '#2563eb'
          
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          )
        })}

        {/* Data points with icons */}
        {chartData.map((item, idx) => {
          const score = EMOTION_SCORES[item.emotion] || 0
          const x = getX(idx)
          const y = getY(score)
          const color = getEmotionColor(score)
          const emoji = EMOTION_EMOJIS[item.emotion] || '😐'
          
          return (
            <g key={idx}>
              {/* Point */}
              <circle
                cx={x}
                cy={y}
                r="3"
                fill={color}
                stroke="#1e293b"
                strokeWidth="1"
                className="transition-all duration-300"
              />
              {/* Glow effect */}
              <circle
                cx={x}
                cy={y}
                r="5"
                fill={color}
                opacity="0.3"
              />
            </g>
          )
        })}

        {/* Y-axis labels */}
        <text x={padding.left - 8} y={getY(100) + 3} textAnchor="end" className="fill-blue-600 font-black" style={{ fontSize: '9px' }}>+100</text>
        <text x={padding.left - 8} y={getY(50) + 3} textAnchor="end" className="fill-blue-400 font-bold" style={{ fontSize: '9px' }}>+50</text>
        <text x={padding.left - 8} y={getY(0) + 3} textAnchor="end" className="fill-slate-400" style={{ fontSize: '9px' }}>0</text>
        <text x={padding.left - 8} y={getY(-50) + 3} textAnchor="end" className="fill-red-300" style={{ fontSize: '9px' }}>-50</text>
        <text x={padding.left - 8} y={getY(-100) + 3} textAnchor="end" className="fill-red-400" style={{ fontSize: '9px' }}>-100</text>
      </svg>

      {/* Bottom emotion row */}
      <div className="flex justify-around px-12 mt-2">
        {chartData.slice(0, 12).map((item, idx) => {
          const emoji = EMOTION_EMOJIS[item.emotion] || '😐'
          const score = EMOTION_SCORES[item.emotion] || 0
          return (
            <div key={idx} className="text-xs" title={`${emoji} ${score}`}>
              <span className={score > 0 ? 'text-blue-500' : score < 0 ? 'text-red-400' : 'text-slate-400'}>
                {emoji}
              </span>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-4 mt-3 text-[9px] font-black uppercase tracking-widest text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-blue-600"></span>
          Positive (+)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-slate-500"></span>
          Neutral (0)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          Negative (-)
        </span>
      </div>
    </div>
  )
}
