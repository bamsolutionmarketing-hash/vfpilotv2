'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Gamepad2, 
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react'
import { getAllGames, getGamesByCategory, getCategoryLabel, ALL_CATEGORIES, type GameCategory, IMPLEMENTED_GAMES } from '@/lib/arcade/registry'

export default function GamesListPage() {
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'all'>('all')

  const games = (activeCategory === 'all'
    ? getAllGames()
    : getGamesByCategory(activeCategory)
  ).filter(g => IMPLEMENTED_GAMES.includes(g.slug))

  return (
    <div className="min-h-screen bg-[#fafafa] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <Link 
              href="/arcade"
              className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft size={14} /> Back to Hub
            </Link>
            <h1 className="text-4xl lg:text-6xl font-black text-slate-900 tracking-tighter uppercase italic">
              Game <span className="text-purple-600">Archive</span>
            </h1>
            <p className="text-slate-500 font-medium">
              Explore {games.length} tactical training modules designed to sharpen your reflexes.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto no-scrollbar max-w-full">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCategory === 'all' ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              🎯 Tất cả
            </button>
            {ALL_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === cat ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {games.map((game, idx) => (
              <motion.div
                key={game.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
              >
                <Link
                  href={`/arcade/games/${game.slug}`}
                  className="group relative block bg-white border border-slate-100 rounded-[2.5rem] p-10 hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-2 transition-all duration-500"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                      {game.emoji}
                    </div>
                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      game.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-600' :
                      game.difficulty === 'medium' ? 'bg-amber-50 text-amber-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {game.difficulty === 'easy' ? 'Dễ' : game.difficulty === 'medium' ? 'Trung bình' : 'Khó'}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight uppercase italic">
                        {game.nameVi}
                      </h3>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {game.name}
                      </p>
                    </div>
                    <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed">
                      {game.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap size={14} className="text-yellow-500" />
                      <span className="text-xs font-black text-slate-900">
                        +{game.xpRange[0]}-{game.xpRange[1]} XP
                      </span>
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-purple-600 transition-colors flex items-center gap-1">
                      Start Session <ChevronRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {games.length === 0 && (
          <div className="flex flex-col items-center justify-center py-40 bg-white rounded-[3rem] border border-slate-100 border-dashed space-y-4 text-slate-300">
            <Gamepad2 size={64} className="opacity-20" />
            <p className="font-black uppercase tracking-widest text-sm">No Missions Available</p>
          </div>
        )}

      </main>
    </div>
  )
}
