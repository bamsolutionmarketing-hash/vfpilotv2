'use client'

export interface PlanData {
  status: 'yes' | 'partial' | 'no'
  count: number
  label: string
}

export interface PlanAdherenceChartProps {
  data: PlanData[]
  size?: number
  className?: string
}

const STATUS_COLORS = {
  yes: '#2563eb',     // Tech Blue
  partial: '#f59e0b', // amber
  no: '#ef4444',      // red
}

const STATUS_LABELS = {
  yes: 'Theo kế hoạch',
  partial: 'Một phần',
  no: 'Không theo',
}

const STATUS_EMOJIS = {
  yes: '✓',
  partial: '~',
  no: '✗',
}

export default function PlanAdherenceChart({ data, size = 140, className = '' }: PlanAdherenceChartProps) {
  const total = data.reduce((sum, d) => sum + d.count, 0)
  
  if (total === 0) {
    return (
      <div className={`flex items-center justify-center text-surface-500 text-sm ${className}`}>
        Chưa có dữ liệu
      </div>
    )
  }

  // Calculate pie segments
  let currentAngle = 0
  const segments = data.map((item) => {
    const percentage = (item.count / total) * 100
    const angle = (item.count / total) * 360
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    currentAngle += angle
    
    return {
      ...item,
      percentage: Math.round(percentage),
      startAngle,
      endAngle,
    }
  })

  // Convert polar to cartesian
  const polarToCartesian = (cx: number, cy: number, r: number, angle: number) => {
    const angleInRadians = (angle - 90) * Math.PI / 180.0
    return {
      x: cx + r * Math.cos(angleInRadians),
      y: cy + r * Math.sin(angleInRadians),
    }
  }

  // Create arc path
  const createArc = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(cx, cy, r, endAngle)
    const end = polarToCartesian(cx, cy, r, startAngle)
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
    
    return [
      'M', cx, cy,
      'L', start.x, start.y,
      'A', r, r, 0, largeArcFlag, 0, end.x, end.y,
      'Z'
    ].join(' ')
  }

  const center = size / 2
  const radius = size * 0.4
  const innerRadius = size * 0.25

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Pie Chart */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Donut segments */}
          {segments.map((segment, idx) => (
            <g key={idx}>
              {/* Outer arc */}
              <path
                d={createArc(center, center, radius, segment.startAngle, segment.endAngle)}
                fill={STATUS_COLORS[segment.status]}
                stroke="#f8fafc"
                strokeWidth="2"
                className="transition-all duration-500 hover:opacity-80 cursor-pointer"
              />
              {/* Inner arc (donut hole) */}
              <path
                d={createArc(center, center, innerRadius, segment.startAngle, segment.endAngle)}
                fill="#f8fafc"
              />
            </g>
          ))}
          
          {/* Center text */}
          <text
            x={center}
            y={center}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-slate-900 text-sm font-black"
            transform={`rotate(90 ${center} ${center})`}
          >
            {segments.find(s => s.status === 'yes')?.percentage || 0}%
          </text>
        </svg>
        
        {/* Label below chart */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-[10px] text-surface-500">Tuân thủ</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 mt-4">
        {segments.map((segment, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span 
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: STATUS_COLORS[segment.status] }}
            />
            <span className="text-xs text-surface-400">
              {STATUS_EMOJIS[segment.status]} {STATUS_LABELS[segment.status]}
            </span>
            <span className="text-xs font-medium text-surface-300">
              {segment.count} ({segment.percentage}%)
            </span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-3 pt-3 border-t border-surface-700 w-full">
        <div className="flex justify-between items-center">
          <span className="text-xs text-surface-500">Tổng số lệnh có kế hoạch:</span>
          <span className="text-sm font-bold text-surface-300">{total}</span>
        </div>
      </div>
    </div>
  )
}
