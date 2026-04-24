'use client'

import { useState, useMemo, useCallback } from 'react'
import { Plus, X } from 'lucide-react'

// ── Types ──────────────────────────────────────────────────────────────────────
interface Habit { id: string; name: string; daysOfWeek: number[]; icon: string }
type CS = 'green' | 'red' | 'skip'
type Comps = Record<string, CS>
type Tab = 'today' | 'monthly' | 'weekly' | 'challenges'

// ── Helpers ────────────────────────────────────────────────────────────────────
const pad2 = (n: number) => String(n).padStart(2, '0')
const ck = (y: number, m: number, d: number, h: string) => `${y}-${pad2(m + 1)}-${pad2(d)}|${h}`
const dim = (m: number, y: number) => new Date(y, m + 1, 0).getDate()
const nowInfo = () => { const t = new Date(); return { y: t.getFullYear(), m: t.getMonth(), d: t.getDate(), dow: t.getDay() } }
const VN_DAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

function calcStreak(cs: Comps, h: Habit, y: number, m: number, d: number) {
  let s = 0; const dt = new Date(y, m, d)
  for (let i = 0; i < 366; i++) {
    if (h.daysOfWeek.includes(dt.getDay())) {
      if (cs[ck(dt.getFullYear(), dt.getMonth(), dt.getDate(), h.id)] === 'green') s++; else break
    }
    dt.setDate(dt.getDate() - 1)
  }
  return s
}

function monthStats(cs: Comps, habits: Habit[], y: number, m: number) {
  const days = dim(m, y); let green = 0, red = 0, skip = 0, total = 0
  for (let d = 1; d <= days; d++) {
    const dow = new Date(y, m, d).getDay()
    habits.forEach(h => {
      if (!h.daysOfWeek.includes(dow)) return
      total++
      const st = cs[ck(y, m, d, h.id)]
      if (st === 'green') green++; else if (st === 'red') red++; else if (st === 'skip') skip++
    })
  }
  return { green, red, skip, total, remaining: total - green - red - skip }
}

// ── Data ───────────────────────────────────────────────────────────────────────
let _UID = 200

const INIT_HABITS: Habit[] = [
  { id: 'h01', name: 'Xem thị trường trước khi trade', daysOfWeek: [1,2,3,4,5], icon: '📊' },
  { id: 'h02', name: 'Viết pre-trade journal', daysOfWeek: [1,2,3,4,5], icon: '✍️' },
  { id: 'h03', name: 'Kiểm tra risk management', daysOfWeek: [0,1,2,3,4,5,6], icon: '🛡️' },
  { id: 'h04', name: 'Chỉ trade theo kế hoạch', daysOfWeek: [1,2,3,4,5], icon: '📋' },
  { id: 'h05', name: 'Đặt SL trước khi vào lệnh', daysOfWeek: [1,2,3,4,5], icon: '🎯' },
  { id: 'h06', name: 'Viết post-trade journal', daysOfWeek: [1,2,3,4,5], icon: '📝' },
  { id: 'h07', name: 'Không trade lại khi vừa thua', daysOfWeek: [1,2,3,4,5], icon: '⏸️' },
  { id: 'h08', name: 'Review cảm xúc sau session', daysOfWeek: [0,1,2,3,4,5,6], icon: '🧘' },
  { id: 'h09', name: 'Weekly review journal', daysOfWeek: [0], icon: '📅' },
]

const CHALLENGES = [
  { id: 'c01', cat: 'Journal', name: '5 ngày liên tiếp', desc: 'Viết nhật ký 5 ngày liên tiếp', days: 5, xp: 250, icon: '📓' },
  { id: 'c02', cat: 'Journal', name: 'Pre-trade master', desc: 'Viết 10 pre-trade journal', days: 10, xp: 400, icon: '✍️' },
  { id: 'c03', cat: 'Journal', name: 'Daily reviewer', desc: 'Viết 5 daily review', days: 5, xp: 200, icon: '📋' },
  { id: 'c04', cat: 'Discipline', name: 'Kỷ luật 5 ngày', desc: 'Plan adherence 100% trong 5 ngày', days: 5, xp: 300, icon: '📏' },
  { id: 'c05', cat: 'Discipline', name: 'No overtrading', desc: 'Tối đa 3 lệnh/ngày trong 5 ngày', days: 5, xp: 300, icon: '🛡️' },
  { id: 'c06', cat: 'Discipline', name: 'SL always', desc: 'Luôn đặt SL trong 10 lệnh', days: 10, xp: 500, icon: '🎯' },
  { id: 'c07', cat: 'Emotion', name: 'Zen 5 ngày', desc: 'Emotion score >= 70 trong 5 ngày', days: 5, xp: 350, icon: '🧘' },
  { id: 'c08', cat: 'Emotion', name: 'No FOMO', desc: 'Không trade FOMO trong 5 ngày', days: 5, xp: 350, icon: '😤' },
  { id: 'c09', cat: 'Emotion', name: 'Calm after loss', desc: 'Không trade lại sau 3 lệnh thua liên tiếp', days: 5, xp: 400, icon: '🌊' },
  { id: 'c10', cat: 'Habits', name: 'Habit 5 ngày', desc: 'Hoàn thành >= 80% habits trong 5 ngày', days: 5, xp: 300, icon: '📅' },
  { id: 'c11', cat: 'Habits', name: 'Habit 21 ngày', desc: 'Hoàn thành >= 80% habits trong 21 ngày', days: 21, xp: 1200, icon: '💎' },
  { id: 'c12', cat: 'Learning', name: 'Test hoàn thành', desc: 'Hoàn thành Trader Test 40Q', days: 1, xp: 500, icon: '🧪' },
  { id: 'c13', cat: 'Learning', name: 'AI Coach', desc: 'Chat với AI Coach 5 lần', days: 5, xp: 150, icon: '🤖' },
]

// ── Radial Chart (arc rings × day segments, matches habit-planner.jsx) ─────────
function RadialChart({ habits, comps, month, year, onToggle }: {
  habits: Habit[]; comps: Comps; month: number; year: number
  onToggle: (d: number, hId: string) => void
}) {
  const SZ = 480, cx = SZ / 2, cy = SZ / 2 + 10
  const SD = -225, SW = 270, IR = 62, OR = 210, RG = 2
  const RW = habits.length > 0 ? (OR - IR) / habits.length - RG : 20
  const rad = (d: number) => d * Math.PI / 180
  const DIM = dim(month, year)
  const t = nowInfo()

  const segs = useMemo(() => {
    const toR = (d: number) => d * Math.PI / 180
    const arc = (r: number, sA: number, eA: number) => {
      const r1 = r - RW / 2, r2 = r + RW / 2
      const [s, e] = [toR(sA), toR(eA)]
      const x1 = cx + r1 * Math.cos(s), y1 = cy + r1 * Math.sin(s)
      const x2 = cx + r2 * Math.cos(s), y2 = cy + r2 * Math.sin(s)
      const x3 = cx + r2 * Math.cos(e), y3 = cy + r2 * Math.sin(e)
      const x4 = cx + r1 * Math.cos(e), y4 = cy + r1 * Math.sin(e)
      const lg = eA - sA > 180 ? 1 : 0
      return `M${x1} ${y1} A${r1} ${r1} 0 ${lg} 1 ${x4} ${y4} L${x3} ${y3} A${r2} ${r2} 0 ${lg} 0 ${x2} ${y2} Z`
    }
    const out: { di: number; hi: number; dn: number; r: number; st?: CS; app: boolean; path: string; hId: string; hName: string }[] = []
    for (let di = 0; di < DIM; di++) {
      const dn = di + 1, dow = new Date(year, month, dn).getDay()
      const ss = SD + (di / DIM) * SW, se = SD + ((di + 1) / DIM) * SW
      habits.forEach((h, hi) => {
        out.push({
          di, hi, dn, r: IR + hi * (RW + RG) + RW / 2,
          st: comps[ck(year, month, dn, h.id)],
          app: h.daysOfWeek.includes(dow),
          path: arc(IR + hi * (RW + RG) + RW / 2, ss + 0.4, se - 0.4),
          hId: h.id, hName: h.name,
        })
      })
    }
    return out
  }, [habits, comps, DIM, month, year, RW, cx, cy])

  const F: Record<string, string> = { green: '#2563eb', red: '#ef4444', skip: '#94a3b8' }

  return (
    <svg viewBox={`0 0 ${SZ} ${SZ}`} style={{ width: '100%', maxWidth: 440 }}>
      {habits.map((_, hi) => {
        const r = IR + hi * (RW + RG) + RW / 2
        return (
          <path key={hi}
            d={`M${cx + r * Math.cos(rad(SD))} ${cy + r * Math.sin(rad(SD))} A${r} ${r} 0 1 1 ${cx + r * Math.cos(rad(SD + SW))} ${cy + r * Math.sin(rad(SD + SW))}`}
            fill="none" stroke="#1e293b" strokeWidth={RW} opacity={0.5}
            style={{ pointerEvents: 'none' }} />
        )
      })}
      {Array.from({ length: DIM + 1 }, (_, di) => {
        const a = rad(SD + (di / DIM) * SW)
        return (
          <line key={di}
            x1={cx + (IR - RW / 2) * Math.cos(a)} y1={cy + (IR - RW / 2) * Math.sin(a)}
            x2={cx + (OR + RW / 2) * Math.cos(a)} y2={cy + (OR + RW / 2) * Math.sin(a)}
            stroke="#0f172a" strokeWidth={0.8} style={{ pointerEvents: 'none' }} />
        )
      })}
      {segs.map(s => (
        <path key={`${s.di}-${s.hi}`}
          d={s.path}
          fill={s.st ? F[s.st] : s.app ? '#f1f5f9' : '#ffffff'}
          stroke="rgba(0,0,0,0.05)" strokeWidth={0.5}
          style={{ cursor: s.app ? 'pointer' : 'default' }}
          onClick={() => s.app && onToggle(s.dn, s.hId)}>
          <title>Ngày {s.dn} — {s.hName}{!s.app ? ' (nghỉ)' : ''}</title>
        </path>
      ))}
      {Array.from({ length: DIM }, (_, di) => {
        const a = rad(SD + ((di + 0.5) / DIM) * SW)
        const lr = OR + RW / 2 + 20
        const isT = t.y === year && t.m === month && t.d === di + 1
        return (
          <text key={di}
            x={cx + lr * Math.cos(a)} y={cy + lr * Math.sin(a)}
            textAnchor="middle" dominantBaseline="central" fontSize="10"
            fill={isT ? '#2563eb' : '#475569'} fontWeight={isT ? '800' : '400'}
            style={{ pointerEvents: 'none' }}>{di + 1}</text>
        )
      })}
      <text x={cx} y={cy - 10} textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="800" className="uppercase tracking-[0.2em]">
        {new Date(year, month).toLocaleDateString('vi-VN', { month: 'short' }).replace('.', '').toUpperCase()}
      </text>
      <text x={cx} y={cy + 15} textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{year}</text>
    </svg>
  )
}

// ── Today Check-In ─────────────────────────────────────────────────────────────
function TodayView({ habits, comps, onToggle }: {
  habits: Habit[]; comps: Comps
  onToggle: (d: number, hId: string, force: CS | null, y: number, m: number) => void
}) {
  const t = nowInfo()
  const todayH = habits.filter(h => h.daysOfWeek.includes(t.dow))
  const done = todayH.filter(h => comps[ck(t.y, t.m, t.d, h.id)] === 'green').length
  const allDone = done === todayH.length && todayH.length > 0
  const [refl, setRefl] = useState({ best: '', stuck: '', tomorrow: '' })

  const markAll = () => todayH.forEach(h => {
    if (comps[ck(t.y, t.m, t.d, h.id)] !== 'green') onToggle(t.d, h.id, 'green', t.y, t.m)
  })
  const clearAll = () => todayH.forEach(h => onToggle(t.d, h.id, null, t.y, t.m))

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Daily Diagnostic</div>
          <h2 className="text-4xl j-heading text-slate-900 tracking-tight">Today's Protocol</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
            {new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <div className={`w-20 h-20 rounded-3xl border flex flex-col items-center justify-center shrink-0 shadow-sm ${allDone ? 'bg-blue-50 border-blue-100' : 'bg-white border-slate-100'}`}>
          <span className={`text-2xl font-black ${allDone ? 'text-blue-600' : 'text-slate-900'}`}>{done}/{todayH.length}</span>
          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Tasks</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={markAll} className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-black rounded-2xl tracking-widest transition-all shadow-lg shadow-slate-100">
          ✓ MARK ALL COMPLETED
        </button>
        <button onClick={clearAll} className="px-6 py-3 border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-100 text-[10px] font-black rounded-2xl tracking-widest transition-all">
          RESET
        </button>
      </div>

      <div className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm">
        <div className="bg-slate-50/50 px-6 py-4 text-[10px] font-black tracking-[0.2em] text-slate-400 border-b border-slate-100 uppercase">
          Mission Checklist
        </div>
        <div className="divide-y divide-slate-50">
          {todayH.length === 0
            ? <div className="p-12 text-center text-slate-400 text-sm font-medium italic">No habits scheduled for today 🎉</div>
            : todayH.map((h) => {
              const st = comps[ck(t.y, t.m, t.d, h.id)]
              const sr = calcStreak(comps, h, t.y, t.m, t.d)
              return (
                <div key={h.id} className="flex items-center gap-4 px-6 py-5 hover:bg-slate-50/30 transition-colors group">
                  <div className="flex gap-1.5 shrink-0">
                    {([
                      { s: 'green' as CS, l: '✓', active: 'bg-blue-600 border-blue-600 text-white', idle: 'border-slate-200 text-slate-300 hover:border-blue-400 hover:text-blue-600' },
                      { s: 'red' as CS, l: '✗', active: 'bg-red-500 border-red-500 text-white', idle: 'border-slate-200 text-slate-300 hover:border-red-400 hover:text-red-500' },
                    ] as const).map(btn => (
                      <button key={btn.s}
                        onClick={() => onToggle(t.d, h.id, st === btn.s ? null : btn.s, t.y, t.m)}
                        className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center text-xs font-black transition-all ${st === btn.s ? btn.active : btn.idle}`}>
                        {btn.l}
                      </button>
                    ))}
                  </div>
                  <span className={`text-sm font-bold flex-1 transition-all ${st === 'green' ? 'text-slate-300 line-through italic' : st === 'red' ? 'text-red-400' : 'text-slate-700'}`}>
                    <span className="text-lg mr-2 opacity-100 group-hover:scale-110 transition-transform inline-block">{h.icon}</span> {h.name}
                  </span>
                  {sr > 0 && (
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg shrink-0">🔥 {sr}D STREAK</span>
                    </div>
                  )}
                </div>
              )
            })}
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm">
        <div className="bg-slate-50/50 px-6 py-4 text-[10px] font-black tracking-[0.2em] text-slate-400 border-b border-slate-100 uppercase">
          Daily Reflection
        </div>
        <div className="divide-y divide-slate-50">
          {([
            { k: 'best' as const, label: 'What went well today?', ph: 'Identify a positive behavioral pattern...' },
            { k: 'stuck' as const, label: 'Where did you hesitate?', ph: 'Analyze a friction point...' },
            { k: 'tomorrow' as const, label: 'One tactical improvement for tomorrow?', ph: 'Next step forward...' },
          ]).map((f) => (
            <div key={f.k} className="px-6 py-4">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{f.label}</div>
              <input value={refl[f.k]} onChange={e => setRefl(p => ({ ...p, [f.k]: e.target.value }))}
                placeholder={f.ph}
                className="w-full bg-transparent text-sm font-bold text-slate-900 placeholder-slate-200 outline-none border-none p-0 focus:ring-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Monthly View ───────────────────────────────────────────────────────────────
function MonthlyView({ habits, comps, month, year, onToggle, onAdd, onRemove, onRename, onToggleDow, onPrev, onNext }: {
  habits: Habit[]; comps: Comps; month: number; year: number
  onToggle: (d: number, hId: string) => void
  onAdd: () => void; onRemove: (id: string) => void
  onRename: (id: string, name: string) => void
  onToggleDow: (id: string, dow: number) => void
  onPrev: () => void; onNext: () => void
}) {
  const [editing, setEditing] = useState<string | null>(null)
  const [schedOpen, setSchedOpen] = useState<string | null>(null)
  const stats = monthStats(comps, habits, year, month)
  const rate = (stats.green + stats.red) > 0 ? Math.round(stats.green / (stats.green + stats.red) * 100) : null

  return (
    <div className="grid lg:grid-cols-[1fr_300px] gap-8">
      {/* Left: habit list + chart */}
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Tactical Protocols</div>
          <div className="space-y-1">
            {habits.map((h, i) => (
              <div key={h.id}>
                <div className="flex items-center gap-3 py-2 group">
                  <span className="text-[10px] text-slate-300 w-5 font-black">{pad2(i + 1)}</span>
                  {editing === h.id
                    ? <input autoFocus defaultValue={h.name}
                        onBlur={e => { onRename(h.id, e.target.value); setEditing(null) }}
                        onKeyDown={e => { if (e.key === 'Enter') { onRename(h.id, (e.target as HTMLInputElement).value); setEditing(null) } }}
                        className="flex-1 bg-white text-xs font-bold px-3 py-1.5 rounded-xl outline-none border border-blue-600 shadow-sm" />
                    : <span onClick={() => setEditing(h.id)} className="flex-1 text-sm font-bold cursor-pointer hover:text-blue-600 transition-colors text-slate-700">
                        <span className="text-lg mr-2 inline-block transition-transform group-hover:scale-110">{h.icon}</span> {h.name}
                      </span>
                  }
                  <button
                    onClick={() => setSchedOpen(schedOpen === h.id ? null : h.id)}
                    className={`text-[9px] font-black border rounded-lg px-2 py-1 transition-all uppercase tracking-widest ${schedOpen === h.id ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100' : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:border-slate-300'}`}>
                    {h.daysOfWeek.length === 7 ? 'Daily' : `${h.daysOfWeek.length}D/WK`}
                  </button>
                  <button onClick={() => onRemove(h.id)} className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all ml-1 p-1">
                    <X size={14} />
                  </button>
                </div>
                {schedOpen === h.id && (
                  <div className="flex gap-1.5 pb-4 pl-8 pt-1 animate-in slide-in-from-top-2 duration-300">
                    {VN_DAYS.map((d, idx) => (
                      <button key={idx} onClick={() => onToggleDow(h.id, idx)}
                        className={`w-8 h-8 rounded-xl text-[10px] font-black transition-all border ${h.daysOfWeek.includes(idx) ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button onClick={onAdd} className="flex items-center gap-2 text-[10px] font-black text-blue-600 hover:text-blue-700 mt-4 transition-all uppercase tracking-widest bg-blue-50 px-4 py-2 rounded-xl">
            <Plus size={14} /> Create Protocol
          </button>
        </div>

        <div className="flex flex-col items-center pt-8 border-t border-slate-100">
          <RadialChart habits={habits} comps={comps} month={month} year={year} onToggle={onToggle} />
          <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 mt-8 uppercase tracking-widest">
            {[['#2563eb','Done'],['#ef4444','Missed'],['#94a3b8','Skip']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-8 mt-10">
            <button onClick={onPrev} className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white border border-slate-100 hover:border-slate-200 text-slate-400 hover:text-slate-900 transition-all shadow-sm">◀</button>
            <span className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">
              {new Date(year, month).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}
            </span>
            <button onClick={onNext} className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white border border-slate-100 hover:border-slate-200 text-slate-400 hover:text-slate-900 transition-all shadow-sm">▶</button>
          </div>
        </div>
      </div>

      {/* Right: stats */}
      <div className="space-y-6">
        <div className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm">
          <div className="bg-slate-50/50 px-5 py-4 text-[10px] font-black tracking-[0.2em] text-center text-slate-400 uppercase">Executive Summary</div>
          <div className="p-6 space-y-3 font-bold text-xs">
            {[
              { label: 'Completed', val: stats.green, c: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Missed', val: stats.red, c: 'text-red-500', bg: 'bg-red-50' },
              { label: 'Skipped', val: stats.skip, c: 'text-slate-400', bg: 'bg-slate-50' },
            ].map(r => (
              <div key={r.label} className={`flex justify-between px-4 py-3 rounded-2xl ${r.bg}`}>
                <span className={r.c}>{r.label}</span>
                <span className={`font-black ${r.c}`}>{r.val}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-slate-50 flex justify-between items-end px-2">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase block tracking-widest">Efficiency</span>
                <span className={`text-4xl j-heading ${rate !== null && rate >= 70 ? 'text-blue-600' : rate !== null && rate >= 40 ? 'text-amber-500' : 'text-red-500'}`}>
                  {rate !== null ? `${rate}%` : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm">
          <div className="bg-slate-50/50 px-5 py-4 text-[10px] font-black tracking-[0.2em] text-center text-slate-400 uppercase">Protocol Efficiency</div>
          <div className="p-6 space-y-6">
            {habits.map(h => {
              const days = dim(month, year); let d = 0, tot = 0
              for (let day = 1; day <= days; day++) {
                const dow = new Date(year, month, day).getDay()
                if (!h.daysOfWeek.includes(dow)) continue
                tot++
                if (comps[ck(year, month, day, h.id)] === 'green') d++
              }
              const pct = tot > 0 ? Math.round(d / tot * 100) : 0
              return (
                <div key={h.id} className="group">
                  <div className="flex justify-between text-[10px] font-black mb-2 uppercase tracking-widest">
                    <span className="text-slate-400 group-hover:text-slate-700 transition-colors truncate pr-2">{h.icon} {h.name}</span>
                    <span className="text-slate-900 shrink-0">{pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: pct === 100 ? '#2563eb' : pct >= 50 ? '#f59e0b' : '#ef4444' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Weekly View ────────────────────────────────────────────────────────────────
function WeeklyView({ habits, comps, month, year }: { habits: Habit[]; comps: Comps; month: number; year: number }) {
  const days = dim(month, year)
  const weeks: { start: number; end: number; label: string }[] = []
  let ws = 1
  while (ws <= days) {
    const we = Math.min(ws + (6 - new Date(year, month, ws).getDay()), days)
    weeks.push({ start: ws, end: we, label: `${pad2(ws)}-${pad2(we)}` })
    ws = we + 1
  }
  const status = (h: Habit, w: typeof weeks[0]) => {
    let total = 0, done = 0
    for (let d = w.start; d <= w.end; d++) {
      const dow = new Date(year, month, d).getDay()
      if (!h.daysOfWeek.includes(dow)) continue
      total++; if (comps[ck(year, month, d, h.id)] === 'green') done++
    }
    return total === 0 ? 'na' : done === total ? 'green' : done > 0 ? 'partial' : 'empty'
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Efficiency Analysis</div>
          <h2 className="text-4xl j-heading text-slate-900 tracking-tight">Weekly Audit</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
            {new Date(year, month).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {habits.map(h => (
          <div key={h.id} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center gap-6">
            <div className="md:w-64">
              <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Protocol</div>
              <div className="text-sm font-black text-slate-700">{h.icon} {h.name}</div>
            </div>
            <div className="flex-1 flex gap-3 flex-wrap">
              {weeks.map((w, wi) => {
                const st = status(h, w)
                const cls = {
                  green: 'bg-blue-600 text-white shadow-lg shadow-blue-100',
                  partial: 'bg-amber-400 text-white shadow-lg shadow-amber-100',
                  empty: 'bg-slate-50 text-slate-200 border-slate-100',
                  na: 'bg-slate-50/50 text-slate-100 border-slate-50',
                }[st]
                return (
                  <div key={wi} className="text-center group">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mx-auto mb-2 transition-all group-hover:scale-110 ${cls}`}>
                      {st === 'green' && <span className="text-lg font-black">✓</span>}
                      {st === 'partial' && <span className="text-lg font-black">~</span>}
                    </div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{w.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Challenges View ────────────────────────────────────────────────────────────
function ChallengesView() {
  const cats = Array.from(new Set(CHALLENGES.map(c => c.cat)))
  return (
    <div className="space-y-12">
      {cats.map(cat => (
        <div key={cat} className="space-y-6">
          <div className="flex items-center gap-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] whitespace-nowrap">{cat} PROTOCOLS</h3>
            <div className="h-px bg-slate-100 w-full" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {CHALLENGES.filter(c => c.cat === cat).map(ch => (
              <div key={ch.id} className="bg-white border border-slate-100 rounded-3xl p-6 flex items-center gap-5 shadow-sm hover:shadow-md transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {ch.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-black text-slate-900 truncate">{ch.name}</div>
                  <div className="text-xs text-slate-400 line-clamp-1">{ch.desc}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">+{ch.xp} XP</span>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">• {ch.days} Days</span>
                  </div>
                </div>
                <button 
                  onClick={() => alert(`[SYNC] Đã kích hoạt giao thức: ${ch.name}\nHệ thống đang theo dõi tiến độ của bạn.`)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-[10px] font-black hover:bg-slate-800 transition-all shadow-lg shadow-slate-100 uppercase tracking-widest"
                >
                  Deploy
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────────
// Mock completions for demo - pre-fill last 7 days with sample data
const MOCK_COMPS: Comps = {
  // Recent completions (last 7 days)
  '2024-04-20|h01': 'green', '2024-04-20|h02': 'green', '2024-04-20|h03': 'green', '2024-04-20|h04': 'green',
  '2024-04-20|h05': 'green', '2024-04-20|h06': 'green', '2024-04-20|h07': 'green', '2024-04-20|h08': 'red',
  '2024-04-19|h01': 'green', '2024-04-19|h02': 'green', '2024-04-19|h03': 'green', '2024-04-19|h04': 'green',
  '2024-04-19|h05': 'green', '2024-04-19|h06': 'green', '2024-04-19|h07': 'green', '2024-04-19|h08': 'green',
  '2024-04-18|h01': 'green', '2024-04-18|h02': 'green', '2024-04-18|h03': 'red',  '2024-04-18|h04': 'green',
  '2024-04-18|h05': 'green', '2024-04-18|h06': 'green', '2024-04-18|h07': 'green', '2024-04-18|h08': 'green',
  '2024-04-17|h01': 'green', '2024-04-17|h02': 'green', '2024-04-17|h03': 'green', '2024-04-17|h04': 'green',
  '2024-04-17|h05': 'green', '2024-04-17|h06': 'skip', '2024-04-17|h07': 'green', '2024-04-17|h08': 'green',
  '2024-04-16|h01': 'green', '2024-04-16|h02': 'green', '2024-04-16|h03': 'green', '2024-04-16|h04': 'green',
  '2024-04-16|h05': 'green', '2024-04-16|h06': 'green', '2024-04-16|h07': 'green', '2024-04-16|h08': 'green',
  '2024-04-15|h01': 'green', '2024-04-15|h02': 'green', '2024-04-15|h03': 'green', '2024-04-15|h04': 'green',
  '2024-04-15|h05': 'green', '2024-04-15|h06': 'green', '2024-04-15|h07': 'green', '2024-04-15|h08': 'green',
  '2024-04-14|h01': 'red',  '2024-04-14|h02': 'green', '2024-04-14|h03': 'green', '2024-04-14|h04': 'red',
  '2024-04-14|h05': 'green', '2024-04-14|h06': 'green', '2024-04-14|h07': 'green', '2024-04-14|h08': 'green',
}

export default function HabitsPage() {
  const [tab, setTab] = useState<Tab>('today')
  const [habits, setHabits] = useState<Habit[]>(INIT_HABITS)
  const [comps, setComps] = useState<Comps>(MOCK_COMPS)
  const [cal, setCal] = useState(() => {
    const t = new Date(); return { m: t.getMonth(), y: t.getFullYear() }
  })

  const toggle = useCallback((d: number, hId: string, force?: CS | null, y?: number, m?: number) => {
    setComps(prev => {
      const k = ck(y ?? cal.y, m ?? cal.m, d, hId)
      const cur = prev[k]
      const next = force !== undefined
        ? force
        : !cur ? 'green' : cur === 'green' ? 'red' : cur === 'red' ? 'skip' : undefined
      if (next === undefined || next === null) {
        const { [k]: _, ...rest } = prev; return rest
      }
      return { ...prev, [k]: next }
    })
  }, [cal])

  const addHabit = () =>
    setHabits(p => [...p, { id: `h${++_UID}`, name: 'Thói quen mới', daysOfWeek: [0,1,2,3,4,5,6], icon: '⭐' }])

  const removeHabit = (id: string) => setHabits(p => p.filter(h => h.id !== id))

  const renameHabit = (id: string, name: string) =>
    setHabits(p => p.map(h => h.id === id ? { ...h, name } : h))

  const toggleDow = (id: string, dow: number) =>
    setHabits(p => p.map(h => {
      if (h.id !== id) return h
      const dows = h.daysOfWeek.includes(dow)
        ? h.daysOfWeek.filter(d => d !== dow)
        : [...h.daysOfWeek, dow].sort((a, b) => a - b)
      return { ...h, daysOfWeek: dows }
    }))

  const prevCal = () => setCal(p => p.m === 0 ? { m: 11, y: p.y - 1 } : { ...p, m: p.m - 1 })
  const nextCal = () => setCal(p => p.m === 11 ? { m: 0, y: p.y + 1 } : { ...p, m: p.m + 1 })

  const TABS: [Tab, string][] = [
    ['today', '📋 Hôm nay'],
    ['monthly', '🗓 Tháng'],
    ['weekly', '📊 Tuần'],
    ['challenges', '🏆 Thử thách'],
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-10 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
              Protocol Manager
            </span>
          </div>
          <h1 className="text-5xl j-heading text-slate-900">
            Operational <span className="text-blue-600">Protocols</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-xl">
            Track adherence to trading systems and behavioral habits.
          </p>
        </div>

        <div className="flex p-1.5 bg-white rounded-2xl border border-slate-100 shadow-sm gap-1">
          {TABS.map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                tab === key 
                  ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
              }`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        {tab === 'today' && <TodayView habits={habits} comps={comps} onToggle={toggle} />}
        {tab === 'monthly' && (
          <MonthlyView
            habits={habits} comps={comps} month={cal.m} year={cal.y}
            onToggle={(d, hId) => toggle(d, hId, undefined, cal.y, cal.m)}
            onAdd={addHabit} onRemove={removeHabit}
            onRename={renameHabit} onToggleDow={toggleDow}
            onPrev={prevCal} onNext={nextCal}
          />
        )}
        {tab === 'weekly' && (
          <WeeklyView habits={habits} comps={comps} month={cal.m} year={cal.y} />
        )}
        {tab === 'challenges' && <ChallengesView />}
      </div>
    </div>
  )
}
