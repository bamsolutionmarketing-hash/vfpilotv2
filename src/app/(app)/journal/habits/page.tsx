'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Check, Flame, Trophy } from 'lucide-react'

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
  const [heatmapMonth, setHeatmapMonth] = useState(() => {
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

  // Group habits
  const groups = DEFAULT_HABITS.reduce<Record<string, typeof DEFAULT_HABITS>>((acc, h) => {
    if (!acc[h.group]) acc[h.group] = []
    acc[h.group].push(h)
    return acc
  }, {})

  // Heatmap data (mock — will come from DB)
  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate()
  const getFirstDayOfWeek = (month: number, year: number) => new Date(year, month, 1).getDay()

  const daysInMonth = getDaysInMonth(heatmapMonth.month, heatmapMonth.year)
  const firstDay = getFirstDayOfWeek(heatmapMonth.month, heatmapMonth.year)

  const prevMonth = () => {
    setHeatmapMonth(prev => {
      const month = prev.month === 0 ? 11 : prev.month - 1
      const year = prev.month === 0 ? prev.year - 1 : prev.year
      return { month, year }
    })
  }

  const nextMonth = () => {
    setHeatmapMonth(prev => {
      const month = prev.month === 11 ? 0 : prev.month + 1
      const year = prev.month === 11 ? prev.year + 1 : prev.year
      return { month, year }
    })
  }

  const monthName = new Date(heatmapMonth.year, heatmapMonth.month).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })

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
          ['heatmap', 'Lịch'],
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
          {/* Progress bar */}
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

          {/* Habit groups */}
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

      {/* Heatmap Calendar */}
      {view === 'heatmap' && (
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-surface-800 text-surface-400">
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-medium capitalize">{monthName}</span>
            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-surface-800 text-surface-400">
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Day labels */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(d => (
              <div key={d} className="text-center text-[10px] text-surface-500 py-1">{d}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const isToday = day === new Date().getDate() && heatmapMonth.month === new Date().getMonth() && heatmapMonth.year === new Date().getFullYear()
              // Mock density — will come from DB
              const density = 0
              return (
                <div
                  key={day}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs ${
                    isToday ? 'ring-1 ring-emerald-400' : ''
                  } ${
                    density >= 80 ? 'bg-emerald-500/40 text-white' :
                    density >= 50 ? 'bg-emerald-500/20 text-surface-300' :
                    density > 0 ? 'bg-emerald-500/10 text-surface-400' :
                    'bg-surface-800 text-surface-500'
                  }`}
                >
                  {day}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-1 mt-3">
            <span className="text-[10px] text-surface-500">Ít</span>
            <div className="w-3 h-3 rounded bg-surface-800" />
            <div className="w-3 h-3 rounded bg-emerald-500/10" />
            <div className="w-3 h-3 rounded bg-emerald-500/20" />
            <div className="w-3 h-3 rounded bg-emerald-500/40" />
            <span className="text-[10px] text-surface-500">Nhiều</span>
          </div>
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
