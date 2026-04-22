'use client'

import { useState, useEffect } from 'react'
import { ChevronRight, ChevronLeft, FlaskConical, Activity, Brain } from 'lucide-react'
import { QUESTIONS, calculatePersonality, PersonalityResult } from '@/lib/trader-test'

type Phase = 'intro' | 'test' | 'result'

const DIM_META: Record<string, { label: string; color: string; low: string; high: string }> = {
  discipline: { label: 'DISCIPLINE', color: '#10b981', low: 'Reactive', high: 'Protocol-Driven' },
  intuition:  { label: 'INTUITION', color: '#3b82f6', low: 'Pure Analytical', high: 'High Sensitivity' },
  risk:       { label: 'RISK', color: '#f59e0b', low: 'Conservative', high: 'Aggressive' },
  patience:   { label: 'PATIENCE', color: '#8b5cf6', low: 'Impulsive', high: 'Strategic Waiting' },
}

export default function TraderTestPage() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [result, setResult] = useState<PersonalityResult | null>(null)
  const [saved, setSaved] = useState(false)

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
    setPhase('test')
    setCurrent(0)
    setAnswers([])
    setResult(null)
  }

  const selectAnswer = (value: number) => {
    const newAnswers = [...answers, value]
    setAnswers(newAnswers)

    if (current < QUESTIONS.length - 1) {
      setTimeout(() => setCurrent(current + 1), 300)
    } else {
      // Complete
      const r = calculatePersonality(newAnswers)
      setResult(r)
      setPhase('result')
      try { localStorage.setItem('vf_personality', JSON.stringify(r)) } catch {}
      try { localStorage.setItem('vf_personality_date', new Date().toISOString()) } catch {}
    }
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
      return diff > 90 * 24 * 60 * 60 * 1000 // 90 days
    } catch { return true }
  })()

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
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                  Mission Protocol 01
                </span>
              </div>
              <h1 className="text-6xl j-heading text-slate-900 leading-tight">
                Trader <span className="text-emerald-500">Evaluator</span>
              </h1>
              <p className="text-slate-500 text-lg font-medium max-w-xl mx-auto leading-relaxed">
                A 40-point behavioral diagnostic designed to profile your tactical archetype and identify psychological optimization vectors.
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
                <span>5 MINS DURATION</span>
                <span className="w-1.5 h-1.5 bg-slate-100 rounded-full" />
                <span>40 DATA POINTS</span>
                <span className="w-1.5 h-1.5 bg-slate-100 rounded-full" />
                <span>ARCHETYPE SYNC</span>
              </div>

              <button onClick={startTest}
                className="inline-flex items-center gap-3 px-12 py-5 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-2xl text-[11px] uppercase tracking-[0.3em] transition-all shadow-2xl shadow-slate-200">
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
    const q = QUESTIONS[current]
    const progress = ((current + 1) / QUESTIONS.length) * 100
    const dimIndex = Math.floor(current / 10)
    const dimKey = ['discipline', 'intuition', 'risk', 'patience'][dimIndex]
    const dim = DIM_META[dimKey]

    return (
      <div className="max-w-3xl mx-auto py-12 px-6 space-y-12">
        {/* Progress Header */}
        <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Active Dimension</span>
              <span style={{ color: dim.color }} className="text-xl font-black">{dim.label}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Session Progress</span>
              <div className="text-xl font-black text-slate-900">{current + 1} <span className="text-slate-200">/ {QUESTIONS.length}</span></div>
            </div>
          </div>
          <div className="h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
            <div className="h-full rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${progress}%`, background: dim.color }} />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-12 shadow-sm relative overflow-hidden">
          <h2 className="text-3xl j-heading text-slate-900 mb-10 leading-tight">
            {q.text}
          </h2>
          <div className="grid gap-4">
            {q.options.map((opt, idx) => (
              <button key={idx}
                onClick={() => selectAnswer(idx)}
                className="w-full text-left px-8 py-5 rounded-2xl border border-slate-50 bg-slate-50/50 hover:bg-slate-900 hover:text-white transition-all group relative overflow-hidden">
                <div className="flex items-center gap-4 relative z-10">
                  <span className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:bg-slate-800 group-hover:border-slate-700 group-hover:text-emerald-400 transition-all shadow-sm">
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
          <p className="text-emerald-600 text-xs font-black uppercase tracking-[0.3em]">{result.archetype}</p>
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
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-[2rem] p-10">
            <h3 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Activity size={14} /> Strategic Strengths
            </h3>
            <ul className="space-y-4">
              {result.strengths.map((s, i) => (
                <li key={i} className="text-sm text-slate-700 font-bold flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" /> {s}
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
        <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white shadow-2xl shadow-slate-200">
          <h3 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-2">
            <Brain size={16} /> Operational Recommendations
          </h3>
          <div className="grid gap-6">
            {result.tips.map((t, i) => (
              <div key={i} className="flex items-start gap-6 group">
                <span className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center text-[11px] font-black text-emerald-500 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  {i + 1}
                </span>
                <p className="text-base text-slate-300 font-medium leading-relaxed pt-1">{t}</p>
              </div>
            ))}
          </div>
        </div>

        {/* XP Award */}
        {saved && (
          <div className="bg-emerald-50 rounded-2xl p-6 text-center border border-emerald-100 animate-bounce">
             <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">🎉 Analysis Reward: +150 XP · Badge Synced: self_aware</span>
          </div>
        )}

        <div className="flex flex-col items-center gap-6 pt-10">
          {canRetake ? (
            <button onClick={retake}
              className="px-10 py-4 border border-slate-200 text-slate-400 hover:text-slate-900 hover:border-slate-900 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all">
              RE-EVALUATE NEURAL SCAN
            </button>
          ) : (
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
              Scan integrity locked for 90 days. Next sync available in {(90 - Math.floor((Date.now() - new Date(localStorage.getItem('vf_personality_date') || '').getTime()) / (24 * 60 * 60 * 1000)))} days.
            </p>
          )}
        </div>
      </div>
    )
  }

  return null
}
