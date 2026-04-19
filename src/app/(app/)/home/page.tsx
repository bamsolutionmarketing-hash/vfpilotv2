import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-4">
        Chọn Board
      </h1>
      <p className="text-center text-surface-400 mb-12">
        Hai con đường. Một sứ mệnh.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Journal Card */}
        <Link 
          href="/journal"
          className="group relative rounded-3xl overflow-hidden gradient-emerald p-8 card-hover"
        >
          <div className="relative z-10">
            <div className="text-4xl mb-4">📓</div>
            <h2 className="text-2xl font-bold mb-2">Journal Board</h2>
            <p className="text-surface-300 mb-6">
              Nhật ký · Coach · Habits · Learning
            </p>
            <div className="flex justify-between items-center text-sm">
              <span className="text-surface-400">0 entries · 0 day streak</span>
              <span className="group-hover:translate-x-1 transition-transform">
                Vào Journal →
              </span>
            </div>
          </div>
        </Link>

        {/* Arcade Card */}
        <Link 
          href="/arcade"
          className="group relative rounded-3xl overflow-hidden gradient-purple p-8 card-hover"
        >
          <div className="relative z-10">
            <div className="text-4xl mb-4">🎮</div>
            <h2 className="text-2xl font-bold mb-2">Trade Arcade</h2>
            <p className="text-surface-300 mb-6">
              20 Games · Predictions · Leaderboard
            </p>
            <div className="flex justify-between items-center text-sm">
              <span className="text-surface-400">Level 1 · 0 XP</span>
              <span className="group-hover:translate-x-1 transition-transform">
                Chơi ngay →
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* XP Progress */}
      <div className="mt-12 glass rounded-2xl p-6">
        <div className="flex justify-between text-sm mb-2">
          <span>Level 1</span>
          <span>0 / 100 XP</span>
        </div>
        <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
          <div className="h-full w-0 bg-gradient-to-r from-emerald-400 to-cyan-400" />
        </div>
      </div>
    </main>
  )
}
