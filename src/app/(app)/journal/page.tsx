import Link from 'next/link'

export default function JournalPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-surface-800 p-4">
        <nav className="space-y-2">
          <Link 
            href="/journal"
            className="block px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400"
          >
            📊 Dashboard
          </Link>
          <Link 
            href="/journal/write"
            className="block px-4 py-2 rounded-xl hover:bg-surface-800 text-surface-300"
          >
            ✍️ Viết nhật ký
          </Link>
          <Link 
            href="/journal/history"
            className="block px-4 py-2 rounded-xl hover:bg-surface-800 text-surface-300"
          >
            📜 Lịch sử
          </Link>
          <Link 
            href="/journal/coach"
            className="block px-4 py-2 rounded-xl hover:bg-surface-800 text-surface-300"
          >
            🤖 AI Coach
          </Link>
          <Link 
            href="/journal/habits"
            className="block px-4 py-2 rounded-xl hover:bg-surface-800 text-surface-300"
          >
            📅 Thói quen
          </Link>
          <Link 
            href="/journal/test"
            className="block px-4 py-2 rounded-xl hover:bg-surface-800 text-surface-300"
          >
            🧪 Trader Test
          </Link>
          <Link 
            href="/journal/learn"
            className="block px-4 py-2 rounded-xl hover:bg-surface-800 text-surface-300"
          >
            📚 Học tập
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 overflow-auto">
        <h1 className="text-2xl font-bold mb-6">Journal Dashboard</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-emerald-400">-</div>
            <div className="text-sm text-surface-400">Win Rate</div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-emerald-400">-</div>
            <div className="text-sm text-surface-400">Plan Adherence</div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-emerald-400">-</div>
            <div className="text-sm text-surface-400">R:R Avg</div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-yellow-400">-</div>
            <div className="text-sm text-surface-400">Grade</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Hành động nhanh</h2>
          <div className="flex gap-4">
            <Link 
              href="/journal/write"
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors"
            >
              + Viết nhật ký mới
            </Link>
            <Link 
              href="/journal/habits"
              className="px-6 py-3 rounded-xl glass hover:bg-surface-700 text-white font-medium transition-colors"
            >
              Check thói quen
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
