'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { 
  getAllGames, 
  getGamesByCategory, 
  ALL_CATEGORIES, 
  getCategoryLabel,
  GameCategory,
  IMPLEMENTED_GAMES 
} from '@/lib/arcade/registry'
import { getHighScore } from '@/lib/arcade/registry'
import { Lock } from 'lucide-react'

const CATEGORY_EMOJI: Record<GameCategory, string> = {
  platformer: '🎮',
  arcade: '🕹️',
  tycoon: '🏭',
  rpg: '⚔️',
  rhythm: '🎵',
}

export default function GamesListPage() {
  const searchParams = useSearchParams()
  const initialCat = searchParams.get('category') as GameCategory | null
  
  const [activeCat, setActiveCat] = useState<GameCategory | 'all'>(initialCat || 'all')
  const [userLevel, setUserLevel] = useState(1) // Mock - would come from auth/gamification

  const games = useMemo(() => {
    const allGames = activeCat === 'all' ? getAllGames() : getGamesByCategory(activeCat)
    return allGames.filter(g => IMPLEMENTED_GAMES.includes(g.slug))
  }, [activeCat])

  // Mock user ID
  const userId = 'demo-user'

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">🎯 Tất cả game</h1>
        <span className="text-sm text-surface-300">
          {games.length} game
        </span>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setActiveCat('all')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
            activeCat === 'all' 
              ? 'bg-purple-500 text-white' 
              : 'bg-surface-800 text-surface-400 hover:text-white'
          }`}
        >
          Tất cả
        </button>
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
              activeCat === cat 
                ? 'bg-purple-500 text-white' 
                : 'bg-surface-800 text-surface-300 hover:text-white'
            }`}
          >
            {CATEGORY_EMOJI[cat]} {getCategoryLabel(cat).split(' ')[1]}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {games.map((game) => {
          const isLocked = game.requiresLevel > userLevel
          const highScore = !isLocked ? getHighScore(userId, game.slug) : null

          return (
            <Link
              key={game.slug}
              href={isLocked ? '#' : `/arcade/games/${game.slug}`}
              onClick={(e) => isLocked && e.preventDefault()}
              className={`glass rounded-xl p-4 transition-all ${
                isLocked 
                  ? 'opacity-60 cursor-not-allowed' 
                  : 'hover:border-purple-500/30 hover:scale-[1.02]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{game.emoji}</span>
                  <div>
                    <h3 className="font-bold text-white flex items-center gap-2">
                      {game.nameVi}
                      {isLocked && <Lock size={14} className="text-surface-400" />}
                    </h3>
                    <p className="text-xs text-surface-200">{game.name}</p>
                    <p className="text-xs text-surface-300 mt-1 line-clamp-1">
                      {game.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-800">
                <div className="flex items-center gap-3 text-xs">
                  <span className={`px-2 py-0.5 rounded font-bold ${
                    game.difficulty === 'easy' ? 'bg-emerald-500/20 text-emerald-400' :
                    game.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {game.difficulty === 'easy' ? 'Dễ' : 
                     game.difficulty === 'medium' ? 'TB' : 'Khó'}
                  </span>
                  <span className="text-emerald-400 font-bold">
                    +{game.xpRange[0]}-{game.xpRange[1]} XP
                  </span>
                  <span className="text-surface-400">{game.rounds} vòng</span>
                </div>

                {highScore && (
                  <div className="text-xs text-amber-400 font-bold">
                    🏆 {highScore.score}/{highScore.total}
                  </div>
                )}
              </div>

              {isLocked && (
                <div className="mt-3 text-xs text-surface-400">
                  Yêu cầu Level {game.requiresLevel}
                </div>
              )}
            </Link>
          )
        })}
      </div>

      {games.length === 0 && (
        <div className="text-center py-12 text-surface-500">
          Không tìm thấy game nào.
        </div>
      )}
    </div>
  )
}
