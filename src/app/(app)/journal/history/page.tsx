'use client'

import { useState } from 'react'
import { Search, ChevronDown, ChevronUp, BookOpen, PenLine, Calendar } from 'lucide-react'

type JournalType = 'all' | 'pre_trade' | 'post_trade' | 'daily'

interface HistoryEntry {
  id: string
  type: 'pre_trade' | 'post_trade' | 'daily'
  content: Record<string, any>
  created_at: string
}

// Sample data — will be replaced with real DB fetch
const sampleEntries: HistoryEntry[] = []

const TYPE_BADGE: Record<string, { label: string; color: string }> = {
  pre_trade: { label: 'Pre-Trade', color: 'bg-emerald-500/20 text-emerald-400' },
  post_trade: { label: 'Post-Trade', color: 'bg-cyan-500/20 text-cyan-400' },
  daily: { label: 'Daily', color: 'bg-purple-500/20 text-purple-400' },
}

function getPreviewText(entry: HistoryEntry): string {
  const c = entry.content
  if (entry.type === 'pre_trade') return c.thesis || c.symbol || 'No content'
  if (entry.type === 'post_trade') return c.lesson || c.symbol || 'No content'
  return c.markets || c.tomorrow_focus || 'No content'
}

function EntryCard({ entry }: { entry: HistoryEntry }) {
  const [expanded, setExpanded] = useState(false)
  const badge = TYPE_BADGE[entry.type]
  const preview = getPreviewText(entry)
  const date = new Date(entry.created_at).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const time = new Date(entry.created_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="glass rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-surface-800/50 transition-colors text-left"
      >
        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-medium ${badge.color}`}>
          {badge.label}
        </span>
        <span className="text-lg">{entry.content.emotion || ''}</span>
        <span className="flex-1 text-sm text-surface-300 truncate">{preview}</span>
        <span className="text-xs text-surface-500 shrink-0">{date} {time}</span>
        {expanded ? <ChevronUp size={16} className="text-surface-500" /> : <ChevronDown size={16} className="text-surface-500" />}
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-2 border-t border-surface-800">
          {entry.type === 'pre_trade' && (
            <>
              {entry.content.symbol && <div className="pt-3 text-sm"><span className="text-surface-400">Symbol:</span> <span className="text-white font-medium">{entry.content.symbol} {entry.content.direction}</span></div>}
              {entry.content.thesis && <div className="text-sm"><span className="text-surface-400">Luận điểm:</span> <span className="text-surface-200">{entry.content.thesis}</span></div>}
              {entry.content.invalidation && <div className="text-sm"><span className="text-surface-400">Vô hiệu:</span> <span className="text-surface-200">{entry.content.invalidation}</span></div>}
              {entry.content.entry_price && <div className="text-sm"><span className="text-surface-400">Entry:</span> {entry.content.entry_price} | <span className="text-surface-400">SL:</span> {entry.content.sl_price} | <span className="text-surface-400">TP:</span> {entry.content.tp_price}</div>}
              {entry.content.rr && <div className="text-sm"><span className="text-surface-400">R:R:</span> <span className="text-emerald-400 font-medium">{entry.content.rr}R</span></div>}
            </>
          )}
          {entry.type === 'post_trade' && (
            <>
              {entry.content.symbol && <div className="pt-3 text-sm"><span className="text-surface-400">Symbol:</span> <span className="text-white font-medium">{entry.content.symbol} {entry.content.direction}</span></div>}
              {entry.content.result && <div className="text-sm"><span className="text-surface-400">Kết quả:</span> <span className={entry.content.result === 'win' ? 'text-emerald-400' : entry.content.result === 'loss' ? 'text-red-400' : 'text-surface-400'}>{entry.content.result.toUpperCase()}</span></div>}
              {entry.content.plan_followed && <div className="text-sm"><span className="text-surface-400">Theo kế hoạch:</span> {entry.content.plan_followed}</div>}
              {entry.content.lesson && <div className="text-sm"><span className="text-surface-400">Bài học:</span> <span className="text-surface-200">{entry.content.lesson}</span></div>}
              {entry.content.would_change && <div className="text-sm"><span className="text-surface-400">Thay đổi:</span> <span className="text-surface-200">{entry.content.would_change}</span></div>}
            </>
          )}
          {entry.type === 'daily' && (
            <>
              {entry.content.markets && <div className="pt-3 text-sm"><span className="text-surface-400">Thị trường:</span> <span className="text-surface-200">{entry.content.markets}</span></div>}
              {entry.content.setups && <div className="text-sm"><span className="text-surface-400">Setups:</span> <span className="text-surface-200">{entry.content.setups}</span></div>}
              {entry.content.tomorrow_focus && <div className="text-sm"><span className="text-surface-400">Ngày mai:</span> <span className="text-surface-200">{entry.content.tomorrow_focus}</span></div>}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default function HistoryPage() {
  const [filter, setFilter] = useState<JournalType>('all')
  const [search, setSearch] = useState('')

  const filtered = sampleEntries.filter(e => {
    if (filter !== 'all' && e.type !== filter) return false
    if (search) {
      const text = JSON.stringify(e.content).toLowerCase()
      if (!text.includes(search.toLowerCase())) return false
    }
    return true
  })

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Lịch sử nhật ký</h1>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-surface-800 rounded-xl p-1">
        {([
          ['all', 'Tất cả'],
          ['pre_trade', 'Pre'],
          ['post_trade', 'Post'],
          ['daily', 'Daily'],
        ] as [JournalType, string][]).map(([type, label]) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === type ? 'bg-emerald-500 text-white' : 'text-surface-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Tìm kiếm nhật ký..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 text-sm focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {/* Emotion distribution chart placeholder */}
      {filtered.length > 0 && (
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-3">Phân bố cảm xúc (30 ngày)</h3>
          <div className="h-24 flex items-center justify-center text-surface-500 text-sm">
            Chart placeholder — Recharts BarChart
          </div>
        </div>
      )}

      {/* Entry list */}
      {filtered.length > 0 ? (
        <div className="space-y-2">
          {filtered.map(entry => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl p-12 text-center">
          <BookOpen size={48} className="mx-auto text-surface-600 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Chưa có nhật ký</h3>
          <p className="text-surface-400 text-sm mb-6">Bắt đầu viết nhật ký đầu tiên của bạn</p>
          <a href="/journal/write" className="inline-block px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-sm transition-colors">
            + Viết nhật ký
          </a>
        </div>
      )}
    </div>
  )
}
