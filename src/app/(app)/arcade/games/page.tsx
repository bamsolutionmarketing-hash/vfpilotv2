'use client'

import { useState } from 'react'
import Link from 'next/link'
import { getAllGames, getGamesByCategory, getCategoryLabel, ALL_CATEGORIES, type GameCategory } from '@/lib/arcade/registry'

export default function GamesListPage() {
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'all'>('all')

  const games = activeCategory === 'all'
    ? getAllGames()
    : getGamesByCategory(activeCategory)

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">🎮 Danh sách Game</h1>
          <p className="text-surface-400 text-sm">{games.length} game có sẵn</p>
        </div>
        <Link
          href="/arcade"
          className="text-sm text-surface-400 hover:text-white transition-colors"
        >
          ← Quay lại
        </Link>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
            activeCategory === 'all'
              ? 'bg-purple-500 text-white'
              : 'bg-surface-800 text-surface-400 hover:text-white'
          }`}
        >
          🎯 Tất cả
        </button>
        {ALL_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-purple-500 text-white'
                : 'bg-surface-800 text-surface-400 hover:text-white'
            }`}
          >
            {getCategoryLabel(cat)}
          </button>
        ))}
      </div>

      {/* Game Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {games.map(game => (
          <Link
            key={game.slug}
            href={`/arcade/games/${game.slug}`}
            className="glass rounded-xl p-4 hover:border-purple-500/30 transition-all group"
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">{game.emoji}</div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold group-hover:text-purple-300 transition-colors truncate">
                  {game.nameVi}
                </h3>
                <p className="text-xs text-surface-500 truncate">{game.name}</p>
              </div>
            </div>
            <p className="text-xs text-surface-400 mt-2 line-clamp-2">{game.description}</p>
            <div className="flex items-center gap-2 mt-3">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                game.difficulty === 'easy' ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' :
                game.difficulty === 'medium' ? 'text-amber-400 bg-amber-400/10 border-amber-400/20' :
                'text-red-400 bg-red-400/10 border-red-400/20'
              }`}>
                {game.difficulty === 'easy' ? 'Dễ' : game.difficulty === 'medium' ? 'TB' : 'Khó'}
              </span>
              <span className="text-[10px] text-emerald-400 font-bold">
                +{game.xpRange[0]}-{game.xpRange[1]} XP
              </span>
              <span className="text-[10px] text-surface-500">
                {game.rounds} vòng
              </span>
            </div>
          </Link>
        ))}
      </div>

      {games.length === 0 && (
        <div className="text-center py-12 text-surface-500">
          Chưa có game nào trong danh mục này.
        </div>
      )}
    </div>
  )
}
