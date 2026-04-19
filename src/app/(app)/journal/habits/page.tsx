'use client'

import { useState, useMemo } from 'react'
import { Check } from 'lucide-react'

type HabitStatus = 'done' | 'missed' | 'empty'

const SEG_COLORS: Record<HabitStatus, string> = {
  done: '#10b981',
  missed: '#ef4444',
  empty: '',
}

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month + 1, 0).getDate()
}

// Radial habit calendar — each spoke = 1 day, each layer = 1 habit
function RadialCalendar({
  month, year, data, habitCount, onPrev, onNext,
}: {
  month: number
  year: number
  data: { habits: HabitStatus[] }[]
  habitCount: number
  onPrev: () => void
  onNext: () => void
}) {
  const cx = 250, cy = 250
  const innerR = 58       // center label circle
  const segStart = 64     // first segment inner edge
  const segSize = 11      // px per habit layer
  const segWidth = 6      // bar thickness
  const maxR = segStart + habitCount * segSize
  const labelR = maxR + 22
  const totalDays = getDaysInMonth(month, year)
  const angleStep = (2 * Math.PI) / totalDays
  const startAngle = -Math.PI / 2   // 12 o'clock, clockwise

  const today = new Date()
  const isCurrentMonth = month === today.getMonth() && year === today.getFullYear()
  const todayDay = today.getDate()

  const monthLabel = new Date(year, month)
    .toLocaleDateString('vi-VN', { month: 'short' })
    .replace('.', '')
    .toUpperCase()

  return (
    <div>
      <svg width="100%" viewBox="0 0 500 500">
        {/* Subtle ring guides per habit layer */}
        {Array.from({ length: habitCount + 1 }, (_, i) => (
          <circle
            key={i}
            cx={cx} cy={cy}
            r={segStart + i * segSize}
            fill="none"
            stroke="#1e293b"
            strokeWidth={0.5}
            opacity={0.6}
          />
        ))}

        {/* Center circle */}
        <circle cx={cx} cy={cy} r={innerR} fill="#0f172a" stroke="#334155" strokeWidth={1.5} />
        <text x={cx} y={cy - 10} textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="system-ui">
          {monthLabel}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" fill="#f1f5f9" fontSize="22" fontWeight="700" fontFamily="system-ui">
          {year}
        </text>

        {/* Spokes + segments + day numbers */}
        {data.map(({ habits }, i) => {
          const day = i + 1
          const angle = startAngle + i * angleStep
          const angleDeg = (angle * 180) / Math.PI
          const lx = cx + labelR * Math.cos(angle)
          const ly = cy + labelR * Math.sin(angle)
          const isToday = isCurrentMonth && day === todayDay

          return (
            <g key={day}>
              {/* Spoke line */}
              <line
                x1={cx + innerR + 2} y1={cy}
                x2={cx + maxR} y2={cy}
                stroke={isToday ? '#10b981' : '#334155'}
                strokeWidth={isToday ? 1 : 0.5}
                opacity={0.5}
                transform={`rotate(${angleDeg} ${cx} ${cy})`}
              />

              {/* Habit segment bars — more habits = more layers */}
              {habits.map((status, hi) => {
                if (status === 'empty') return null
                return (
                  <rect
                    key={hi}
                    x={cx + segStart + hi * segSize}
                    y={cy - segWidth / 2}
                    width={segSize - 1.5}
                    height={segWidth}
                    fill={SEG_COLORS[status]}
                    rx={2}
                    opacity={0.9}
                    transform={`rotate(${angleDeg} ${cx} ${cy})`}
                  />
                )
              })}

              {/* Day number label */}
              <text
                x={lx} y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={isToday ? '#10b981' : '#475569'}
                fontSize={isToday ? '11' : '9'}
                fontWeight={isToday ? '700' : '400'}
                fontFamily="system-ui"
              >
                {day}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Month navigation */}
      <div className="flex items-center justify-center gap-6 -mt-4 mb-1">
        <button onClick={onPrev} className="px-2 py-1 rounded-lg hover:bg-surface-800 text-surface-400 transition-colors text-sm">
          ◀
        </button>
        <span className="text-sm text-surface-300 font-medium">
          {new Date(year, month).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}
        </span>
        <button onClick={onNext} className="px-2 py-1 rounded-lg hover:bg-surface-800 text-surface-400 transition-colors text-sm">
          ▶
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-3 text-xs text-surface-500">
        <span className="flex items-center gap-2">
          <span className="w-4 h-2.5 rounded inline-block bg-emerald-500" />
          Done
        </span>
        <span className="flex items-center gap-2">
          <span className="w-4 h-2.5 rounded inline-block bg-red-500" />
          Missed
        </span>
        <span className="flex items-center gap-2 text-surface-600">
          (mỗi lớp = 1 thói quen)
        </span>
      </div>
    </div>
  )
}

// 12 Default Habits across 4 groups
const DEFAULT_HABITS = [
  // Pre-trading (3)
  { id: 'h01', group: 'Trước giao dịch', name: 'Xem thị trường trước khi trade', icon: '📊' },
  { id: 'h02', group: 'Trước giao dịch', name: 'Viết pre-trade journal', icon: '✍️' },
  { id: 'h03', group: 'Trước giao dịch', name: 'Kiểm tra risk management', icon: '🛡️' },
  // During trading (3)
  { id: 'h04', group: 'Trong giao dịch', name: 'Chỉ trade theo kế hoạch', icon: '📋' },
  { id: 'h05', group: 'Trong giao dịch', name: 'Không tăng lot khi đang thắng', icon: '🚫' },
  { id: 'h06', group: 'Trong giao dịch', name: 'Đặt SL trước khi vào lệnh', icon: '🎯' },
  // Post-trading (3)
  { id: 'h07', group: 'Sau giao dịch', name: 'Viết post-trade journal', icon: '📝' },
  { id: 'h08', group: 'Sau giao dịch', name: 'Không trade lại khi vừa thua', icon: '⏸️' },
  { id: 'h09', group: 'Sau giao dịch', name: 'Review cảm xúc sau session', icon: '🧘' },
  // Weekly (3)
  { id: 'h10', group: 'Hàng tuần', name: 'Weekly review journal', icon: '📅' },
  { id: 'h11', group: 'Hàng tuần', name: 'Cập nhật trading plan', icon: '📐' },
  { id: 'h12', group: 'Hàng tuần', name: 'Review win/loss ratio', icon: '📈' },
]

// 15 Challenges across 5 categories
const CHALLENGES = [
  { id: 'c01', category: 'Journal', name: '7 ngày liên tiếp', desc: 'Viết nhật ký 7 ngày liên tiếp', days: 7, xp: 100, icon: '📓' },
  { id: 'c02', category: 'Journal', name: 'Pre-trade master', desc: 'Viết 10 pre-trade journal', days: 10, xp: 100, icon: '✍️' },
  { id: 'c03', category: 'Journal', name: 'Daily reviewer', desc: 'Viết 7 daily review', days: 7, xp: 100, icon: '📋' },
  { id: 'c04', category: 'Discipline', name: 'Kỷ luật 7 ngày', desc: 'Plan adherence 100% trong 7 ngày', days: 7, xp: 100, icon: '📏' },
  { id: 'c05', category: 'Discipline', name: 'No overtrading', desc: 'Tối đa 3 lệnh/ngày trong 7 ngày', days: 7, xp: 100, icon: '🛡️' },
  { id: 'c06', category: 'Discipline', name: 'SL always', desc: 'Luôn đặt SL trong 10 lệnh', days: 10, xp: 100, icon: '🎯' },
  { id: 'c07', category: 'Emotion', name: 'Zen 7 ngày', desc: 'Emotion score >= 70 trong 7 ngày', days: 7, xp: 100, icon: '🧘' },
  { id: 'c08', category: 'Emotion', name: 'No FOMO', desc: 'Không trade FOMO trong 7 ngày', days: 7, xp: 100, icon: '😤' },
  { id: 'c09', category: 'Emotion', name: 'Calm after loss', desc: 'Không trade lại sau 3 lệnh thua liên tiếp', days: 7, xp: 100, icon: '🌊' },
  { id: 'c10', category: 'Habits', name: 'Habit 7 ngày', desc: 'Hoàn thành >= 80% habits trong 7 ngày', days: 7, xp: 100, icon: '📅' },
  { id: 'c11', category: 'Habits', name: 'Habit 30 ngày', desc: 'Hoàn thành >= 80% habits trong 30 ngày', days: 30, xp: 200, icon: '💎' },
  { id: 'c12', category: 'Habits', name: 'All habits', desc: 'Hoàn thành 100% habits trong 1 ngày', days: 1, xp: 50, icon: '⭐' },
  { id: 'c13', category: 'Learning', name: 'Test hoàn thành', desc: 'Hoàn thành Trader Test 40Q', days: 1, xp: 100, icon: '🧪' },
  { id: 'c14', category: 'Learning', name: '5 bài học', desc: 'Đọc 5 bài học trong thư viện', days: 5, xp: 50, icon: '📚' },
  { id: 'c15', category: 'Learning', name: 'AI Coach', desc: 'Chat với AI Coach 5 lần', days: 5, xp: 50, icon: '🤖' },
]

type ViewMode = 'habits' | 'heatmap' | 'challenges'

export default function HabitsPage() {
  const [view, setView] = useState<ViewMode>('habits')
  const [checkedHabits, setCheckedHabits] = useState<Set<string>>(new Set())
  const [calMonth, setCalMonth] = useState(() => {
    const now = new Date()
    return { month: now.getMonth(), year: now.getFullYear() }
  })

  const toggleHabit = (id: string) => {
    setCheckedHabits(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const completedCount = checkedHabits.size
  const totalCount = DEFAULT_HABITS.length
  const completionPercent = Math.round((completedCount / totalCount) * 100)

  const groups = DEFAULT_HABITS.reduce<Record<string, typeof DEFAULT_HABITS>>((acc, h) => {
    if (!acc[h.group]) acc[h.group] = []
    acc[h.group].push(h)
    return acc
  }, {})

  const prevMonth = () => setCalMonth(prev => {
    const month = prev.month === 0 ? 11 : prev.month - 1
    const year = prev.month === 0 ? prev.year - 1 : prev.year
    return { month, year }
  })

  const nextMonth = () => setCalMonth(prev => {
    const month = prev.month === 11 ? 0 : prev.month + 1
    const year = prev.month === 11 ? prev.year + 1 : prev.year
    return { month, year }
  })

  const today = new Date()
  const todayDay = today.getDate()
  const isCurrentMonth = calMonth.month === today.getMonth() && calMonth.year === today.getFullYear()

  // Build per-day habit data for the radial calendar
  const calendarData = useMemo(() => {
    const total = getDaysInMonth(calMonth.month, calMonth.year)
    return Array.from({ length: total }, (_, i) => {
      const day = i + 1

      if (isCurrentMonth && day === todayDay) {
        // Today: reflect the actual checked habits
        return {
          habits: DEFAULT_HABITS.map(h =>
            checkedHabits.has(h.id) ? 'done' : 'empty'
          ) as HabitStatus[],
        }
      } else if (isCurrentMonth && day > todayDay) {
        // Future days: all empty
        return { habits: DEFAULT_HABITS.map(() => 'empty' as HabitStatus) }
      } else {
        // Past days: deterministic pseudo-random mock (stable across renders)
        const seed = day + calMonth.month * 31 + calMonth.year
        return {
          habits: DEFAULT_HABITS.map((_, idx) => {
            const v = ((seed * 1031 + idx * 797 + day * 233) >>> 0) % 100
            if (v < 62) return 'done' as HabitStatus
            if (v < 78) return 'missed' as HabitStatus
            return 'empty' as HabitStatus
          }),
        }
      }
    })
  }, [checkedHabits, calMonth.month, calMonth.year, isCurrentMonth, todayDay])

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Thói quen</h1>
        <div className="text-sm text-surface-400">
          {completedCount}/{totalCount} hôm nay ({completionPercent}%)
        </div>
      </div>

      {/* View tabs */}
      <div className="flex gap-1 bg-surface-800 rounded-xl p-1">
        {([
          ['habits', 'Hôm nay'],
          ['heatmap', 'Lịch xoay'],
          ['challenges', 'Thử thách'],
        ] as [ViewMode, string][]).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setView(key)}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === key ? 'bg-emerald-500 text-white' : 'text-surface-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Today's Habits */}
      {view === 'habits' && (
        <div className="space-y-6">
          <div className="glass rounded-xl p-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-surface-400">Tiến độ hôm nay</span>
              <span className="text-emerald-400 font-medium">{completionPercent}%</span>
            </div>
            <div className="h-2.5 bg-surface-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>

          {Object.entries(groups).map(([group, habits]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold text-surface-400 mb-3">{group}</h3>
              <div className="space-y-2">
                {habits.map(habit => (
                  <button
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                      checkedHabits.has(habit.id)
                        ? 'bg-emerald-500/10 border border-emerald-500/30'
                        : 'glass hover:bg-surface-800'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                      checkedHabits.has(habit.id) ? 'bg-emerald-500' : 'bg-surface-700'
                    }`}>
                      {checkedHabits.has(habit.id) && <Check size={14} className="text-white" />}
                    </div>
                    <span className="text-lg">{habit.icon}</span>
                    <span className={`text-sm ${checkedHabits.has(habit.id) ? 'text-emerald-400 line-through' : 'text-surface-200'}`}>
                      {habit.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Radial Calendar */}
      {view === 'heatmap' && (
        <div className="glass rounded-2xl p-4">
          <RadialCalendar
            month={calMonth.month}
            year={calMonth.year}
            data={calendarData}
            habitCount={DEFAULT_HABITS.length}
            onPrev={prevMonth}
            onNext={nextMonth}
          />
        </div>
      )}

      {/* Challenges */}
      {view === 'challenges' && (
        <div className="space-y-3">
          {Object.entries(
            CHALLENGES.reduce<Record<string, typeof CHALLENGES>>((acc, c) => {
              if (!acc[c.category]) acc[c.category] = []
              acc[c.category].push(c)
              return acc
            }, {})
          ).map(([category, challenges]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-surface-400 mb-2">{category}</h3>
              <div className="space-y-2">
                {challenges.map(ch => (
                  <div key={ch.id} className="glass rounded-xl p-4 flex items-center gap-3">
                    <span className="text-2xl">{ch.icon}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{ch.name}</div>
                      <div className="text-xs text-surface-400">{ch.desc}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-emerald-400 font-medium">+{ch.xp} XP</div>
                      <div className="text-[10px] text-surface-500">{ch.days} ngày</div>
                    </div>
                    <button className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-medium hover:bg-emerald-500/30 transition-colors">
                      Tham gia
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
