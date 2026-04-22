'use client'

import { useState } from 'react'
import Link from 'next/link'
import { getAllGames, getGamesByCategory, getCategoryLabel, ALL_CATEGORIES, type GameCategory, IMPLEMENTED_GAMES } from '@/lib/arcade/registry'

export default function GamesListPage() {
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'all'>('all')

  const games = (activeCategory === 'all'
    ? getAllGames()
    : getGamesByCategory(activeCategory)
  ).filter(g => IMPLEMENTED_GAMES.includes(g.slug))

  return (
    <div className="dark min-h-[calc(100vh-4rem)] bg-surface-950 text-white">
      <div className="max-w-6xl mx-auto space-y-8 px-6 py-12">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold j-heading">🎮 Trade Arcade</h1>
            <p className="text-surface-400 font-medium">{games.length} game có sẵn cho phi công</p>
          </div>
          <Link
            href="/arcade"
            className="px-6 py-2 rounded-full border border-surface-700 text-surface-400 hover:text-white hover:border-surface-500 transition-all text-sm font-bold uppercase tracking-widest"
          >
            ← Quay lại
          </Link>
        </div>
  
        {/* Category Tabs */}
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              activeCategory === 'all'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20'
                : 'bg-surface-900 text-surface-400 hover:text-white border border-surface-800'
            }`}
          >
            🎯 Tất cả
          </button>
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeCategory === cat
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20'
                  : 'bg-surface-900 text-surface-400 hover:text-white border border-surface-800'
              }`}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </div>
  
        {/* Game Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map(game => (
            <Link
              key={game.slug}
              href={`/arcade/games/${game.slug}`}
              className="glass rounded-2xl p-6 hover:border-purple-500/50 transition-all group flex flex-col h-full bg-surface-900/50 border-surface-800"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl group-hover:scale-110 transition-transform">{game.emoji}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold group-hover:text-purple-400 transition-colors truncate j-heading">
                    {game.nameVi}
                  </h3>
                  <p className="text-xs text-surface-500 truncate font-medium">{game.name}</p>
                </div>
              </div>
              <p className="text-sm text-surface-400 line-clamp-2 mb-6 flex-1 leading-relaxed">
                {game.description}
              </p>
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter border ${
                  game.difficulty === 'easy' ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' :
                  game.difficulty === 'medium' ? 'text-amber-400 bg-amber-400/10 border-amber-400/20' :
                  'text-red-400 bg-red-400/10 border-red-400/20'
                }`}>
                  {game.difficulty === 'easy' ? 'Dễ' : game.difficulty === 'medium' ? 'Trung bình' : 'Khó'}
                </span>
                <span className="text-xs text-emerald-400 font-bold">
                  +{game.xpRange[0]}-{game.xpRange[1]} XP
                </span>
                <div className="ml-auto text-[10px] text-surface-500 font-bold uppercase tracking-widest">
                  {game.rounds} Vòng
                </div>
              </div>
            </Link>
          ))}
        </div>
  
        {games.length === 0 && (
          <div className="text-center py-24 glass rounded-3xl border-dashed border-2 border-surface-800">
            <div className="text-4xl mb-4 opacity-20">🎮</div>
            <p className="text-surface-500 font-medium">Chưa có game nào trong danh mục này.</p>
          </div>
        )}
      </div>
    </div>
  )
}
