'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ARTICLES, CATEGORIES, CATEGORY_LABELS, DIFFICULTY_COLORS, ArticleCategory } from '@/lib/learning-articles'

export default function LearnPage() {
  const [cat, setCat] = useState<ArticleCategory | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = ARTICLES.filter(a => {
    if (cat !== 'all' && a.category !== cat) return false
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.excerpt.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Thư viện</h1>
          <p className="text-xs text-surface-400 mt-1">Bài học về tâm lý, risk, charts, cấu trúc & kỷ luật</p>
        </div>
        <div className="text-xs text-emerald-400 font-bold">+10 XP/bài</div>
      </div>

      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Tìm bài học..."
        className="w-full px-4 py-2.5 rounded-xl bg-surface-800 border border-surface-700 text-sm text-surface-200 placeholder-surface-500 outline-none focus:border-emerald-500 transition-colors"
      />

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setCat('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${cat === 'all' ? 'bg-emerald-500 text-white' : 'bg-surface-800 text-surface-400 hover:text-white'}`}>
          Tất cả
        </button>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${cat === c ? 'bg-emerald-500 text-white' : 'bg-surface-800 text-surface-400 hover:text-white'}`}>
            {CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>

      {/* Article cards */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center text-surface-500 text-sm py-8">Không tìm thấy bài học nào.</div>
        )}
        {filtered.map(a => (
          <Link key={a.slug} href={`/journal/learn/${a.slug}`}
            className="block glass rounded-xl p-4 hover:border-emerald-500/30 transition-colors group">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <h3 className="text-sm font-bold group-hover:text-emerald-400 transition-colors">{a.title}</h3>
                <p className="text-xs text-surface-400 mt-1 line-clamp-2">{a.excerpt}</p>
              </div>
              <div className="text-right shrink-0 space-y-1">
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${DIFFICULTY_COLORS[a.difficulty]}`}>
                  {a.difficulty}
                </span>
                <div className="text-[10px] text-surface-500">{a.readingTime} phút</div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] text-surface-500">{CATEGORY_LABELS[a.category]}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
