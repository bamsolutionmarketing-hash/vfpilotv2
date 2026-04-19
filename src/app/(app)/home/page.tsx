import Link from 'next/link'
import { BookOpen, Gamepad2, TrendingUp, Trophy } from 'lucide-react'

// TODO: Replace with real data from gamification_state + user_stats
const userStats = {
  level: 1,
  xp: 0,
  xpToNext: 100,
  entries: 0,
  streak: 0,
  rank: '-',
}

export default function HomePage() {
  const xpPercent = userStats.xpToNext > 0 
    ? Math.min((userStats.xp / userStats.xpToNext) * 100, 100) 
    : 0

  return (
    <main className="p-6 md:p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-2">
        Chọn Board
      </h1>
      <p className="text-center text-surface-400 mb-10">
        Hai con đường. Một sứ mệnh.
      </p>

      {/* Board Selection Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Journal Card */}
        <Link 
          href="/journal"
          className="group relative rounded-3xl overflow-hidden gradient-emerald p-8 card-hover border border-emerald-500/20"
        >
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4">
              <BookOpen className="w-7 h-7 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2">📓 Journal Board</h2>
            <p className="text-surface-300 mb-6">
              Nhật ký · Coach · Habits · Learning
            </p>
            <div className="flex justify-between items-center text-sm">
              <span className="text-surface-400">
                {userStats.entries} entries · {userStats.streak} day streak
              </span>
              <span className="text-emerald-400 font-medium group-hover:translate-x-1 transition-transform inline-flex">
                Vào Journal →
              </span>
            </div>
          </div>
        </Link>

        {/* Arcade Card */}
        <Link 
          href="/arcade"
          className="group relative rounded-3xl overflow-hidden gradient-purple p-8 card-hover border border-purple-500/20"
        >
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4">
              <Gamepad2 className="w-7 h-7 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2">🎮 Trade Arcade</h2>
            <p className="text-surface-300 mb-6">
              20 Games · Predictions · Leaderboard
            </p>
            <div className="flex justify-between items-center text-sm">
              <span className="text-surface-400">
                Level {userStats.level} · {userStats.xp} XP · Rank {userStats.rank}
              </span>
              <span className="text-purple-400 font-medium group-hover:translate-x-1 transition-transform inline-flex">
                Chơi ngay →
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* XP Progress Bar */}
      <div className="mt-10 glass rounded-2xl p-6">
        <div className="flex justify-between text-sm mb-3">
          <span className="text-surface-300">Level {userStats.level}</span>
          <span className="text-surface-400">
            {userStats.xp} / {userStats.xpToNext} XP
          </span>
        </div>
        <div className="h-3 bg-surface-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
        <div className="mt-3 flex justify-between text-xs text-surface-500">
          <span>🔥 {userStats.streak} day streak</span>
          <span>⭐ {userStats.xp} total XP</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        <Link
          href="/journal/write"
          className="glass rounded-xl p-3 text-center text-sm hover:bg-surface-800 transition-colors"
        >
          ✍️ Viết nhật ký
        </Link>
        <Link
          href="/journal/habits"
          className="glass rounded-xl p-3 text-center text-sm hover:bg-surface-800 transition-colors"
        >
          📅 Check habits
        </Link>
        <Link
          href="/arcade/predict"
          className="glass rounded-xl p-3 text-center text-sm hover:bg-surface-800 transition-colors"
        >
          📊 Dự đoán giá
        </Link>
        <Link
          href="/arcade/board"
          className="glass rounded-xl p-3 text-center text-sm hover:bg-surface-800 transition-colors"
        >
          🏆 Leaderboard
        </Link>
      </div>
    </main>
  )
}
