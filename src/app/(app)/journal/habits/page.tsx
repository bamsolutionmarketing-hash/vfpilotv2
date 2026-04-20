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
  { id: 'c01', cat: 'Journal', name: '7 ngày liên tiếp', desc: 'Viết nhật ký 7 ngày liên tiếp', days: 7, xp: 100, icon: '📓' },
  { id: 'c02', cat: 'Journal', name: 'Pre-trade master', desc: 'Viết 10 pre-trade journal', days: 10, xp: 100, icon: '✍️' },
  { id: 'c03', cat: 'Journal', name: 'Daily reviewer', desc: 'Viết 7 daily review', days: 7, xp: 100, icon: '📋' },
  { id: 'c04', cat: 'Discipline', name: 'Kỷ luật 7 ngày', desc: 'Plan adherence 100% trong 7 ngày', days: 7, xp: 100, icon: '📏' },
  { id: 'c05', cat: 'Discipline', name: 'No overtrading', desc: 'Tối đa 3 lệnh/ngày trong 7 ngày', days: 7, xp: 100, icon: '🛡️' },
  { id: 'c06', cat: 'Discipline', name: 'SL always', desc: 'Luôn đặt SL trong 10 lệnh', days: 10, xp: 100, icon: '🎯' },
  { id: 'c07', cat: 'Emotion', name: 'Zen 7 ngày', desc: 'Emotion score >= 70 trong 7 ngày', days: 7, xp: 100, icon: '🧘' },
  { id: 'c08', cat: 'Emotion', name: 'No FOMO', desc: 'Không trade FOMO trong 7 ngày', days: 7, xp: 100, icon: '😤' },
  { id: 'c09', cat: 'Emotion', name: 'Calm after loss', desc: 'Không trade lại sau 3 lệnh thua liên tiếp', days: 7, xp: 100, icon: '🌊' },
  { id: 'c10', cat: 'Habits', name: 'Habit 7 ngày', desc: 'Hoàn thành >= 80% habits trong 7 ngày', days: 7, xp: 100, icon: '📅' },
  { id: 'c11', cat: 'Habits', name: 'Habit 30 ngày', desc: 'Hoàn thành >= 80% habits trong 30 ngày', days: 30, xp: 200, icon: '💎' },
  { id: 'c12', cat: 'Learning', name: 'Test hoàn thành', desc: 'Hoàn thành Trader Test 40Q', days: 1, xp: 100, icon: '🧪' },
  { id: 'c13', cat: 'Learning', name: 'AI Coach', desc: 'Chat với AI Coach 5 lần', days: 5, xp: 50, icon: '🤖' },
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

  const F: Record<string, string> = { green: '#10b981', red: '#ef4444', skip: '#475569' }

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
          fill={s.st ? F[s.st] : s.app ? '#1e293b' : '#070e1a'}
          stroke="rgba(0,0,0,0.12)" strokeWidth={0.5}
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
            fill={isT ? '#10b981' : '#475569'} fontWeight={isT ? '800' : '400'}
            style={{ pointerEvents: 'none' }}>{di + 1}</text>
        )
      })}
      <text x={cx} y={cy - 10} textAnchor="middle" fill="#64748b" fontSize="11">
        {new Date(year, month).toLocaleDateString('vi-VN', { month: 'short' }).replace('.', '').toUpperCase()}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="#f1f5f9" fontSize="22" fontWeight="700">{year}</text>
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
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-extrabold tracking-widest">HÔM NAY</h2>
          <p className="text-3xl font-extrabold tracking-wide">CHECK-IN</p>
          <p className="text-xs text-surface-400 mt-1">
            {new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className={`w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center shrink-0 ${allDone ? 'border-emerald-500' : 'border-red-500'}`}>
          <span className={`text-lg font-extrabold ${allDone ? 'text-emerald-400' : 'text-red-400'}`}>{done}/{todayH.length}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={markAll} className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold rounded-lg tracking-widest transition-colors">
          ✓ ĐÁNH DẤU TẤT CẢ
        </button>
        <button onClick={clearAll} className="flex-1 py-2.5 border border-surface-600 text-surface-400 hover:text-white text-xs font-extrabold rounded-lg tracking-widest transition-colors">
          XÓA HÔM NAY
        </button>
      </div>

      <div className="border border-surface-700 rounded-xl overflow-hidden">
        <div className="bg-surface-800 px-4 py-2.5 text-xs font-extrabold tracking-widest text-center text-surface-200">
          THÓI QUEN HÔM NAY
        </div>
        {todayH.length === 0
          ? <div className="p-8 text-center text-surface-400 text-sm">Không có thói quen hôm nay 🎉</div>
          : todayH.map((h, i) => {
            const st = comps[ck(t.y, t.m, t.d, h.id)]
            const sr = calcStreak(comps, h, t.y, t.m, t.d)
            return (
              <div key={h.id} className={`flex items-center gap-3 px-4 py-3 ${i < todayH.length - 1 ? 'border-b border-surface-800' : ''}`}>
                <div className="flex gap-1.5 shrink-0">
                  {([
                    { s: 'green' as CS, l: '✓', active: 'bg-emerald-500 border-emerald-500 text-white', idle: 'border-surface-600 text-surface-500 hover:border-emerald-500' },
                    { s: 'red' as CS, l: '✗', active: 'bg-red-500 border-red-500 text-white', idle: 'border-surface-600 text-surface-500 hover:border-red-400' },
                    { s: 'skip' as CS, l: '—', active: 'bg-surface-500 border-surface-500 text-white', idle: 'border-surface-600 text-surface-500 hover:border-surface-400' },
                  ] as const).map(btn => (
                    <button key={btn.s}
                      onClick={() => onToggle(t.d, h.id, st === btn.s ? null : btn.s, t.y, t.m)}
                      className={`w-7 h-7 rounded-md border-2 flex items-center justify-center text-xs font-bold transition-all ${st === btn.s ? btn.active : btn.idle}`}>
                      {btn.l}
                    </button>
                  ))}
                </div>
                <span className={`text-sm flex-1 ${st === 'green' ? 'text-emerald-400 line-through' : st === 'red' ? 'text-red-400' : 'text-surface-200'}`}>
                  {h.icon} {h.name}
                </span>
                {sr > 0 && <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full shrink-0">🔥 {sr}d</span>}
              </div>
            )
          })}
      </div>

      <div className="border border-surface-700 rounded-xl overflow-hidden">
        <div className="bg-surface-800 px-4 py-2.5 text-xs font-extrabold tracking-widest text-center text-surface-200">
          SUY NGẪM 1 PHÚT
        </div>
        {([
          { k: 'best' as const, label: '🌟 Điều tốt nhất hôm nay?', ph: 'Điều gì tốt đẹp...' },
          { k: 'stuck' as const, label: '🧱 Bạn mắc kẹt ở đâu?', ph: 'Điều gì khó khăn...' },
          { k: 'tomorrow' as const, label: '🎯 Một điều nhỏ cho ngày mai?', ph: 'Ngày mai tôi sẽ...' },
        ]).map((f, i) => (
          <div key={f.k} className={i < 2 ? 'border-b border-surface-800' : ''}>
            <div className="px-4 pt-2 text-[10px] font-bold text-surface-500">{f.label}</div>
            <input value={refl[f.k]} onChange={e => setRefl(p => ({ ...p, [f.k]: e.target.value }))}
              placeholder={f.ph}
              className="w-full px-4 pb-2.5 pt-1 bg-transparent text-xs text-surface-200 placeholder-surface-700 outline-none" />
          </div>
        ))}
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
    <div className="grid lg:grid-cols-[1fr_240px] gap-6">
      {/* Left: habit list + chart */}
      <div>
        <div className="mb-1">
          <div className="text-[10px] font-extrabold text-surface-500 tracking-widest mb-2">THÓI QUEN:</div>
          {habits.map((h, i) => (
            <div key={h.id}>
              <div className="flex items-center gap-2 py-1 group">
                <span className="text-[10px] text-surface-500 w-5 font-mono">{i + 1}.</span>
                {editing === h.id
                  ? <input autoFocus defaultValue={h.name}
                      onBlur={e => { onRename(h.id, e.target.value); setEditing(null) }}
                      onKeyDown={e => { if (e.key === 'Enter') { onRename(h.id, (e.target as HTMLInputElement).value); setEditing(null) } }}
                      className="flex-1 bg-surface-800 text-xs px-2 py-0.5 rounded outline-none border border-emerald-500" />
                  : <span onClick={() => setEditing(h.id)} className="flex-1 text-xs cursor-pointer hover:text-emerald-400 transition-colors text-surface-200">
                      {h.icon} {h.name}
                    </span>
                }
                <button
                  onClick={() => setSchedOpen(schedOpen === h.id ? null : h.id)}
                  className={`text-[9px] font-bold border rounded px-1.5 py-0.5 transition-colors ${schedOpen === h.id ? 'border-emerald-500 text-emerald-400' : 'border-surface-700 text-surface-500 hover:text-emerald-400'}`}>
                  {h.daysOfWeek.length === 7 ? 'daily' : `${h.daysOfWeek.length}d`}
                </button>
                <button onClick={() => onRemove(h.id)} className="opacity-0 group-hover:opacity-100 text-surface-600 hover:text-red-400 transition-all ml-0.5">
                  <X size={11} />
                </button>
              </div>
              {schedOpen === h.id && (
                <div className="flex gap-1 pb-2 pl-6 ml-1">
                  {VN_DAYS.map((d, idx) => (
                    <button key={idx} onClick={() => onToggleDow(h.id, idx)}
                      className={`w-7 h-7 rounded text-[9px] font-bold transition-colors ${h.daysOfWeek.includes(idx) ? 'bg-emerald-500 text-white' : 'bg-surface-800 text-surface-400 hover:bg-surface-700'}`}>
                      {d}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button onClick={onAdd} className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 mt-2 transition-colors">
            <Plus size={12} /> Thêm thói quen
          </button>
        </div>

        <div className="flex flex-col items-center mt-2">
          <RadialChart habits={habits} comps={comps} month={month} year={year} onToggle={onToggle} />
          <div className="flex items-center gap-4 text-[10px] text-surface-400 mt-0">
            {[['#10b981','Done'],['#ef4444','Missed'],['#475569','Skip'],['#1e293b','Empty']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm inline-block" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-5 mt-3">
            <button onClick={onPrev} className="p-1.5 rounded hover:bg-surface-800 text-surface-400 transition-colors text-sm">◀</button>
            <span className="text-sm font-medium text-surface-300">
              {new Date(year, month).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}
            </span>
            <button onClick={onNext} className="p-1.5 rounded hover:bg-surface-800 text-surface-400 transition-colors text-sm">▶</button>
          </div>
        </div>
      </div>

      {/* Right: stats */}
      <div className="space-y-4">
        <div className="border border-surface-700 rounded-xl overflow-hidden">
          <div className="bg-surface-800 px-3 py-2 text-[10px] font-extrabold tracking-widest text-center text-surface-200">THỐNG KÊ</div>
          <div className="p-3 space-y-2 font-mono text-xs">
            {[
              { label: '✓ Hoàn thành', val: stats.green, c: 'text-emerald-400' },
              { label: '✗ Bỏ lỡ', val: stats.red, c: 'text-red-400' },
              { label: '— Bỏ qua', val: stats.skip, c: 'text-surface-400' },
              { label: '○ Còn lại', val: stats.remaining, c: 'text-surface-500' },
            ].map(r => (
              <div key={r.label} className="flex justify-between">
                <span className={r.c}>{r.label}</span>
                <span className={`font-bold ${r.c}`}>{r.val}</span>
              </div>
            ))}
            <div className="border-t border-surface-700 pt-2 flex justify-between">
              <span className="text-surface-400">Tỉ lệ</span>
              <span className={`font-bold ${rate !== null && rate >= 70 ? 'text-emerald-400' : rate !== null && rate >= 40 ? 'text-amber-400' : 'text-red-400'}`}>
                {rate !== null ? `${rate}%` : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div className="border border-surface-700 rounded-xl overflow-hidden">
          <div className="bg-surface-800 px-3 py-2 text-[10px] font-extrabold tracking-widest text-center text-surface-200">HIỆU SUẤT</div>
          <div className="p-3 space-y-3">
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
                <div key={h.id}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-surface-400 truncate pr-2">{h.icon} {h.name}</span>
                    <span className="font-bold text-surface-300 shrink-0">{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-surface-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, background: pct === 100 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444' }} />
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
    <div className="space-y-1">
      <div className="mb-4">
        <h2 className="text-lg font-extrabold tracking-widest">KẾ HOẠCH</h2>
        <p className="text-3xl font-extrabold tracking-wide">TUẦN</p>
        <p className="text-xs text-surface-500 mt-1">
          {new Date(year, month).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}
        </p>
      </div>
      {habits.map(h => (
        <div key={h.id} className="glass rounded-xl p-4">
          <div className="text-xs font-semibold mb-3 text-surface-200">{h.icon} {h.name}</div>
          <div className="flex gap-3 flex-wrap">
            {weeks.map((w, wi) => {
              const st = status(h, w)
              const cls = {
                green: 'border-emerald-500 bg-emerald-500/15 text-emerald-400',
                partial: 'border-amber-500 bg-amber-500/15 text-amber-400',
                empty: 'border-surface-600 text-surface-600',
                na: 'border-surface-700 bg-surface-800/50 text-surface-600',
              }[st]
              return (
                <div key={wi} className="text-center">
                  <div className={`w-11 h-11 rounded-full border-2 flex items-center justify-center mx-auto mb-1 ${cls}`}>
                    {st === 'green' && <span className="text-base">✓</span>}
                    {st === 'partial' && <span className="text-sm">~</span>}
                  </div>
                  <div className="text-[8px] font-bold text-surface-500">{w.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Challenges View ────────────────────────────────────────────────────────────
function ChallengesView() {
  const cats = Array.from(new Set(CHALLENGES.map(c => c.cat)))
  return (
    <div className="space-y-4">
      {cats.map(cat => (
        <div key={cat}>
          <h3 className="text-[10px] font-extrabold text-surface-500 mb-2 tracking-widest">{cat.toUpperCase()}</h3>
          <div className="space-y-2">
            {CHALLENGES.filter(c => c.cat === cat).map(ch => (
              <div key={ch.id} className="glass rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">{ch.icon}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium">{ch.name}</div>
                  <div className="text-xs text-surface-400">{ch.desc}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs text-emerald-400 font-bold">+{ch.xp} XP</div>
                  <div className="text-[10px] text-surface-500">{ch.days} ngày</div>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-medium hover:bg-emerald-500/30 transition-colors shrink-0">
                  Tham gia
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
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Thói quen</h1>

      <div className="flex gap-1 bg-surface-800 rounded-xl p-1">
        {TABS.map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold tracking-wide transition-colors ${tab === key ? 'bg-emerald-500 text-white' : 'text-surface-400 hover:text-white'}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-5">
        {tab === 'today' && (
          <TodayView habits={habits} comps={comps} onToggle={toggle} />
        )}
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
