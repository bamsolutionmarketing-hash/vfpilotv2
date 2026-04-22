'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Lightbulb, ChevronRight, BookOpen } from 'lucide-react'
import { getTodaysDailyLesson, DailyLesson, isLessonRead } from '@/lib/learning-articles'

export default function DailyLessonHeadline() {
  const [dailyLesson, setDailyLesson] = useState<DailyLesson | null>(null)
  const [isRead, setIsRead] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const lesson = getTodaysDailyLesson()
    setDailyLesson(lesson)
    setIsRead(isLessonRead(lesson.article.slug))
  }, [])

  if (!mounted || !dailyLesson) {
    return (
      <div className="glass rounded-xl p-4 animate-pulse">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-700" />
          <div className="flex-1">
            <div className="h-4 bg-surface-700 rounded w-3/4 mb-2" />
            <div className="h-3 bg-surface-700 rounded w-1/2" />
          </div>
        </div>
      </div>
    )
  }

  const { article, dayNumber } = dailyLesson
  const difficultyColors = {
    Beginner: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Intermediate: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Advanced: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  }

  return (
    <Link
      href={`/journal/learn/${article.slug}`}
      className="block bg-white border border-slate-100 rounded-[2.5rem] p-8 hover:border-emerald-200 hover:shadow-xl transition-all group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
        <Lightbulb size={120} />
      </div>
      
      <div className="flex items-start gap-6 relative z-10">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shrink-0 transition-all ${
          isRead ? 'bg-slate-50 text-slate-300' : 'bg-slate-900 text-emerald-400 shadow-xl shadow-slate-200 group-hover:scale-105'
        }`}>
          {isRead ? (
            <BookOpen size={24} />
          ) : (
            <Lightbulb size={24} />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              Active Intel
            </span>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
              Session #{dayNumber}
            </span>
            {isRead && (
              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest ml-auto flex items-center gap-1">
                <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" /> Analyzed
              </span>
            )}
          </div>
          
          <h3 className="text-2xl j-heading text-slate-900 truncate group-hover:text-emerald-600 transition-colors">
            {article.nameVi}
          </h3>
          
          <p className="text-slate-500 text-sm font-medium italic mt-2 line-clamp-1">
            {article.excerpt}
          </p>

          <div className="flex items-center gap-4 mt-6">
            <span className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest border whitespace-nowrap ${
              article.difficulty === 'Beginner' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
              article.difficulty === 'Intermediate' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
              'bg-purple-50 text-purple-600 border-purple-100'
            }`}>
              {article.difficulty}
            </span>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              {article.readingTime} MINS Read
            </span>
            <span className="text-[10px] font-black text-emerald-600 ml-auto flex items-center gap-2 group-hover:translate-x-1 transition-all">
              ENGAGE <ChevronRight size={14} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
