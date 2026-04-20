'use client'

interface TradeData {
  symbol: string
  result: 'win' | 'loss'
  actualRR: number
  date: string
}

interface WinLossChartProps {
  data: TradeData[]
  height?: number
  className?: string
}

export default function WinLossChart({ data, height = 180, className = '' }: WinLossChartProps) {
  const wins = data.filter(d => d.result === 'win')
  const losses = data.filter(d => d.result === 'loss')
  const winCount = wins.length
  const lossCount = losses.length
  const total = winCount + lossCount
  
  if (total === 0) {
    return (
      <div className={`flex items-center justify-center text-surface-500 text-sm ${className}`} style={{ height }}>
        Chưa có dữ liệu giao dịch
      </div>
    )
  }

  const winRate = total > 0 ? Math.round((winCount / total) * 100) : 0
  const maxBarHeight = height * 0.6
  const winHeight = total > 0 ? (winCount / Math.max(winCount, lossCount)) * maxBarHeight : 0
  const lossHeight = total > 0 ? (lossCount / Math.max(winCount, lossCount)) * maxBarHeight : 0

  // Recent trades for mini list
  const recentTrades = data.slice(0, 5)

  return (
    <div className={className}>
      {/* Main Bar Chart */}
      <div className="flex items-end justify-center gap-8 mb-4" style={{ height: maxBarHeight + 40 }}>
        {/* Win Bar */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div
              className="w-16 rounded-t-lg bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-700 flex items-end justify-center pb-2"
              style={{ height: winHeight }}
            >
              <span className="text-lg font-bold text-white">{winCount}</span>
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-emerald-500/20 rounded-t-lg blur-sm -z-10" />
          </div>
          <div className="mt-2 text-center">
            <div className="text-xs font-medium text-emerald-400">THẮNG</div>
            <div className="text-[10px] text-surface-500">{winRate}%</div>
          </div>
        </div>

        {/* VS Divider */}
        <div className="flex flex-col items-center pb-8">
          <div className="w-px h-8 bg-surface-600" />
          <span className="text-xs text-surface-500 my-1">/</span>
          <div className="w-px h-8 bg-surface-600" />
        </div>

        {/* Loss Bar */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div
              className="w-16 rounded-t-lg bg-gradient-to-t from-red-600 to-red-400 transition-all duration-700 flex items-end justify-center pb-2"
              style={{ height: lossHeight }}
            >
              <span className="text-lg font-bold text-white">{lossCount}</span>
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-red-500/20 rounded-t-lg blur-sm -z-10" />
          </div>
          <div className="mt-2 text-center">
            <div className="text-xs font-medium text-red-400">THUA</div>
            <div className="text-[10px] text-surface-500">{100 - winRate}%</div>
          </div>
        </div>
      </div>

      {/* Win Rate Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-surface-400 mb-1">
          <span>Tỷ lệ thắng</span>
          <span className={winRate >= 50 ? 'text-emerald-400' : 'text-amber-400'}>{winRate}%</span>
        </div>
        <div className="h-3 bg-surface-800 rounded-full overflow-hidden flex">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-700"
            style={{ width: `${winRate}%` }}
          />
          <div 
            className="h-full bg-gradient-to-r from-red-400 to-red-500 transition-all duration-700"
            style={{ width: `${100 - winRate}%` }}
          />
        </div>
      </div>

      {/* Recent Trades Mini List */}
      <div className="border-t border-surface-700 pt-3">
        <div className="text-[10px] text-surface-500 mb-2 uppercase tracking-wider">Giao dịch gần đây</div>
        <div className="space-y-1.5">
          {recentTrades.map((trade, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs">
              <span className="font-mono text-surface-400">{trade.symbol}</span>
              <div className="flex items-center gap-2">
                <span className={`font-medium ${trade.result === 'win' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {trade.result === 'win' ? '+' : ''}{trade.actualRR}R
                </span>
                <span className={`w-2 h-2 rounded-full ${trade.result === 'win' ? 'bg-emerald-500' : 'bg-red-500'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-surface-700">
        <div className="text-center">
          <div className="text-xs font-bold text-surface-200">{total}</div>
          <div className="text-[9px] text-surface-500">Tổng</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-bold text-emerald-400">
            {wins.reduce((sum, w) => sum + (w.actualRR || 0), 0).toFixed(1)}R
          </div>
          <div className="text-[9px] text-surface-500">Lợi nhuận</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-bold text-red-400">
            {losses.reduce((sum, l) => sum + Math.abs(l.actualRR || 0), 0).toFixed(1)}R
          </div>
          <div className="text-[9px] text-surface-500">Lỗ</div>
        </div>
      </div>
    </div>
  )
}
