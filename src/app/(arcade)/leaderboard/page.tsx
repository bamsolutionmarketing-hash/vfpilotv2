'use client'

import { useMemo } from 'react'
import { getLeaderboard } from '@/lib/arcade/progression'
import { Trophy, Medal, Award } from 'lucide-react'

export default function LeaderboardPage() {
  // Mock leaderboard data
  const leaderboard = useMemo(() => {
    return [
      { rank: 1, name: 'DiamondHand', score: 5250, games: 142, accuracy: 89 },
      { rank: 2, name: 'CryptoWhale', score: 4890, games: 128, accuracy: 87 },
      { rank: 3, name: 'TradingNinja', score: 4560, games: 115, accuracy: 85 },
      { rank: 4, name: 'MoonShot', score: 4230, games: 98, accuracy: 82 },
      { rank: 5, name: 'ChartMaster', score: 3890, games: 95, accuracy: 80 },
      { rank: 6, name: 'PipHunter', score: 3540, games: 88, accuracy: 78 },
      { rank: 7, name: 'RiskManager', score: 3210, games: 76, accuracy: 76 },
      { rank: 8, name: 'TrendRider', score: 2980, games: 72, accuracy: 74 },
      { rank: 9, name: 'FibKing', score: 2750, games: 68, accuracy: 72 },
      { rank: 10, name: 'You', score: 1250, games: 45, accuracy: 68, isMe: true },
    ]
  }, [])

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">🏆 Bảng xếp hạng</h1>
        <p className="text-sm text-surface-400">Top 10 traders trong Trade Arcade</p>
      </div>

      {/* Top 3 Podium */}
      <div className="flex items-end justify-center gap-4 mb-8">
        {[2, 1, 3].map((rank) => {
          const player = leaderboard.find(p => p.rank === rank)
          if (!player) return null
          
          const height = rank === 1 ? 'h-32' : rank === 2 ? 'h-24' : 'h-20'
          const color = rank === 1 ? 'bg-amber-500' : rank === 2 ? 'bg-surface-400' : 'bg-amber-700'
          
          return (
            <div key={rank} className="flex flex-col items-center">
              <div className={`w-16 ${height} ${color} rounded-t-xl flex items-center justify-center mb-2`}>
                <span className="text-2xl font-bold text-black">
                  {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
                </span>
              </div>
              <div className="text-center">
                <div className="font-bold text-sm">{player.name}</div>
                <div className="text-xs text-surface-400">{player.score} XP</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Full List */}
      <div className="glass rounded-xl overflow-hidden">
        {leaderboard.map((player) => (
          <div 
            key={player.rank}
            className={`flex items-center justify-between p-4 border-b border-surface-800 last:border-0 ${
              player.isMe ? 'bg-purple-500/10' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                player.rank === 1 ? 'bg-amber-500 text-black' :
                player.rank === 2 ? 'bg-surface-400 text-black' :
                player.rank === 3 ? 'bg-amber-700 text-white' :
                'bg-surface-800 text-surface-400'
              }`}>
                {player.rank}
              </div>
              <div>
                <div className={`font-medium ${player.isMe ? 'text-purple-400' : 'text-surface-200'}`}>
                  {player.name}
                </div>
                <div className="text-xs text-surface-500">
                  {player.games} games · {player.accuracy}% accuracy
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold font-mono">{player.score.toLocaleString()}</div>
              <div className="text-xs text-surface-500">XP</div>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass rounded-xl p-4 text-center">
          <Trophy size={20} className="mx-auto mb-2 text-amber-400" />
          <div className="text-xl font-bold">1,250</div>
          <div className="text-xs text-surface-400">XP của bạn</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <Medal size={20} className="mx-auto mb-2 text-surface-400" />
          <div className="text-xl font-bold">#10</div>
          <div className="text-xs text-surface-400">Xếp hạng</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <Award size={20} className="mx-auto mb-2 text-purple-400" />
          <div className="text-xl font-bold">45</div>
          <div className="text-xs text-surface-400">Games</div>
        </div>
      </div>
    </div>
  )
}
