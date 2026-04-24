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
      <div className={`flex items-center justify-center text-slate-500 text-sm ${className}`} style={{ height }}>
        No trade data available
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
              className="w-16 rounded-t-lg bg-gradient-to-t from-blue-700 to-blue-500 transition-all duration-700 flex items-end justify-center pb-2"
              style={{ height: winHeight }}
            >
              <span className="text-lg font-bold text-white">{winCount}</span>
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-blue-500/20 rounded-t-lg blur-sm -z-10" />
          </div>
          <div className="mt-2 text-center">
            <div className="text-xs font-black text-blue-600 uppercase tracking-widest">WINS</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{winRate}%</div>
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
            <div className="text-xs font-black text-red-500 uppercase tracking-widest">LOSSES</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{100 - winRate}%</div>
          </div>
        </div>
      </div>

      {/* Win Rate Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
          <span>Win Rate</span>
          <span className={winRate >= 50 ? 'text-blue-600' : 'text-amber-500'}>{winRate}%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden flex border border-slate-200">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-700 shadow-[0_0_10px_rgba(37,99,235,0.2)]"
            style={{ width: `${winRate}%` }}
          />
          <div 
            className="h-full bg-gradient-to-r from-red-400 to-red-600 transition-all duration-700"
            style={{ width: `${100 - winRate}%` }}
          />
        </div>
      </div>

      {/* Recent Trades Mini List */}
      <div className="border-t border-slate-100 pt-4">
        <div className="text-[9px] font-black text-slate-400 mb-3 uppercase tracking-[0.2em]">Live Session Data</div>
        <div className="space-y-2">
          {recentTrades.map((trade, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs font-bold">
              <span className="font-black text-slate-900 tracking-tight">{trade.symbol}</span>
              <div className="flex items-center gap-2">
                <span className={`${trade.result === 'win' ? 'text-blue-600' : 'text-red-500'}`}>
                  {trade.result === 'win' ? '+' : ''}{trade.actualRR}R
                </span>
                <div className={`w-2 h-2 rounded-full ${trade.result === 'win' ? 'bg-blue-600' : 'bg-red-500'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-slate-100">
        <div className="text-center">
          <div className="text-sm font-black text-slate-900 tracking-tighter">{total}</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Total</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-black text-blue-600 tracking-tighter">
            {wins.reduce((sum, w) => sum + (w.actualRR || 0), 0).toFixed(1)}R
          </div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Yield</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-black text-red-500 tracking-tighter">
            {losses.reduce((sum, l) => sum + Math.abs(l.actualRR || 0), 0).toFixed(1)}R
          </div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Drawdown</div>
        </div>
      </div>
    </div>
  )
}
