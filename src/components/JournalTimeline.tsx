'use client'

import Link from 'next/link'
import { FileText, TrendingUp, Target, Clock, ArrowRight } from 'lucide-react'

interface JournalEntry {
  id: string
  type: 'pre_trade' | 'post_trade' | 'daily_review'
  symbol?: string
  result?: 'win' | 'loss'
  actualRR: string
  emotion: string
  createdAt: string
  planFollowed?: 'yes' | 'partial' | 'no'
  setup?: string
}

interface JournalTimelineProps {
  entries: JournalEntry[]
  className?: string
}

const TYPE_CONFIG = {
  pre_trade: {
    icon: Target,
    label: 'TRƯỚC',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    text: 'text-amber-600',
    color: '#d97706',
  },
  post_trade: {
    icon: TrendingUp,
    label: 'SAU',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    text: 'text-blue-600',
    color: '#2563eb',
  },
  daily_review: {
    icon: FileText,
    label: 'HÀNG NGÀY',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    text: 'text-blue-600',
    color: '#2563eb',
  },
}

const EMOTION_ICONS: Record<string, string> = {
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

export default function JournalTimeline({ entries, className = '' }: JournalTimelineProps) {
  const recentEntries = entries.slice(0, 5)
  
  if (recentEntries.length === 0) {
    return (
      <div className={`text-center py-8 text-slate-400 ${className}`}>
        <FileText size={32} className="mx-auto mb-2 opacity-50" />
        <p className="text-sm">Chưa có nhật ký</p>
      </div>
    )
  }

  return (
    <div className={className}>
      {/* Timeline */}
      <div className="relative">
        {/* Connecting line */}
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-slate-100" />
        
        {recentEntries.map((entry, idx) => {
          const config = TYPE_CONFIG[entry.type]
          const Icon = config.icon
          const emotionIcon = EMOTION_ICONS[entry.emotion] || '😐'
          const isWin = entry.result === 'win'
          const isLoss = entry.result === 'loss'
          
          return (
            <div key={entry.id} className="relative flex gap-4 mb-4 last:mb-0 group">
              {/* Timeline node */}
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl ${config.bg} border ${config.border} flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm`}>
                  <Icon size={20} className={config.text} />
                </div>
                {/* Connector dot */}
                {idx < recentEntries.length - 1 && (
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-200" />
                )}
              </div>
              
              {/* Card content */}
              <div className="flex-1 bg-white rounded-xl p-3 border border-slate-100 hover:border-blue-200 transition-all hover:shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black tracking-widest ${config.bg} ${config.text}`}>
                        {config.label}
                      </span>
                      {entry.symbol && (
                        <span className="font-black text-sm text-slate-900 truncate tracking-tight">
                          {entry.symbol}
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-slate-400 ml-auto flex items-center gap-1">
                        <Clock size={10} />
                        {new Date(entry.createdAt).toLocaleDateString('vi-VN', { 
                          day: 'numeric', 
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    
                    {/* Stats row */}
                    <div className="flex items-center gap-3 text-xs">
                      {/* Emotion */}
                      <span className="flex items-center gap-1 text-slate-600 font-medium" title="Cảm xúc">
                        <span>{emotionIcon}</span>
                        <span className="capitalize">{entry.emotion.replace(/_/g, ' ')}</span>
                      </span>
                      
                      {/* Result */}
                      {entry.result && (
                        <span className={`flex items-center gap-1 font-medium ${isWin ? 'text-blue-600' : 'text-red-400'}`}>
                          {isWin ? '✓' : '✗'} {entry.actualRR}R
                        </span>
                      )}
                      
                      {/* Plan adherence */}
                      {entry.planFollowed && (
                        <span className={`flex items-center gap-1 ${
                          entry.planFollowed === 'yes' ? 'text-blue-600' :
                          entry.planFollowed === 'partial' ? 'text-amber-400' :
                          'text-red-400'
                        }`}>
                          {entry.planFollowed === 'yes' ? '✓ Plan' :
                           entry.planFollowed === 'partial' ? '~ Plan' : '✗ Plan'}
                        </span>
                      )}
                    </div>
                    
                    {/* Setup tag if available */}
                    {entry.setup && (
                      <div className="mt-2">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-surface-700/50 text-[10px] text-surface-400">
                          {entry.setup}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Arrow indicator */}
                  <ArrowRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-1" />
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {/* View all link */}
      <div className="mt-4 text-center">
        <Link 
          href="/journal/history"
          className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-2 mx-auto w-fit"
        >
          Xem tất cả nhật ký
          <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  )
}
