'use client'

import { useState } from 'react'
import { Search, ChevronDown, ChevronUp, BookOpen, PenLine, Calendar, Tag, Activity, Brain, Target, ChevronRight } from 'lucide-react'
import { MOCK_JOURNALS } from '@/lib/mock-data'

type JournalType = 'all' | 'pre_trade' | 'post_trade' | 'daily'

interface HistoryEntry {
  id: string
  type: 'pre_trade' | 'post_trade' | 'daily'
  content: Record<string, any>
  created_at: string
}

// Map mock journals to history entries
const sampleEntries: HistoryEntry[] = MOCK_JOURNALS.map(j => ({
  id: j.id,
  type: j.type === 'daily_review' ? 'daily' : j.type as any,
  content: {
    symbol: j.symbol,
    direction: j.direction,
    entry_price: j.entry,
    sl_price: j.sl,
    tp_price: j.tp,
    rr: (j as any).actualRR || '0',
    result: (j as any).result,
    emotion: j.emotion,
    thesis: (j as any).content?.thesis,
    lesson: (j as any).content?.lesson,
    plan_followed: (j as any).planFollowed,
    tags: j.type === 'pre_trade' ? ['Breakout', 'Bullish'] : j.type === 'post_trade' ? ['FOMO'] : [],
  },
  created_at: j.createdAt,
}))

const TYPE_BADGE: Record<string, { label: string; color: string }> = {
  pre_trade: { label: 'PRE-MISSION', color: 'bg-blue-50 text-blue-600 border-blue-100' },
  post_trade: { label: 'POST-ANALYSIS', color: 'bg-blue-50 text-blue-600 border-blue-100' },
  daily: { label: 'DAILY INTEL', color: 'bg-purple-50 text-purple-600 border-purple-100' },
}

const EMOTION_MAP: Record<string, string> = {
  confident: '🔥',
  in_the_zone: '😊',
  neutral: '😐',
  frustrated: '😤',
  anxious: '😨',
  desperate: '😭',
}

function getPreviewText(entry: HistoryEntry): string {
  const c = entry.content
  if (entry.type === 'pre_trade') return c.thesis || c.symbol || 'Operational Plan Initialized'
  if (entry.type === 'post_trade') return c.lesson || c.symbol || 'Post-Mission Analysis'
  return c.markets || c.tomorrow_focus || 'Market Intel Log'
}

function EntryCard({ entry }: { entry: HistoryEntry }) {
  const [expanded, setExpanded] = useState(false)
  const badge = TYPE_BADGE[entry.type]
  const preview = getPreviewText(entry)
  const date = new Date(entry.created_at).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const time = new Date(entry.created_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-6 py-4 flex items-center gap-4 hover:bg-slate-50/50 transition-all text-left"
      >
        <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${badge.color}`}>
          {badge.label}
        </span>
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-xl group-hover:scale-110 transition-transform">
            {EMOTION_MAP[entry.content.emotion] || entry.content.emotion || '😐'}
          </span>
          <span className="text-sm font-bold text-slate-700 truncate">{preview}</span>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{date}</span>
          <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">{time}</span>
        </div>
        <div className={`p-1 rounded-full transition-all ${expanded ? 'bg-slate-900 text-white' : 'text-slate-300'}`}>
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </button>

      {expanded && (
        <div className="px-6 pb-6 pt-2 space-y-6 border-t border-slate-50 animate-in slide-in-from-top-2 duration-300">
          {entry.type === 'pre_trade' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {entry.content.symbol && (
                  <div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Asset Protocol</div>
                    <div className="text-sm font-black text-slate-900 flex items-center gap-2">
                      {entry.content.symbol} 
                      <span className={`text-[10px] px-2 py-0.5 rounded ${entry.content.direction === 'LONG' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                        {entry.content.direction}
                      </span>
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-[8px] font-bold text-slate-400 uppercase">Entry</div>
                    <div className="text-[11px] font-black text-slate-900">{entry.content.entry_price}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-[8px] font-bold text-slate-400 uppercase">SL</div>
                    <div className="text-[11px] font-black text-red-500">{entry.content.sl_price}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-[8px] font-bold text-slate-400 uppercase">TP</div>
                    <div className="text-[11px] font-black text-blue-600">{entry.content.tp_price}</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {entry.content.thesis && (
                  <div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Intelligence Thesis</div>
                    <div className="text-xs text-slate-600 font-medium leading-relaxed italic border-l-2 border-slate-100 pl-3">{entry.content.thesis}</div>
                  </div>
                )}
                {entry.content.tags && entry.content.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {entry.content.tags.map((t: string) => (
                      <span key={t} className="text-[9px] font-black text-slate-400 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100 uppercase tracking-widest">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          {entry.type === 'post_trade' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-6">
                  <div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Mission Result</div>
                    <div className={`text-xl font-black ${entry.content.result === 'win' ? 'text-blue-600' : 'text-red-500'}`}>
                      {entry.content.result?.toUpperCase() || 'N/A'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Efficiency</div>
                    <div className="text-xl font-black text-slate-900">{entry.content.rr}R</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                    <Activity size={10} /> Protocol Adherence
                  </div>
                  <div className="text-xs font-bold text-slate-700 capitalize">{entry.content.plan_followed || 'Partial'}</div>
                </div>
              </div>
              <div className="space-y-4">
                {entry.content.lesson && (
                  <div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Post-Mortem Lesson</div>
                    <div className="text-xs text-slate-600 font-medium leading-relaxed italic border-l-2 border-slate-100 pl-3">{entry.content.lesson}</div>
                  </div>
                )}
              </div>
            </div>
          )}
          {entry.type === 'daily' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Brain size={12} /> Market Intelligence
                  </div>
                  <div className="text-xs text-slate-600 font-medium italic">{entry.content.markets || 'No market observations logged.'}</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Target size={12} /> Strategic Focus
                  </div>
                  <div className="text-xs text-slate-600 font-medium italic">{entry.content.tomorrow_focus || 'No strategic focus defined.'}</div>
                </div>
              </div>
            </div>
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
    <div className="max-w-4xl mx-auto space-y-10 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
              Operational Archives
            </span>
          </div>
          <h1 className="text-5xl j-heading text-slate-900">
            Log <span className="text-blue-600">History</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-xl">
            A comprehensive record of your trading operations and strategic analysis.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <a href="/journal/write" className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-100 flex items-center gap-2">
            <PenLine size={14} /> New Log
          </a>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-100 rounded-[2rem] p-4 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex p-1 bg-slate-50 rounded-2xl gap-1 shrink-0">
          {([
            ['all', 'ALL'],
            ['pre_trade', 'PRE'],
            ['post_trade', 'POST'],
            ['daily', 'DAILY'],
          ] as [JournalType, string][]).map(([type, label]) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === type ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative flex-1">
          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search logs by asset, setup, or keywords..."
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border-none text-slate-900 placeholder-slate-300 text-xs font-bold focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Emotion distribution chart placeholder */}
      {filtered.length > 0 && (
        <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Activity size={14} className="text-blue-600" /> Behavioral Flux
            </h3>
            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Rolling 30 Days</span>
          </div>
          <div className="h-24 flex items-center justify-around">
            {['🔥','😊','😐','😤','😨','😭'].map((emoji, i) => (
              <div key={emoji} className="flex flex-col items-center gap-2">
                <div className="w-1.5 bg-slate-50 rounded-full h-16 relative overflow-hidden">
                  <div 
                    className="absolute bottom-0 w-full bg-blue-600 transition-all duration-1000" 
                    style={{ height: `${[65, 80, 45, 30, 15, 10][i]}%`, opacity: (i+1)/6 }}
                  />
                </div>
                <span className="text-sm">{emoji}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Entry list */}
      {filtered.length > 0 ? (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {filtered.map(entry => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-20 text-center shadow-sm">
          <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <BookOpen size={40} className="text-slate-200" />
          </div>
          <h3 className="text-2xl j-heading text-slate-900 mb-2">No logs detected</h3>
          <p className="text-slate-400 text-sm mb-10 max-w-xs mx-auto">Your tactical mission history is empty. Start your first session log to begin analytical tracking.</p>
          <a href="/journal/write" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest transition-all shadow-xl shadow-slate-100">
            <PenLine size={16} /> New Session Log
          </a>
        </div>
      )}
    </div>
  )
}
