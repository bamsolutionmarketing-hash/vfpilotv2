'use client'

interface RadarChartProps {
  data: {
    label: string
    value: number // 0-100
    color?: string
  }[]
  size?: number
  className?: string
  centerLabel?: string
  centerValue?: string | number
}

export default function RadarChart({ data, size = 280, className = '', centerLabel, centerValue }: RadarChartProps) {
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
    const labelRadius = radius + 45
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
        {/* Background grid polygons - adjusted for light mode */}
        {gridPolygons.map((points, level) => (
          <polygon
            key={level}
            points={points.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="rgba(0, 0, 0, 0.05)"
            strokeWidth="1"
          />
        ))}

        {/* Axis lines - adjusted for light mode */}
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
              stroke="rgba(0, 0, 0, 0.05)"
              strokeWidth="1"
            />
          )
        })}

        {/* Data area */}
        <polygon
          points={dataPolygon}
          fill="rgba(37, 99, 235, 0.1)"
          stroke="#2563eb"
          strokeWidth="2.5"
          className="transition-all duration-700"
        />

        {/* Data points */}
        {dataPoints.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="4.5"
            fill="#2563eb"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            className="transition-all duration-700 shadow-sm"
          />
        ))}

        {/* Labels - adjusted for light mode */}
        {data.map((item, index) => {
          const point = labelPoints[index]
          return (
            <g key={index}>
              <text
                x={point.x}
                y={point.y}
                textAnchor="middle"
                className="fill-slate-400 font-bold uppercase tracking-widest"
                style={{ fontSize: '9px' }}
              >
                {item.label}
              </text>
              <text
                x={point.x}
                y={point.y + 12}
                textAnchor="middle"
                className="fill-slate-900 font-extrabold"
                style={{ fontSize: '11px' }}
              >
                {item.value}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Center Score - adjusted for light mode */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="text-3xl font-extrabold text-[#2563eb] tracking-tighter">
            {centerValue ?? avgScore}
          </div>
          <div className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">
            {centerLabel ?? 'Pilot Score'}
          </div>
        </div>
      </div>
    </div>
  )
}

// Predefined trading dimensions
export const TRADING_DIMENSIONS = [
  { label: 'EXPERIENCE', key: 'experience' },
  { label: 'RISK MGMT', key: 'risk' },
  { label: 'DISCIPLINE', key: 'discipline' },
  { label: 'PATIENCE', key: 'patience' },
  { label: 'EFFICIENCY', key: 'profit' },
]

// Calculate scores from journals and user stats
export function calculateRadarScores(user: any, journals: any[]) {
  const winTrades = journals.filter(j => j.result === 'win').length
  const totalTrades = journals.filter(j => j.result).length
  const winRate = totalTrades > 0 ? (winTrades / totalTrades) * 100 : 0
  
  const experience = Math.min(100, (user.journalsWritten * 2) + (user.level * 5))
  const avgRR = user.avgRR || 1.5
  const risk = Math.min(100, (avgRR / 3) * 100)
  const discipline = Math.min(100, user.planAdherence + (user.streak * 2))
  const patience = Math.min(100, (user.habitStreak || user.streak) * 5)
  const profit = Math.min(100, winRate + (parseFloat(user.totalPnL) || 0) * 2)
  
  return [
    { label: 'EXPERIENCE', value: Math.round(experience) },
    { label: 'RISK MGMT', value: Math.round(risk) },
    { label: 'DISCIPLINE', value: Math.round(discipline) },
    { label: 'PATIENCE', value: Math.round(patience) },
    { label: 'EFFICIENCY', value: Math.round(profit) },
  ]
}
