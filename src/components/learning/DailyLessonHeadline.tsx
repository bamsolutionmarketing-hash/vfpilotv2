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
      className="block glass rounded-xl p-4 hover:border-purple-500/30 transition-all group"
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
          isRead ? 'bg-surface-700' : 'bg-gradient-to-br from-purple-500 to-pink-500'
        }`}>
          {isRead ? (
            <BookOpen size={18} className="text-surface-400" />
          ) : (
            <Lightbulb size={18} className="text-white" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-surface-400 uppercase tracking-wider font-semibold">
              Bài học hôm nay
            </span>
            <span className="text-xs text-surface-500">•</span>
            <span className="text-xs text-purple-400 font-medium">
              #{dayNumber}/300
            </span>
            {isRead && (
              <span className="text-xs text-emerald-400 ml-auto">
                ✓ Đã đọc
              </span>
            )}
          </div>
          
          <h3 className="font-bold text-surface-100 truncate group-hover:text-purple-300 transition-colors">
            {article.nameVi}
          </h3>
          
          <p className="text-sm text-surface-400 line-clamp-1 mt-0.5">
            {article.excerpt}
          </p>

          <div className="flex items-center gap-3 mt-2">
            <span className={`text-[10px] px-2 py-0.5 rounded border ${difficultyColors[article.difficulty]}`}>
              {article.difficulty === 'Beginner' ? 'Cơ bản' : 
               article.difficulty === 'Intermediate' ? 'Trung cấp' : 'Nâng cao'}
            </span>
            <span className="text-[10px] text-surface-500">
              {article.readingTime} phút đọc
            </span>
            <span className="text-[10px] text-purple-400 ml-auto flex items-center gap-0.5 group-hover:gap-1 transition-all">
              Đọc ngay <ChevronRight size={12} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
