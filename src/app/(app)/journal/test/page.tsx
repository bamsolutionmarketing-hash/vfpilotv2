'use client'

import { useState, useEffect } from 'react'
import { QUESTIONS, calculatePersonality, PersonalityResult } from '@/lib/trader-test'

type Phase = 'intro' | 'test' | 'result'

const DIM_META: Record<string, { label: string; color: string; low: string; high: string }> = {
  discipline: { label: 'Kỷ luật', color: '#10b981', low: 'Thiếu kỷ luật', high: 'Kỷ luật thép' },
  intuition:  { label: 'Linh cảm', color: '#8b5cf6', low: 'Phân tích thuần', high: 'Linh cảm sắc bén' },
  risk:       { label: 'Rủi ro', color: '#f59e0b', low: 'Bảo thủ', high: 'Dám rủi ro' },
  patience:   { label: 'Kiên nhẫn', color: '#3b82f6', low: 'Thiếu kiên nhẫn', high: 'Kiên nhẫn vô tận' },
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
      <div className="max-w-2xl mx-auto text-center space-y-6 py-8">
        <div className="text-6xl">🧪</div>
        <h1 className="text-3xl font-extrabold tracking-tight">Bài kiểm tra Tính cách Trader</h1>
        <p className="text-surface-400 text-sm leading-relaxed max-w-md mx-auto">
          40 câu hỏi giúp bạn hiểu rõ phong cách trading của mình.
          Kết quả sẽ phân loại bạn vào 1 trong 16 archetype —
          từ <span className="text-emerald-400">Người Gác Đêm</span> đến <span className="text-amber-400">Con Cá</span>.
        </p>

        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto text-xs">
          {Object.values(DIM_META).map(d => (
            <div key={d.label} className="glass rounded-lg px-3 py-2 text-center">
              <span style={{ color: d.color }} className="font-bold">{d.label}</span>
            </div>
          ))}
        </div>

        <div className="text-surface-500 text-xs">
          ⏱ Khoảng 5 phút · 40 câu hỏi · 4 đáp án mỗi câu
        </div>

        <button onClick={startTest}
          className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-sm tracking-widest transition-colors">
          BẮT ĐẦU →
        </button>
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
      <div className="max-w-2xl mx-auto space-y-6 py-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span style={{ color: dim.color }} className="font-bold">{dim.label}</span>
            <span className="text-surface-400">{current + 1} / {QUESTIONS.length}</span>
          </div>
          <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%`, background: dim.color }} />
          </div>
        </div>

        {/* Question */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-6 leading-relaxed">{q.text}</h2>
          <div className="space-y-3">
            {q.options.map((opt, idx) => (
              <button key={idx}
                onClick={() => selectAnswer(idx)}
                className="w-full text-left px-4 py-3 rounded-xl border border-surface-700 hover:border-emerald-500 hover:bg-emerald-500/5 text-sm transition-all group">
                <span className="text-surface-500 group-hover:text-emerald-400 font-mono mr-2">{idx + 1}.</span>
                <span className="group-hover:text-white">{opt}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Back button */}
        {current > 0 && (
          <button onClick={goBack}
            className="text-xs text-surface-500 hover:text-white transition-colors">
            ← Quay lại
          </button>
        )}
      </div>
    )
  }

  // ── Result ─────────────────────────────────────────────────────────────────
  if (result) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 py-4">
        <div className="text-center space-y-2">
          <div className="text-5xl">{result.emoji}</div>
          <h1 className="text-2xl font-extrabold">{result.title}</h1>
          <p className="text-surface-400 text-xs font-mono">{result.archetype}</p>
        </div>

        <p className="text-sm text-surface-300 leading-relaxed text-center max-w-lg mx-auto">
          {result.description}
        </p>

        {/* Dimension bars */}
        <div className="glass rounded-xl p-4 space-y-3">
          <h3 className="text-xs font-extrabold tracking-widest text-surface-500 mb-2">CHIỀU HƯỚNG</h3>
          {(Object.entries(result.dims) as [string, number][]).map(([key, val]) => {
            const meta = DIM_META[key]
            return (
              <div key={key}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: meta.color }} className="font-bold">{meta.label}</span>
                  <span className="text-surface-400">{val}/10 — <span className={val >= 5 ? 'text-emerald-400' : 'text-amber-400'}>{val >= 5 ? meta.high : meta.low}</span></span>
                </div>
                <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${val * 10}%`, background: meta.color }} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass rounded-xl p-4">
            <h3 className="text-xs font-extrabold tracking-widest text-emerald-400 mb-3">✓ ĐIỂM MẠNH</h3>
            <ul className="space-y-2">
              {result.strengths.map((s, i) => (
                <li key={i} className="text-sm text-surface-200 flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">●</span>{s}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-xl p-4">
            <h3 className="text-xs font-extrabold tracking-widest text-red-400 mb-3">✗ ĐIỂM YẾU</h3>
            <ul className="space-y-2">
              {result.weaknesses.map((w, i) => (
                <li key={i} className="text-sm text-surface-200 flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">●</span>{w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Famous Trader */}
        <div className="glass rounded-xl p-4">
          <h3 className="text-xs font-extrabold tracking-widest text-cyan-400 mb-3">🏆 TRADER NỔI TIẾNG TƯƠNG ĐỒNG</h3>
          <p className="text-sm text-surface-200">{result.famousTrader}</p>
        </div>

        {/* Coaching Emphasis */}
        <div className="glass rounded-xl p-4">
          <h3 className="text-xs font-extrabold tracking-widest text-purple-400 mb-3">🎯 TRỌNG TÂM HUẤN LUYỆN</h3>
          <p className="text-sm text-surface-200">{result.coachingEmphasis}</p>
        </div>

        {/* Tips */}
        <div className="glass rounded-xl p-4">
          <h3 className="text-xs font-extrabold tracking-widest text-amber-400 mb-3">💡 LỜI KHUYÊN</h3>
          <ol className="space-y-2">
            {result.tips.map((t, i) => (
              <li key={i} className="text-sm text-surface-200 flex items-start gap-2">
                <span className="text-amber-400 font-bold">{i + 1}.</span>{t}
              </li>
            ))}
          </ol>
        </div>

        {/* XP Award */}
        {saved && (
          <div className="text-center text-xs text-emerald-400 font-bold">
            🎉 +150 XP · Badge: self_aware
          </div>
        )}

        <div className="flex gap-3 justify-center">
          {canRetake ? (
            <button onClick={retake}
              className="px-6 py-2.5 border border-surface-600 text-surface-400 hover:text-white text-xs font-bold rounded-lg transition-colors">
              LÀM LẠI
            </button>
          ) : (
            <div className="text-xs text-surface-500 text-center">
              Bạn có thể làm lại sau 90 ngày kể từ lần làm gần nhất.
            </div>
          )}
        </div>
      </div>
    )
  }

  return null
}
