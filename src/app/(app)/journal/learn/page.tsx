'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ARTICLES, CATEGORIES, CATEGORY_LABELS, DIFFICULTY_COLORS, ArticleCategory, DifficultyLevel, getLearningProgress } from '@/lib/learning-articles'
import DailyLessonHeadline from '@/components/learning/DailyLessonHeadline'
import { GraduationCap, TrendingUp } from 'lucide-react'

export default function LearnPage() {
  const [cat, setCat] = useState<ArticleCategory | 'all'>('all')
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'all'>('all')
  const [search, setSearch] = useState('')

  const progress = useMemo(() => getLearningProgress(), [])

  const filtered = useMemo(() => {
    let result = ARTICLES
    
    if (cat !== 'all') {
      result = result.filter(a => a.category === cat)
    }
    
    if (difficulty !== 'all') {
      result = result.filter(a => a.difficulty === difficulty)
    }
    
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(a => 
        a.nameVi.toLowerCase().includes(q) || 
        a.excerpt.toLowerCase().includes(q) ||
        a.lessonNumber.toString().includes(q)
      )
    }
    
    return result
  }, [cat, difficulty, search])

  // Group by difficulty for display
  const beginnerLessons = filtered.filter(a => a.difficulty === 'Beginner')
  const intermediateLessons = filtered.filter(a => a.difficulty === 'Intermediate')
  const advancedLessons = filtered.filter(a => a.difficulty === 'Advanced')

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <GraduationCap className="text-purple-400" />
            Thư viện Học tập
          </h1>
          <p className="text-xs text-surface-400 mt-1">300 bài microlearning — tâm lý, risk, charts & kỷ luật</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-emerald-400 font-bold">+10 XP/bài</div>
          <div className="text-[10px] text-surface-500 mt-0.5">{progress.read}/{progress.total} bài</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="glass rounded-lg p-3">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-surface-400">Tiến độ học tập</span>
          <span className="text-purple-400 font-bold">{progress.percentage}%</span>
        </div>
        <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>
      </div>

      {/* Daily Lesson Headline */}
      <DailyLessonHeadline />

      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Tìm bài học (tên, nội dung, hoặc số bài...)"
        className="w-full px-4 py-2.5 rounded-xl bg-surface-800 border border-surface-700 text-sm text-surface-200 placeholder-surface-500 outline-none focus:border-purple-500 transition-colors"
      />

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setCat('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${cat === 'all' ? 'bg-purple-500 text-white' : 'bg-surface-800 text-surface-400 hover:text-white'}`}>
          Tất cả
        </button>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${cat === c ? 'bg-purple-500 text-white' : 'bg-surface-800 text-surface-400 hover:text-white'}`}>
            {CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>

      {/* Difficulty tabs */}
      <div className="flex gap-2">
        {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map((d) => (
          <button 
            key={d} 
            onClick={() => setDifficulty(d)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              difficulty === d 
                ? d === 'Beginner' ? 'bg-emerald-500 text-white' :
                  d === 'Intermediate' ? 'bg-amber-500 text-white' :
                  d === 'Advanced' ? 'bg-rose-500 text-white' :
                  'bg-purple-500 text-white'
                : 'bg-surface-800 text-surface-400 hover:text-white'
            }`}
          >
            {d === 'all' ? 'Mọi cấp độ' : 
             d === 'Beginner' ? 'Cơ bản' : 
             d === 'Intermediate' ? 'Trung cấp' : 'Nâng cao'}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-emerald-400">{beginnerLessons.length}</div>
          <div className="text-[10px] text-surface-400">Cơ bản</div>
        </div>
        <div className="glass rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-amber-400">{intermediateLessons.length}</div>
          <div className="text-[10px] text-surface-400">Trung cấp</div>
        </div>
        <div className="glass rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-rose-400">{advancedLessons.length}</div>
          <div className="text-[10px] text-surface-400">Nâng cao</div>
        </div>
      </div>

      {/* Article cards */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center text-surface-500 text-sm py-8">Không tìm thấy bài học nào.</div>
        )}
        
        {/* Group by difficulty when showing all */}
        {difficulty === 'all' && cat === 'all' && search === '' ? (
          <>
            {/* Beginner Section */}
            {beginnerLessons.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                  <TrendingUp size={14} />
                  Cơ bản (Bài 1-50)
                </h2>
                {beginnerLessons.slice(0, 15).map(a => <LessonCard key={a.slug} article={a} />)}
                {beginnerLessons.length > 15 && (
                  <p className="text-xs text-surface-500 text-center py-2">
                    +{beginnerLessons.length - 15} bài khác
                  </p>
                )}
              </div>
            )}
            
            {/* Intermediate Section */}
            {intermediateLessons.length > 0 && (
              <div className="space-y-2 pt-4 border-t border-surface-800">
                <h2 className="text-sm font-bold text-amber-400 flex items-center gap-2">
                  <TrendingUp size={14} />
                  Trung cấp (Bài 51-125)
                </h2>
                {intermediateLessons.slice(0, 20).map(a => <LessonCard key={a.slug} article={a} />)}
              </div>
            )}
            
            {/* Advanced Section */}
            {advancedLessons.length > 0 && (
              <div className="space-y-2 pt-4 border-t border-surface-800">
                <h2 className="text-sm font-bold text-rose-400 flex items-center gap-2">
                  <TrendingUp size={14} />
                  Nâng cao (Bài 126-300)
                </h2>
                {advancedLessons.slice(0, 30).map(a => <LessonCard key={a.slug} article={a} />)}
              </div>
            )}
          </>
        ) : (
          /* Flat list when filtering */
          filtered.map(a => <LessonCard key={a.slug} article={a} />)
        )}
      </div>
    </div>
  )
}

// Lesson Card Component
function LessonCard({ article }: { article: typeof ARTICLES[0] }) {
  return (
    <Link href={`/journal/learn/${article.slug}`}
      className="block glass rounded-xl p-4 hover:border-purple-500/30 transition-colors group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] text-purple-400 font-bold">
              Bài {article.lessonNumber}
            </span>
            <span className="text-[10px] text-surface-500">{CATEGORY_LABELS[article.category]}</span>
          </div>
          <h3 className="text-sm font-bold group-hover:text-purple-300 transition-colors truncate">
            {article.nameVi}
          </h3>
          <p className="text-xs text-surface-400 mt-1 line-clamp-2">{article.excerpt}</p>
        </div>
        <div className="text-right shrink-0 space-y-1">
          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${DIFFICULTY_COLORS[article.difficulty]}`}>
            {article.difficulty === 'Beginner' ? 'Cơ bản' : 
             article.difficulty === 'Intermediate' ? 'Trung cấp' : 'Nâng cao'}
          </span>
          <div className="text-[10px] text-surface-500">{article.readingTime} phút</div>
        </div>
      </div>
    </Link>
  )
}
