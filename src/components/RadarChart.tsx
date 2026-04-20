'use client'

interface RadarChartProps {
  data: {
    label: string
    value: number // 0-100
    color?: string
  }[]
  size?: number
  className?: string
}

export default function RadarChart({ data, size = 280, className = '' }: RadarChartProps) {
  const center = size / 2
  const radius = size * 0.35
  const levels = 5
  
  // Calculate polygon points
  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2
    const r = (value / 100) * radius
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    }
  }

  // Generate grid polygon points
  const gridPolygons = Array.from({ length: levels }, (_, i) => {
    const levelRadius = ((i + 1) / levels) * radius
    return data.map((_, index) => {
      const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2
      return {
        x: center + levelRadius * Math.cos(angle),
        y: center + levelRadius * Math.sin(angle),
      }
    })
  })

  // Data polygon points
  const dataPoints = data.map((item, index) => getPoint(index, item.value))
  const dataPolygon = dataPoints.map(p => `${p.x},${p.y}`).join(' ')

  // Label positions (slightly outside the radius)
  const labelPoints = data.map((_, index) => {
    const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2
    const labelRadius = radius + 30
    return {
      x: center + labelRadius * Math.cos(angle),
      y: center + labelRadius * Math.sin(angle),
    }
  })

  // Calculate center score
  const avgScore = Math.round(data.reduce((sum, item) => sum + item.value, 0) / data.length)

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="overflow-visible">
        {/* Background grid polygons */}
        {gridPolygons.map((points, level) => (
          <polygon
            key={level}
            points={points.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="rgba(148, 163, 184, 0.2)"
            strokeWidth="1"
            strokeDasharray={level === levels - 1 ? 'none' : '4,4'}
          />
        ))}

        {/* Axis lines */}
        {data.map((_, index) => {
          const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2
          const endX = center + radius * Math.cos(angle)
          const endY = center + radius * Math.sin(angle)
          return (
            <line
              key={index}
              x1={center}
              y1={center}
              x2={endX}
              y2={endY}
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="1"
            />
          )
        })}

        {/* Data area */}
        <polygon
          points={dataPolygon}
          fill="rgba(16, 185, 129, 0.2)"
          stroke="#10b981"
          strokeWidth="2"
          className="transition-all duration-500"
        />

        {/* Data points */}
        {dataPoints.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="5"
            fill="#10b981"
            stroke="#1e293b"
            strokeWidth="2"
            className="transition-all duration-500"
          />
        ))}

        {/* Labels */}
        {data.map((item, index) => {
          const point = labelPoints[index]
          const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2
          const isTop = angle < -Math.PI / 4 && angle > -Math.PI * 0.75
          const isBottom = angle > Math.PI / 4 && angle < Math.PI * 0.75
          
          return (
            <g key={index}>
              <text
                x={point.x}
                y={point.y - 8}
                textAnchor="middle"
                className="text-xs fill-surface-300 font-medium"
                style={{ fontSize: '11px' }}
              >
                {item.label}
              </text>
              <text
                x={point.x}
                y={point.y + 8}
                textAnchor="middle"
                className="text-xs fill-emerald-400 font-bold"
                style={{ fontSize: '11px' }}
              >
                {item.value}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Center Score */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-400">{avgScore}</div>
          <div className="text-[10px] text-surface-500 uppercase">Điểm Pilot</div>
        </div>
      </div>
    </div>
  )
}

// Predefined trading dimensions
export const TRADING_DIMENSIONS = [
  { label: 'Kinh nghiệm', key: 'experience' },
  { label: 'Quản lý rủi ro', key: 'risk' },
  { label: 'Kỷ luật', key: 'discipline' },
  { label: 'Kiên nhẫn', key: 'patience' },
  { label: 'Lợi nhuận', key: 'profit' },
]

// Calculate scores from journals and user stats
export function calculateRadarScores(user: any, journals: any[]) {
  const winTrades = journals.filter(j => j.result === 'win').length
  const totalTrades = journals.filter(j => j.result).length
  const winRate = totalTrades > 0 ? (winTrades / totalTrades) * 100 : 0
  
  // Experience: based on journal count and level
  const experience = Math.min(100, (user.journalsWritten * 2) + (user.level * 5))
  
  // Risk Management: based on RR ratio and plan adherence
  const avgRR = user.avgRR || 1.5
  const risk = Math.min(100, (avgRR / 3) * 100)
  
  // Discipline: based on plan adherence and streak
  const discipline = Math.min(100, user.planAdherence + (user.streak * 2))
  
  // Patience: based on habit score and no-overtrading
  const patience = Math.min(100, (user.habitStreak || user.streak) * 5)
  
  // Profit: based on win rate and PnL
  const profit = Math.min(100, winRate + (parseFloat(user.totalPnL) || 0) * 2)
  
  return [
    { label: 'Kinh nghiệm', value: Math.round(experience) },
    { label: 'Quản lý rủi ro', value: Math.round(risk) },
    { label: 'Kỷ luật', value: Math.round(discipline) },
    { label: 'Kiên nhẫn', value: Math.round(patience) },
    { label: 'Lợi nhuận', value: Math.round(profit) },
  ]
}
