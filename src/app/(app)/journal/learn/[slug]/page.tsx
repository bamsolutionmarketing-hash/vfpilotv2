'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ARTICLES, CATEGORY_LABELS, markLessonAsRead, isLessonRead } from '@/lib/learning-articles'
import { CheckCircle, ChevronLeft, BookOpen, Clock, TrendingUp, Sparkles, Target, ChevronRight, Lock } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

export default function ArticleDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const article = ARTICLES.find(a => a.slug === slug)
  const [isRead, setIsRead] = useState(false)
  const [xpAwarded, setXpAwarded] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [timer, setTimer] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)
  
  const { ref: footerRef, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  })

  useEffect(() => {
    setMounted(true)
    if (article) {
      const readStatus = isLessonRead(article.slug)
      setIsRead(readStatus)
      
      if (!readStatus) {
        // Set timer based on reading time (10s per minute of reading time)
        setTimer(article.readingTime * 10)
      }
    }
  }, [article])

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [timer])

  useEffect(() => {
    if (inView && !isRead) {
      setHasScrolled(true)
    }
  }, [inView, isRead])

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto text-center py-24">
        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <BookOpen size={40} className="text-slate-200" />
        </div>
        <h1 className="text-2xl j-heading text-slate-900 mb-2">Protocol Not Found</h1>
        <p className="text-slate-400 text-sm mb-8">The requested intelligence module is unavailable.</p>
        <Link href="/journal/learn" className="j-btn-outline inline-flex items-center gap-2">
          <ChevronLeft size={16} /> Return to Library
        </Link>
      </div>
    )
  }

  const handleMarkRead = () => {
    const xpGranted = markLessonAsRead(article.slug)
    setIsRead(true)
    setXpAwarded(xpGranted)
  }

  const diffStyles = {
    Beginner: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    Intermediate: 'bg-blue-50 text-blue-600 border-blue-100',
    Advanced: 'bg-purple-50 text-purple-600 border-purple-100',
  }

  // Content rendering logic updated for high contrast
  const renderContent = (md: string) => {
    return md.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h2 key={i} className="text-2xl j-heading text-slate-900 mt-12 mb-6">{line.slice(3)}</h2>
      if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-black text-slate-800 mt-8 mb-4 uppercase tracking-tight">{line.slice(4)}</h3>
      if (line.startsWith('- ')) return (
        <li key={i} className="flex items-start gap-3 text-sm text-slate-600 mb-3 ml-4 leading-relaxed font-medium">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-2 shrink-0" />
          {renderInline(line.slice(2))}
        </li>
      )
      if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ') || line.startsWith('5. ')) {
        return (
          <li key={i} className="flex items-start gap-3 text-sm text-slate-600 mb-3 ml-4 leading-relaxed font-medium">
            <span className="font-black text-emerald-700">{line.split('.')[0]}.</span>
            {renderInline(line.slice(3))}
          </li>
        )
      }
      if (line.startsWith('```')) return null
      if (line.startsWith('|')) return <div key={i} className="p-4 bg-slate-50 rounded-xl font-mono text-[11px] text-slate-500 border border-slate-100 overflow-x-auto mb-4">{line}</div>
      if (line.trim() === '') return <div key={i} className="h-4" />
      return <p key={i} className="text-sm text-slate-600 leading-relaxed font-medium mb-4">{renderInline(line)}</p>
    })
  }

  const renderInline = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g)
    return parts.map((part, i) =>
      i % 2 === 1 ? <strong key={i} className="text-slate-900 font-black">{part}</strong> : part
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-10 py-10 px-6">
      {/* Navigation & Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link href="/journal/learn" className="inline-flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-all">
          <ChevronLeft size={16} />
          Protocol Library
        </Link>
        <div className="flex items-center gap-4">
          {article.lessonNumber > 1 && (
            <Link 
              href={`/journal/learn/${ARTICLES[article.lessonNumber - 2]?.slug}`}
              className="text-[9px] font-black text-slate-300 hover:text-slate-900 uppercase tracking-widest transition-all"
            >
              PREV
            </Link>
          )}
          {article.lessonNumber < ARTICLES.length && (
            <Link 
              href={`/journal/learn/${ARTICLES[article.lessonNumber]?.slug}`}
              className="text-[9px] font-black text-slate-300 hover:text-slate-900 uppercase tracking-widest transition-all"
            >
              NEXT
            </Link>
          )}
        </div>
      </div>

      {/* Header Module */}
      <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
          <BookOpen size={150} />
        </div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest rounded-full">
              Module {article.lessonNumber} / {ARTICLES.length}
            </span>
            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border whitespace-nowrap ${diffStyles[article.difficulty]}`}>
              {article.difficulty}
            </span>
            {isRead && (
              <span className="px-3 py-1 bg-emerald-50 text-[#064e3b] text-[9px] font-black uppercase tracking-widest rounded-full border border-emerald-100 flex items-center gap-1">
                <CheckCircle size={10} /> Analyzed
              </span>
            )}
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">
              <span className="flex items-center gap-1.5">
                <Target size={12} className="text-emerald-800" />
                {CATEGORY_LABELS[article.category]}
              </span>
              <span className="w-1 h-1 bg-slate-100 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock size={12} />
                {article.readingTime} MINS Read
              </span>
            </div>
            
            <h1 className="text-4xl j-heading text-slate-900 leading-tight">{article.nameVi}</h1>
            <p className="text-slate-500 text-lg font-medium leading-relaxed italic">{article.excerpt}</p>
          </div>
        </div>
      </div>

      {/* Primary Intelligence Content */}
      <div className="bg-white border border-slate-100 rounded-[2.5rem] p-12 shadow-sm">
        <article className="max-w-none">
          {renderContent(article.content)}
        </article>

        {/* Tactical Completion CTA */}
        <div className="mt-16 pt-10 border-t border-slate-50 flex flex-col items-center text-center">
          <div className={`w-16 h-16 rounded-full mb-6 flex items-center justify-center transition-all ${
            isRead ? 'bg-emerald-50 text-[#064e3b]' : 'bg-slate-50 text-slate-200'
          }`}>
            {isRead ? <CheckCircle size={32} /> : <Sparkles size={32} />}
          </div>
          
          <h4 className="text-xl j-heading text-slate-900 mb-2">
            {isRead ? 'Protocol Synchronized' : 'Analyze Intelligence'}
          </h4>
          <p className="text-slate-400 text-sm mb-8 max-w-xs mx-auto italic font-medium">
            {isRead 
              ? 'You have successfully integrated this intelligence module into your operational protocol.' 
              : 'Confirm completion of this session to award tactical experience points.'}
          </p>

          {!isRead && mounted ? (
            <div className="space-y-4">
              <button 
                onClick={handleMarkRead}
                disabled={timer > 0 || !hasScrolled}
                className={`
                  px-10 py-4 flex items-center gap-3 group rounded-2xl font-black transition-all
                  ${(timer > 0 || !hasScrolled) 
                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                    : 'bg-[#064e3b] text-white shadow-xl shadow-emerald-900/20 active:scale-95'}
                `}
              >
                {timer > 0 ? (
                  <>
                    <Clock size={18} className="animate-pulse" />
                    <span>Analyzing... ({timer}s)</span>
                  </>
                ) : !hasScrolled ? (
                  <>
                    <Lock size={18} />
                    <span>Scroll to bottom to complete</span>
                  </>
                ) : (
                  <>
                    <span>Engage Completion</span>
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
              
              <div className="flex gap-4 items-center justify-center">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${timer === 0 ? 'bg-emerald-700 shadow-[0_0_8px_rgba(6,78,59,0.5)]' : 'bg-slate-200'}`} />
                  <span className={timer === 0 ? 'text-[#064e3b] text-[9px] font-black uppercase tracking-widest' : 'text-slate-400 text-[9px] font-black uppercase tracking-widest'}>Time Lock</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${hasScrolled ? 'bg-emerald-700 shadow-[0_0_8px_rgba(6,78,59,0.5)]' : 'bg-slate-200'}`} />
                  <span className={hasScrolled ? 'text-[#064e3b] text-[9px] font-black uppercase tracking-widest' : 'text-slate-400 text-[9px] font-black uppercase tracking-widest'}>Scroll Lock</span>
                </div>
              </div>
            </div>
          ) : isRead && (
            <div className="px-6 py-2 bg-emerald-50 text-emerald-800 text-[10px] font-black uppercase tracking-widest rounded-xl border border-emerald-100">
              +10 XP Operational Bonus Credited
            </div>
          )}
        </div>
        
        {/* Intersection marker for scroll detection */}
        <div ref={footerRef} className="h-1" />
      </div>

      {/* Related Operations */}
      <div className="space-y-6 pt-10">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-3 ml-2">
          <TrendingUp size={14} className="text-emerald-700" />
          Related Intelligence
        </h3>
        <div className="grid gap-3">
          {ARTICLES.filter(a => a.slug !== article.slug && a.category === article.category)
            .slice(0, 3)
            .map(a => (
              <Link key={a.slug} href={`/journal/learn/${a.slug}`}
                className="bg-white border border-slate-100 rounded-2xl p-6 hover:border-emerald-200 hover:shadow-md transition-all group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">#{a.lessonNumber}</span>
                    <span className="text-sm font-bold text-slate-700 group-hover:text-emerald-800 transition-colors">{a.nameVi}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-200 group-hover:text-emerald-700 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
