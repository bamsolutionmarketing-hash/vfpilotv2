'use client'

import { useState, useEffect } from 'react'
import { 
  ChevronRight, ChevronLeft, FlaskConical, Activity, Brain, 
  Shield, Zap, Globe, ExternalLink, Cpu, BarChart, Server, Star 
} from 'lucide-react'
import { QUESTIONS, calculatePersonality, PersonalityResult, Question } from '@/lib/trader-test'
import { useMockUser } from '@/components/dev-mode'
import { XP_REWARDS } from '@/lib/gamification'
import { motion, AnimatePresence } from 'framer-motion'

type Phase = 'intro' | 'test' | 'analyzing' | 'result'

const DIM_META: Record<string, { label: string; color: string; low: string; high: string }> = {
  discipline: { label: 'DISCIPLINE', color: '#2563eb', low: 'Reactive', high: 'Protocol-Driven' },
  intuition:  { label: 'INTUITION', color: '#3b82f6', low: 'Pure Analytical', high: 'High Sensitivity' },
  risk:       { label: 'RISK', color: '#f59e0b', low: 'Conservative', high: 'Aggressive' },
  patience:   { label: 'PATIENCE', color: '#8b5cf6', low: 'Impulsive', high: 'Strategic Waiting' },
}

const RECOMMENDED_BROKERS = [
  { name: 'IC Markets', logo: 'IC', description: 'Raw Spread, Low Latency', rating: 4.9, tags: ['Reliable', 'MetaTrader'], link: '#' },
  { name: 'Exness', logo: 'EX', description: 'Instant Withdrawal, Zero Spread', rating: 4.8, tags: ['Fast', 'User-Friendly'], link: '#' },
  { name: 'Pepperstone', logo: 'PP', description: 'Institutional Grade execution', rating: 4.7, tags: ['Edge', 'Professional'], link: '#' },
]

function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array]
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]]
  }
  return newArr
}

export default function TraderTestPage() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [current, setCurrent] = useState(0)
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<number[]>([])
  const [result, setResult] = useState<PersonalityResult | null>(null)
  const [saved, setSaved] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [analysisStatus, setAnalysisStatus] = useState('Initializing AI Core...')
  const user = useMockUser()

  // Check if personality already saved
  useEffect(() => {
    try {
      const p = localStorage.getItem('vf_personality')
      if (p) {
        setResult(JSON.parse(p))
        setPhase('result')
        setSaved(true)
      }
    } catch {}
  }, [])

  const startTest = () => {
    setShuffledQuestions(shuffleArray(QUESTIONS))
    setPhase('test')
    setCurrent(0)
    setAnswers([])
    setResult(null)
  }

  const selectAnswer = (value: number) => {
    const newAnswers = [...answers, value]
    setAnswers(newAnswers)

    if (current < shuffledQuestions.length - 1) {
      setTimeout(() => setCurrent(current + 1), 300)
    } else {
      // Complete - Start Analyzing
      setPhase('analyzing')
      startAnalysis(newAnswers)
    }
  }

  const startAnalysis = (finalAnswers: number[]) => {
    const steps = [
      'Scanning behavioral patterns...',
      'Quantizing risk metrics...',
      'Analyzing neural bias vectors...',
      'Mapping cognitive archetype...',
      'Synchronizing with AI Coach...',
      'Finalizing Trader Profile...'
    ]
    
    let progress = 0
    const interval = setInterval(() => {
      progress += 1
      setAnalysisProgress(progress)
      
      const stepIdx = Math.floor((progress / 100) * steps.length)
      if (steps[stepIdx]) setAnalysisStatus(steps[stepIdx])
      
      if (progress >= 100) {
        clearInterval(interval)
        const r = calculatePersonality(shuffledQuestions, finalAnswers)
        setResult(r)
        setPhase('result')
        try { localStorage.setItem('vf_personality', JSON.stringify(r)) } catch {}
        try { localStorage.setItem('vf_personality_date', new Date().toISOString()) } catch {}
      }
    }, 200) // 200ms * 100 = 20s
  }

  const goBack = () => {
    if (current > 0) {
      setCurrent(current - 1)
      setAnswers(answers.slice(0, -1))
    }
  }

  const retake = () => {
    try { localStorage.removeItem('vf_personality') } catch {}
    try { localStorage.removeItem('vf_personality_date') } catch {}
    setSaved(false)
    startTest()
  }

  // Check 90-day cooldown
  const canRetake = (() => {
    try {
      const savedDate = localStorage.getItem('vf_personality_date')
      if (!savedDate) return true
      const diff = Date.now() - new Date(savedDate).getTime()
      return diff > 30 * 24 * 60 * 60 * 1000 // 30 days
    } catch { return true }
  })()

  const daysLeft = (() => {
    try {
      const savedDate = localStorage.getItem('vf_personality_date')
      if (!savedDate) return 0
      const diff = Date.now() - new Date(savedDate).getTime()
      const remaining = (30 * 24 * 60 * 60 * 1000) - diff
      return Math.max(0, Math.ceil(remaining / (24 * 60 * 60 * 1000)))
    } catch { return 0 }
  })()

  const handlePaidReset = () => {
    if (user.xp < XP_REWARDS.TEST_RESET_COST) {
      alert(`Bạn không đủ XP. Cần ${XP_REWARDS.TEST_RESET_COST} XP để reset ngay lập tức.`)
      return
    }
    
    if (confirm(`Bạn có chắc chắn muốn dùng ${XP_REWARDS.TEST_RESET_COST} XP để reset lại bài test ngay bây giờ?`)) {
      // In a real app, we would call an action to deduct XP from the database
      // For now, we clear the local state
      retake()
      alert('Đã reset thành công! Bạn có thể bắt đầu lại bài test.')
    }
  }

  // ── Intro ──────────────────────────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6">
        <div className="bg-white border border-slate-100 rounded-[3rem] p-16 text-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
            <FlaskConical size={200} />
          </div>
          
          <div className="relative z-10 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
                  Hardware Diagnostic 01
                </span>
              </div>
              <h1 className="text-6xl j-heading text-slate-900 leading-tight">
                Trader <span className="text-blue-600">Evaluator</span>
              </h1>
              <p className="text-slate-500 text-lg font-medium max-w-xl mx-auto leading-relaxed">
                A 60-point behavioral diagnostic designed to profile your tactical archetype and identify psychological optimization vectors.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {Object.values(DIM_META).map(d => (
                <div key={d.label} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                  <span style={{ color: d.color }} className="text-[10px] font-black uppercase tracking-widest">{d.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 space-y-8">
              <div className="flex items-center justify-center gap-8 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
                <span>10 MINS DURATION</span>
                <span className="w-1.5 h-1.5 bg-slate-100 rounded-full" />
                <span>60 DATA POINTS</span>
                <span className="w-1.5 h-1.5 bg-slate-100 rounded-full" />
                <span>ARCHETYPE SYNC</span>
              </div>

              <button onClick={startTest}
                className="inline-flex items-center gap-3 px-12 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl text-[11px] uppercase tracking-[0.3em] transition-all shadow-2xl shadow-blue-500/20">
                INITIATE SCAN <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Test ───────────────────────────────────────────────────────────────────
  if (phase === 'test') {
    const q = shuffledQuestions[current]
    if (!q) return null
    const progress = ((current + 1) / shuffledQuestions.length) * 100

    return (
      <div className="max-w-3xl mx-auto py-12 px-6 space-y-12">
        {/* Progress Header */}
        <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Neural Scan Active</span>
              <span className="text-xl font-black text-slate-900 tracking-tighter">PHASE {Math.floor(current / 15) + 1}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Data Integrity</span>
              <div className="text-xl font-black text-slate-900">{current + 1} <span className="text-slate-200">/ {shuffledQuestions.length}</span></div>
            </div>
          </div>
          <div className="h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
            <div className="h-full bg-blue-600 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-12 shadow-sm relative overflow-hidden">
          <h2 className="text-3xl j-heading text-slate-900 mb-10 leading-tight">
            {q.text}
          </h2>
          <div className="grid gap-4">
            {q.options.map((opt: string, idx: number) => (
              <button key={idx}
                onClick={() => selectAnswer(idx)}
                className="w-full text-left px-8 py-5 rounded-2xl border border-slate-50 bg-slate-50/50 hover:bg-slate-900 hover:text-white transition-all group relative overflow-hidden">
                <div className="flex items-center gap-4 relative z-10">
                  <span className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white transition-all shadow-sm">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-bold tracking-tight">{opt}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center px-4">
          {current > 0 ? (
            <button onClick={goBack}
              className="inline-flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-all">
              <ChevronLeft size={16} /> Previous Sequence
            </button>
          ) : <div />}
        </div>
      </div>
    )
  }

  // ── Analyzing ─────────────────────────────────────────────────────────────
  if (phase === 'analyzing') {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 space-y-12">
        <div className="bg-slate-900 rounded-[3rem] p-16 text-center shadow-2xl relative overflow-hidden min-h-[600px] flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />
          
          <div className="relative z-10 space-y-12 w-full">
            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-blue-500/20 border-t-blue-600 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Cpu size={32} className="text-blue-600 animate-pulse" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl j-heading text-white">{analysisStatus}</h2>
                <p className="text-slate-400 text-xs font-black uppercase tracking-[0.3em]">AI Protocol Synchronization in Progress</p>
              </div>
            </div>

            <div className="max-w-md mx-auto space-y-4">
              <div className="flex justify-between text-[10px] font-black text-blue-500 uppercase tracking-widest">
                <span>Hardware Analysis</span>
                <span>{analysisProgress}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${analysisProgress}%` }}
                />
              </div>
            </div>

            {/* Broker Recommendations Preview while waiting */}
            <div className="pt-12 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-8 italic">Verified Infrastructure Nodes (Recommended Brokers)</h4>
              <div className="grid md:grid-cols-3 gap-6">
                {RECOMMENDED_BROKERS.map((broker) => (
                  <div key={broker.name} className="bg-white/5 border border-white/10 p-6 rounded-2xl text-left space-y-3 hover:bg-white/10 transition-all group cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 font-black text-xs border border-blue-500/20">{broker.logo}</div>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star size={10} fill="currentColor" />
                        <span className="text-[10px] font-black">{broker.rating}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-black text-white group-hover:text-blue-400 transition-colors flex items-center gap-2">
                        {broker.name}
                        <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-all" />
                      </div>
                      <div className="text-[9px] text-slate-500 font-medium">{broker.description}</div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      {broker.tags.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 text-[8px] font-bold text-slate-400 uppercase tracking-widest">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Result ─────────────────────────────────────────────────────────────────
  if (result) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-6 space-y-12 animate-in fade-in zoom-in-95 duration-1000">
        <div className="text-center space-y-4">
          <div className="text-7xl mb-4">{result.emoji}</div>
          <div className="flex items-center justify-center gap-3">
            <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em]">
              Archetype Synced
            </span>
          </div>
          <h1 className="text-5xl j-heading text-slate-900">{result.title}</h1>
          <p className="text-blue-600 text-xs font-black uppercase tracking-[0.3em]">{result.archetype}</p>
        </div>

        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm text-center">
          <p className="text-slate-600 text-lg font-medium leading-relaxed max-w-2xl mx-auto italic">
            "{result.description}"
          </p>
        </div>

        {/* Dimension bars */}
        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-10 text-center">Neural Dimensions</h3>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {(Object.entries(result.dims) as [string, number][]).map(([key, val]) => {
              const meta = DIM_META[key]
              if (!meta) return null
              return (
                <div key={key} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">{meta.label}</span>
                      <span style={{ color: meta.color }} className="text-sm font-black">{val >= 5 ? meta.high : meta.low}</span>
                    </div>
                    <span className="text-xl font-black text-slate-900">{val}<span className="text-slate-200">/10</span></span>
                  </div>
                  <div className="h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                    <div className="h-full rounded-full transition-all duration-1000 shadow-sm"
                      style={{ width: `${val * 10}%`, background: meta.color }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50/50 border border-blue-100 rounded-[2rem] p-10">
            <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Activity size={14} /> Strategic Benchmarks
            </h3>
            <ul className="space-y-4">
              {result.strengths.map((s, i) => (
                <li key={i} className="text-sm text-slate-700 font-bold flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50/50 border border-slate-100 rounded-[2rem] p-10">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Activity size={14} /> Cognitive Biases
            </h3>
            <ul className="space-y-4">
              {result.weaknesses.map((w, i) => (
                <li key={i} className="text-sm text-slate-500 font-medium italic flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0" /> {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Famous Trader */}
          <div className="bg-white border border-slate-100 rounded-[2rem] p-10 shadow-sm">
            <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-4">Historical Resonance</h3>
            <p className="text-slate-900 font-bold text-lg">{result.famousTrader}</p>
          </div>

          {/* Coaching Emphasis */}
          <div className="bg-white border border-slate-100 rounded-[2rem] p-10 shadow-sm">
            <h3 className="text-[10px] font-black text-purple-500 uppercase tracking-[0.2em] mb-4">Tactical Focus</h3>
            <p className="text-slate-900 font-bold text-lg">{result.coachingEmphasis}</p>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white shadow-2xl shadow-blue-500/10">
          <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-2">
            <Brain size={16} /> Operational Recommendations
          </h3>
          <div className="grid gap-6">
            {result.tips.map((t, i) => (
              <div key={i} className="flex items-start gap-6 group">
                <span className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center text-[11px] font-black text-blue-500 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {i + 1}
                </span>
                <p className="text-base text-slate-300 font-medium leading-relaxed pt-1">{t}</p>
              </div>
            ))}
          </div>
        </div>

        {/* XP Award */}
        {saved && (
          <div className="bg-blue-50 rounded-2xl p-6 text-center border border-blue-100 animate-bounce">
             <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">🎉 Diagnostic Reward: +150 XP · Badge Synced: self_aware</span>
          </div>
        )}

        <div className="flex flex-col items-center gap-8 pt-10">
          {canRetake ? (
            <button onClick={retake}
              className="px-10 py-5 bg-white border border-slate-200 text-slate-900 hover:border-slate-900 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all shadow-sm">
              RE-EVALUATE NEURAL SCAN (FREE)
            </button>
          ) : (
            <div className="flex flex-col items-center gap-6">
              <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] text-center space-y-6 max-w-lg shadow-sm">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Scan Integrity Locked</h4>
                  <p className="text-sm font-bold text-slate-600">Bài test đã được lưu. Bạn có thể làm lại miễn phí sau {daysLeft} ngày nữa.</p>
                </div>
                
                <div className="h-px bg-slate-200 w-20 mx-auto" />

                <div className="space-y-4">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Recalibration Protocol</p>
                  <button 
                    onClick={handlePaidReset}
                    disabled={user.xp < XP_REWARDS.TEST_RESET_COST}
                    className={`
                      w-full px-8 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all
                      ${user.xp >= XP_REWARDS.TEST_RESET_COST 
                        ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 hover:scale-[1.02] active:scale-95' 
                        : 'bg-slate-100 text-slate-300 cursor-not-allowed'}
                    `}
                  >
                    RESET NOW ({XP_REWARDS.TEST_RESET_COST} XP)
                  </button>
                  {user.xp < XP_REWARDS.TEST_RESET_COST && (
                    <p className="text-[9px] text-red-400 font-bold uppercase tracking-widest">
                      Insufficient XP ({user.xp} / {XP_REWARDS.TEST_RESET_COST})
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return null
}
