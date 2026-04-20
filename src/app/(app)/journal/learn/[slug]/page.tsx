'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ARTICLES, CATEGORY_LABELS, DIFFICULTY_COLORS, markLessonAsRead, isLessonRead } from '@/lib/learning-articles'
import { CheckCircle, ChevronLeft, BookOpen, Clock, TrendingUp } from 'lucide-react'

export default function ArticleDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const article = ARTICLES.find(a => a.slug === slug)
  const [isRead, setIsRead] = useState(false)
  const [xpAwarded, setXpAwarded] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (article) {
      setIsRead(isLessonRead(article.slug))
    }
  }, [article])

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="text-4xl mb-4">📄</div>
        <h1 className="text-xl font-bold mb-2">Không tìm thấy bài học</h1>
        <Link href="/journal/learn" className="text-sm text-purple-400 hover:text-purple-300">
          ← Quay lại thư viện
        </Link>
      </div>
    )
  }

  const handleMarkRead = () => {
    const xpGranted = markLessonAsRead(article.slug)
    setIsRead(true)
    setXpAwarded(xpGranted)
  }

  // Difficulty color mapping
  const difficultyColors = {
    Beginner: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', label: 'Cơ bản' },
    Intermediate: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', label: 'Trung cấp' },
    Advanced: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20', label: 'Nâng cao' },
  }
  const diffStyle = difficultyColors[article.difficulty]

  // Simple markdown-like rendering
  const renderContent = (md: string) => {
    return md.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h2 key={i} className="text-lg font-bold mt-6 mb-3 text-surface-100">{line.slice(3)}</h2>
      if (line.startsWith('### ')) return <h3 key={i} className="text-sm font-bold mt-4 mb-2 text-surface-200">{line.slice(4)}</h3>
      if (line.startsWith('- ')) return <li key={i} className="text-sm text-surface-300 ml-4 list-disc">{renderInline(line.slice(2))}</li>
      if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ') || line.startsWith('5. ')) {
        return <li key={i} className="text-sm text-surface-300 ml-4 list-decimal">{renderInline(line.slice(3))}</li>
      }
      if (line.startsWith('```')) return null
      if (line.startsWith('|')) return <div key={i} className="text-xs font-mono text-surface-400 overflow-x-auto">{line}</div>
      if (line.trim() === '') return <div key={i} className="h-2" />
      return <p key={i} className="text-sm text-surface-300 leading-relaxed">{renderInline(line)}</p>
    })
  }

  const renderInline = (text: string) => {
    // Bold
    const parts = text.split(/\*\*(.*?)\*\*/g)
    return parts.map((part, i) =>
      i % 2 === 1 ? <strong key={i} className="text-surface-100 font-bold">{part}</strong> : part
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-4">
      {/* Breadcrumb */}
      <Link href="/journal/learn" className="inline-flex items-center gap-1 text-xs text-surface-500 hover:text-purple-400 transition-colors">
        <ChevronLeft size={14} />
        Thư viện
      </Link>

      {/* Header */}
      <div className="glass rounded-xl p-6">
        {/* Lesson number badge */}
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-purple-500/10 text-purple-400 text-sm font-bold rounded-full border border-purple-500/20">
            Bài {article.lessonNumber}/300
          </span>
          <span className={`px-2 py-1 rounded text-[10px] font-bold border ${diffStyle.bg} ${diffStyle.text} ${diffStyle.border}`}>
            {diffStyle.label}
          </span>
        </div>
        
        {/* Category & Meta */}
        <div className="flex items-center gap-4 text-xs text-surface-400 mb-3">
          <span className="flex items-center gap-1">
            <BookOpen size={12} />
            {CATEGORY_LABELS[article.category]}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {article.readingTime} phút đọc
          </span>
        </div>
        
        <h1 className="text-xl font-bold text-surface-100">{article.nameVi}</h1>
        <p className="text-sm text-surface-400 mt-3 leading-relaxed">{article.excerpt}</p>
      </div>

      {/* Content */}
      <div className="glass rounded-xl p-6">
        <article className="prose prose-invert prose-sm max-w-none">
          {renderContent(article.content)}
        </article>
      </div>

      {/* Mark as Read */}
      <div className={`flex items-center justify-between glass rounded-xl p-4 border ${
        isRead ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-surface-700'
      }`}>
        <div className="flex items-center gap-3">
          {isRead ? (
            <CheckCircle size={20} className="text-emerald-400" />
          ) : (
            <BookOpen size={20} className="text-surface-400" />
          )}
          <div>
            {isRead ? (
              <span className="text-sm text-emerald-400 font-bold">Đã đọc</span>
            ) : (
              <span className="text-sm text-surface-300">Đánh dấu đã đọc để nhận XP</span>
            )}
            {xpAwarded && (
              <div className="text-xs text-emerald-400 font-bold mt-0.5 animate-pulse">
                +10 XP đã thêm!
              </div>
            )}
          </div>
        </div>
        {!isRead && mounted && (
          <button onClick={handleMarkRead}
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5">
            <CheckCircle size={14} />
            Đánh dấu đã đọc
          </button>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        {/* Previous */}
        {article.lessonNumber > 1 && (
          <Link 
            href={`/journal/learn/${ARTICLES[article.lessonNumber - 2]?.slug}`}
            className="flex items-center gap-1 text-xs text-surface-400 hover:text-purple-400 transition-colors"
          >
            <ChevronLeft size={14} />
            Bài trước
          </Link>
        )}
        {!article.lessonNumber || article.lessonNumber <= 1 && <div />}
        
        {/* Next */}
        {article.lessonNumber < 300 && (
          <Link 
            href={`/journal/learn/${ARTICLES[article.lessonNumber]?.slug}`}
            className="flex items-center gap-1 text-xs text-surface-400 hover:text-purple-400 transition-colors ml-auto"
          >
            Bài tiếp
            <ChevronLeft size={14} className="rotate-180" />
          </Link>
        )}
      </div>

      {/* Related */}
      <div>
        <h3 className="text-xs font-extrabold tracking-widest text-surface-500 mb-3 flex items-center gap-2">
          <TrendingUp size={12} />
          BÀI LIÊN QUAN
        </h3>
        <div className="space-y-2">
          {ARTICLES.filter(a => a.slug !== article.slug && a.category === article.category)
            .slice(0, 3)
            .map(a => (
              <Link key={a.slug} href={`/journal/learn/${a.slug}`}
                className="block glass rounded-lg p-3 hover:border-purple-500/30 transition-colors group">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-purple-400 font-bold">#{a.lessonNumber}</span>
                  <span className="text-sm font-medium group-hover:text-purple-300 transition-colors">{a.nameVi}</span>
                </div>
                <div className="text-xs text-surface-400 mt-0.5 line-clamp-1 ml-6">{a.excerpt}</div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
