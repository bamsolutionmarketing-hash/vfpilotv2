import Link from 'next/link'

export default function ArcadePage() {
  return (
    <main className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Trade Arcade</h1>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 glass rounded-xl">
            <span className="text-surface-400">Level:</span>
            <span className="ml-2 font-bold text-purple-400">1</span>
          </div>
          <div className="px-4 py-2 glass rounded-xl">
            <span className="text-surface-400">Streak:</span>
            <span className="ml-2 font-bold text-orange-400">0 🔥</span>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Link href="/arcade/games" className="glass rounded-2xl p-6 card-hover">
          <div className="text-3xl mb-3">🎮</div>
          <h3 className="text-lg font-semibold mb-2">20 Games</h3>
          <p className="text-sm text-surface-400">Platformers, Rhythm, Tycoon, RPG</p>
        </Link>
        
        <Link href="/arcade/predict" className="glass rounded-2xl p-6 card-hover">
          <div className="text-3xl mb-3">📈</div>
          <h3 className="text-lg font-semibold mb-2">Dự đoán giá</h3>
          <p className="text-sm text-surface-400">BTC, ETH, XAU, Forex hàng ngày</p>
        </Link>
        
        <Link href="/arcade/board" className="glass rounded-2xl p-6 card-hover">
          <div className="text-3xl mb-3">🏆</div>
          <h3 className="text-lg font-semibold mb-2">Bảng xếp hạng</h3>
          <p className="text-sm text-surface-400">Top predictors & game masters</p>
        </Link>
      </div>

      {/* Daily Missions */}
      <div className="glass rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4">Nhiệm vụ hôm nay</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-800/50">
            <span className="flex items-center gap-3">
              <span className="text-xl">📝</span>
              Viết nhật ký
            </span>
            <span className="text-yellow-400">+20 XP</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-800/50">
            <span className="flex items-center gap-3">
              <span className="text-xl">✅</span>
              Check thói quen
            </span>
            <span className="text-yellow-400">+5 XP</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-800/50">
            <span className="flex items-center gap-3">
              <span className="text-xl">🎮</span>
              Chơi 1 game
            </span>
            <span className="text-yellow-400">+10 XP</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-800/50">
            <span className="flex items-center gap-3">
              <span className="text-xl">📊</span>
              Dự đoán giá
            </span>
            <span className="text-yellow-400">+20 XP</span>
          </div>
        </div>
      </div>
    </main>
  )
}
