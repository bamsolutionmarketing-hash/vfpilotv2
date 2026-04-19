'use client'

import Link from 'next/link'
import { getAllGames, getCategoryLabel } from '@/lib/arcade/registry'
import { getUserStats, getTodayXP, getRemainingXP } from '@/lib/arcade/progression'
import { Zap, Target, TrendingUp, Award } from 'lucide-react'

export default function ArcadeHomePage() {
  // Mock user - in real app would come from auth
  const userId = 'demo-user'
  const stats = getUserStats(userId)
  const todayXP = getTodayXP()
  const remainingXP = getRemainingXP()
  
  const games = getAllGames()
  const unlockedGames = games.length
  const totalGames = games.length

  // Calculate level from XP (simplified)
  const level = Math.floor(stats.totalXP / 100) + 1
  const xpToNext = ((level) * 100) - stats.totalXP

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero Stats */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">🎮 Trade Arcade</h1>
          <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm font-bold rounded-full">
            Level {level}
          </span>
        </div>
        
        {/* XP Progress */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-surface-400">XP hôm nay: {todayXP}/50</span>
            <span className="text-surface-400">Còn: {remainingXP}</span>
          </div>
          <div className="h-3 bg-surface-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              style={{ width: `${(todayXP / 50) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass rounded-xl p-3 text-center">
            <Zap size={20} className="mx-auto mb-2 text-amber-400" />
            <div className="text-xl font-bold">{stats.totalGames}</div>
            <div className="text-xs text-surface-400">Game đã chơi</div>
          </div>
          <div className="glass rounded-xl p-3 text-center">
            <Target size={20} className="mx-auto mb-2 text-emerald-400" />
            <div className="text-xl font-bold">{unlockedGames}/{totalGames}</div>
            <div className="text-xs text-surface-400">Game mở khóa</div>
          </div>
          <div className="glass rounded-xl p-3 text-center">
            <TrendingUp size={20} className="mx-auto mb-2 text-blue-400" />
            <div className="text-xl font-bold">{stats.averageAccuracy}%</div>
            <div className="text-xs text-surface-400">Chính xác TB</div>
          </div>
          <div className="glass rounded-xl p-3 text-center">
            <Award size={20} className="mx-auto mb-2 text-purple-400" />
            <div className="text-xl font-bold">{stats.totalXP}</div>
            <div className="text-xs text-surface-400">Tổng XP</div>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div>
        <h2 className="text-lg font-bold mb-4">Danh mục game</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {['platformer', 'arcade', 'rhythm'].map((cat) => (
            <Link
              key={cat}
              href={`/arcade/games?category=${cat}`}
              className="glass rounded-xl p-4 hover:border-purple-500/30 transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">
                  {cat === 'platformer' ? '🎮' : cat === 'arcade' ? '🕹️' : '🎵'}
                </span>
                <span className="text-xs text-surface-500 group-hover:text-purple-400">
                  {games.filter(g => g.category === cat).length} games →
                </span>
              </div>
              <h3 className="font-bold text-surface-200">{getCategoryLabel(cat as any)}</h3>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Games */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Game nổi bật</h2>
          <Link href="/arcade/games" className="text-sm text-purple-400 hover:text-purple-300">
            Xem tất cả →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {games.slice(0, 4).map((game) => (
            <Link
              key={game.slug}
              href={`/arcade/games/${game.slug}`}
              className="glass rounded-xl p-4 hover:border-purple-500/30 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{game.emoji}</span>
                  <div>
                    <h3 className="font-bold">{game.nameVi}</h3>
                    <p className="text-xs text-surface-400">{game.description.slice(0, 50)}...</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  game.difficulty === 'easy' ? 'bg-emerald-500/20 text-emerald-400' :
                  game.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {game.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-3 text-xs text-surface-500">
                <span>+{game.xpRange[0]}-{game.xpRange[1]} XP</span>
                <span>{game.rounds} vòng</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Mini Leaderboard */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">🏆 Bảng xếp hạng</h2>
          <Link href="/arcade/leaderboard" className="text-sm text-purple-400 hover:text-purple-300">
            Xem đầy đủ →
          </Link>
        </div>
        <div className="space-y-2">
          {[
            { rank: 1, name: 'TraderPro', score: 2450 },
            { rank: 2, name: 'CryptoKing', score: 2180 },
            { rank: 3, name: 'You', score: stats.totalXP, isMe: true },
          ].map((p) => (
            <div 
              key={p.rank}
              className={`flex items-center justify-between p-3 rounded-lg ${
                p.isMe ? 'bg-purple-500/10 border border-purple-500/30' : 'bg-surface-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  p.rank === 1 ? 'bg-amber-500 text-black' :
                  p.rank === 2 ? 'bg-surface-600 text-white' :
                  'bg-surface-700 text-surface-400'
                }`}>
                  {p.rank}
                </span>
                <span className={`font-medium ${p.isMe ? 'text-purple-400' : 'text-surface-200'}`}>
                  {p.name}
                </span>
              </div>
              <span className="font-mono font-bold">{p.score} XP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
