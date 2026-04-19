'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ARTICLES, CATEGORY_LABELS, DIFFICULTY_COLORS } from '@/lib/learning-articles'

const READ_KEY = 'vf_read_articles'

function getReadSlugs(): string[] {
  try { return JSON.parse(localStorage.getItem(READ_KEY) || '[]') } catch { return [] }
}

function markRead(slug: string) {
  const read = getReadSlugs()
  if (!read.includes(slug)) {
    read.push(slug)
    localStorage.setItem(READ_KEY, JSON.stringify(read))
  }
}

export default function ArticleDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const article = ARTICLES.find(a => a.slug === slug)
  const [isRead, setIsRead] = useState(false)
  const [xpAwarded, setXpAwarded] = useState(false)

  useEffect(() => {
    if (article) {
      const read = getReadSlugs()
      setIsRead(read.includes(article.slug))
    }
  }, [article])

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="text-4xl mb-4">📄</div>
        <h1 className="text-xl font-bold mb-2">Không tìm thấy bài học</h1>
        <Link href="/journal/learn" className="text-sm text-emerald-400 hover:text-emerald-300">
          ← Quay lại thư viện
        </Link>
      </div>
    )
  }

  const handleMarkRead = () => {
    markRead(article.slug)
    setIsRead(true)
    setXpAwarded(true)
  }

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
      <Link href="/journal/learn" className="text-xs text-surface-500 hover:text-emerald-400 transition-colors">
        ← Thư viện
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-surface-500">{CATEGORY_LABELS[article.category]}</span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${DIFFICULTY_COLORS[article.difficulty]}`}>
            {article.difficulty}
          </span>
          <span className="text-[10px] text-surface-500">{article.readingTime} phút</span>
        </div>
        <h1 className="text-xl font-bold">{article.title}</h1>
        <p className="text-sm text-surface-400 mt-2">{article.excerpt}</p>
      </div>

      {/* Content */}
      <div className="glass rounded-xl p-6">
        {renderContent(article.content)}
      </div>

      {/* Mark as Read */}
      <div className="flex items-center justify-between glass rounded-xl p-4">
        <div>
          {isRead ? (
            <span className="text-sm text-emerald-400 font-bold">✓ Đã đọc</span>
          ) : (
            <span className="text-sm text-surface-400">Đánh dấu đã đọc để nhận XP</span>
          )}
          {xpAwarded && <span className="text-xs text-emerald-400 ml-2">+10 XP</span>}
        </div>
        {!isRead && (
          <button onClick={handleMarkRead}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors">
            Đã đọc ✓
          </button>
        )}
      </div>

      {/* Related */}
      <div>
        <h3 className="text-xs font-extrabold tracking-widest text-surface-500 mb-3">BÀI LIÊN QUAN</h3>
        <div className="space-y-2">
          {ARTICLES.filter(a => a.slug !== article.slug && a.category === article.category)
            .slice(0, 3)
            .map(a => (
              <Link key={a.slug} href={`/journal/learn/${a.slug}`}
                className="block glass rounded-lg p-3 hover:border-emerald-500/30 transition-colors">
                <div className="text-sm font-medium">{a.title}</div>
                <div className="text-xs text-surface-400 mt-0.5">{a.excerpt}</div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
