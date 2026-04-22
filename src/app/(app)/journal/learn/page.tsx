'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ARTICLES, CATEGORIES, CATEGORY_LABELS, DIFFICULTY_COLORS, ArticleCategory, DifficultyLevel, getLearningProgress } from '@/lib/learning-articles'
import DailyLessonHeadline from '@/components/learning/DailyLessonHeadline'
import { GraduationCap, Search, Calendar, Brain, Target, BarChart3, Activity, Zap, PenLine } from 'lucide-react'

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
    <div className="max-w-4xl mx-auto space-y-10 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-100">
              Tactical Education
            </span>
          </div>
          <h1 className="text-5xl j-heading text-slate-900">
            Lesson <span className="text-emerald-500">Library</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-xl">
            Master the psychological and strategic protocols of professional mission execution.
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">+10 XP per session</div>
          <div className="text-2xl font-black text-slate-900">{progress.read} <span className="text-slate-300">/ {progress.total}</span></div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-emerald-500" size={20} />
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Mastery Progress</span>
          </div>
          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{progress.percentage}% Synced</span>
        </div>
        <div className="h-2.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
          <div 
            className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>
      </div>

      {/* Daily Lesson Headline */}
      <DailyLessonHeadline />

      {/* Filters & Search */}
      <div className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-sm space-y-6">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search tactical protocols, psychology, or risk management..."
            className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 border-none text-slate-900 placeholder-slate-300 text-xs font-bold focus:ring-2 focus:ring-emerald-400 transition-all"
          />
        </div>

        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Intel Categories</span>
              <div className="h-px flex-1 bg-slate-50 mx-4" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar px-1">
              <button onClick={() => setCat('all')}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${cat === 'all' ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-100 hover:border-emerald-200 hover:text-emerald-600'}`}>
                <GraduationCap size={14} /> ALL
              </button>
              {[
                { id: 'Psychology', label: 'Psychology', icon: Brain },
                { id: 'Risk', label: 'Risk', icon: Target },
                { id: 'Strategy', label: 'Strategy', icon: BarChart3 },
                { id: 'Market', label: 'Market', icon: Activity },
                { id: 'Habits', label: 'Discipline', icon: Zap },
                { id: 'Journaling', label: 'Journal', icon: PenLine },
              ].map(c => {
                const Icon = c.icon
                return (
                  <button key={c.id} onClick={() => setCat(c.id as any)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${cat === c.id ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-100 hover:border-emerald-200 hover:text-emerald-600'}`}>
                    <Icon size={14} /> {c.label}
                  </button>
                )
              })}
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4 border-t border-slate-50">
            <div className="space-y-3 flex-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Complexity Level</span>
              <div className="flex gap-2">
                {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map((d) => (
                  <button 
                    key={d} 
                    onClick={() => setDifficulty(d)}
                    className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                      difficulty === d 
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
                        : 'bg-white text-slate-400 border border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    {d === 'all' ? 'ANY' : d.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <div className="hidden lg:block shrink-0 text-right">
              <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Targeting</p>
              <p className="text-xs font-black text-slate-900 italic">Operational Mastery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Beginner', count: beginnerLessons.length, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Intermediate', count: intermediateLessons.length, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Advanced', count: advancedLessons.length, color: 'text-purple-500', bg: 'bg-purple-50' },
        ].map(stat => (
          <div key={stat.label} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-center justify-between md:flex-col md:justify-center md:text-center group hover:border-emerald-200 transition-all">
            <div className="order-2 md:order-1">
              <div className={`text-3xl font-black ${stat.color}`}>{stat.count}</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
            <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center order-1 md:order-2 md:mt-4 group-hover:scale-110 transition-transform`}>
              <Target size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Article cards */}
      <div className="space-y-6">
        {filtered.length === 0 && (
          <div className="bg-white border border-slate-100 rounded-[2.5rem] p-16 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-slate-200" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">No protocols found</h3>
            <p className="text-slate-400 text-xs">Adjust your filters to discover other educational modules.</p>
          </div>
        )}
        
        {/* Group by difficulty when showing all */}
        {difficulty === 'all' && cat === 'all' && search === '' ? (
          <>
            {/* Beginner Section */}
            {beginnerLessons.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 ml-2">
                  <div className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                  <h2 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">
                    Foundational Protocols (1-50)
                  </h2>
                </div>
                <div className="grid gap-3">
                  {beginnerLessons.slice(0, 6).map(a => <LessonCard key={a.slug} article={a} />)}
                </div>
                {beginnerLessons.length > 6 && (
                  <button className="w-full py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-all">
                    + VIEW {beginnerLessons.length - 6} ADDITIONAL MODULES
                  </button>
                )}
              </div>
            )}
            
            {/* Intermediate Section */}
            {intermediateLessons.length > 0 && (
              <div className="space-y-4 pt-10">
                <div className="flex items-center gap-3 ml-2">
                  <div className="w-1.5 h-6 bg-blue-500 rounded-full" />
                  <h2 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">
                    Operational Intelligence (51-125)
                  </h2>
                </div>
                <div className="grid gap-3">
                  {intermediateLessons.slice(0, 8).map(a => <LessonCard key={a.slug} article={a} />)}
                </div>
              </div>
            )}
            
            {/* Advanced Section */}
            {advancedLessons.length > 0 && (
              <div className="space-y-4 pt-10">
                <div className="flex items-center gap-3 ml-2">
                  <div className="w-1.5 h-6 bg-purple-500 rounded-full" />
                  <h2 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">
                    Strategic Mastery (126-300)
                  </h2>
                </div>
                <div className="grid gap-3">
                  {advancedLessons.slice(0, 10).map(a => <LessonCard key={a.slug} article={a} />)}
                </div>
              </div>
            )}
          </>
        ) : (
          /* Flat list when filtering */
          <div className="grid gap-3 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {filtered.map(a => <LessonCard key={a.slug} article={a} />)}
          </div>
        )}
      </div>
    </div>
  )
}

// Lesson Card Component
function LessonCard({ article }: { article: typeof ARTICLES[0] }) {
  const diffStyles = {
    Beginner: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    Intermediate: 'bg-blue-50 text-blue-600 border-blue-100',
    Advanced: 'bg-purple-50 text-purple-600 border-purple-100',
  }

  return (
    <Link href={`/journal/learn/${article.slug}`}
      className="block bg-white border border-slate-100 rounded-2xl p-5 hover:border-emerald-200 hover:shadow-md transition-all group">
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
              Module {article.lessonNumber}
            </span>
            <span className="w-1 h-1 bg-slate-200 rounded-full" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{CATEGORY_LABELS[article.category]}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors truncate">
            {article.nameVi}
          </h3>
          <p className="text-xs text-slate-500 mt-2 line-clamp-1 font-medium italic">{article.excerpt}</p>
        </div>
        <div className="text-right shrink-0 flex flex-col items-end gap-3">
          <span className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border whitespace-nowrap ${diffStyles[article.difficulty]}`}>
            {article.difficulty}
          </span>
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300">
            <Calendar size={12} /> {article.readingTime} MINS
          </div>
        </div>
      </div>
    </Link>
  )
}
