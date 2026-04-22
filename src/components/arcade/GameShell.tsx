'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Trophy, 
  Zap, 
  ChevronRight, 
  ArrowLeft, 
  RotateCcw, 
  LayoutGrid,
  Sparkles,
  Target,
  Flame,
  Star
} from 'lucide-react'
import { GameConfig, getHighScore } from '@/lib/arcade/registry'
import { recordGameScore } from '@/lib/arcade/progression'
import TradingHUD from './TradingHUD'
import { triggerFeedback } from '@/lib/arcade/feedback'

type Phase = 'splash' | 'playing' | 'results'

interface GameShellProps {
  gameConfig: GameConfig
  userId: string
  children: (props: {
    onScore: (points: number) => void
    onComplete: (finalScore: number) => void
    isPaused: boolean
  }) => React.ReactNode
}

export default function GameShell({ gameConfig, userId, children }: GameShellProps) {
  const [phase, setPhase] = useState<Phase>('splash')
  const [score, setScore] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [results, setResults] = useState<{
    finalScore: number
    total: number
    xpEarned: number
    capped: boolean
    accuracy: number
  } | null>(null)

  const highScore = getHighScore(userId, gameConfig.slug)

  const handleStart = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setIsPaused(false)
  }, [])

  const handleScore = useCallback((points: number) => {
    setScore(prev => prev + points)
  }, [])

  const handleComplete = useCallback((finalScore: number) => {
    const total = gameConfig.rounds * 100
    const accuracy = Math.round((finalScore / total) * 100)
    
    const result = recordGameScore(
      userId,
      gameConfig.slug,
      finalScore,
      total,
      gameConfig.xpRange[1],
      accuracy
    )

    setResults({
      finalScore,
      total,
      xpEarned: result.xpEarned,
      capped: result.capped,
      accuracy,
    })
    setPhase('results')
    
    triggerFeedback('perfect')
  }, [gameConfig, userId])

  const handlePause = useCallback(() => {
    setIsPaused(true)
  }, [])

  const handleResume = useCallback(() => {
    setIsPaused(false)
  }, [])

  // ── Splash Screen ──────────────────────────────────────────────────────────
  if (phase === 'splash') {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-emerald-500/5 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white rounded-full blur-[100px] opacity-40" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="max-w-md w-full relative z-10 space-y-10"
        >
          <div className="text-center space-y-6">
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="text-8xl drop-shadow-2xl"
            >
              {gameConfig.emoji}
            </motion.div>
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none uppercase italic">
                {gameConfig.nameVi}
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                {gameConfig.name}
              </p>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed bg-white/50 backdrop-blur-sm p-6 rounded-3xl border border-white">
              {gameConfig.description}
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 space-y-4 shadow-xl shadow-slate-200/50 border border-slate-100">
            <StatRow label="Danh mục" value={gameConfig.category} icon={LayoutGrid} color="text-slate-400" />
            <StatRow 
              label="Độ khó" 
              value={gameConfig.difficulty === 'easy' ? 'Dễ' : gameConfig.difficulty === 'medium' ? 'Trung bình' : 'Khó'} 
              icon={Target}
              color={gameConfig.difficulty === 'easy' ? 'text-emerald-500' : gameConfig.difficulty === 'medium' ? 'text-amber-500' : 'text-red-500'}
            />
            <StatRow label="XP Thưởng" value={`${gameConfig.xpRange[0]}-${gameConfig.xpRange[1]} XP`} icon={Zap} color="text-yellow-500" />
            <StatRow label="Vòng chơi" value={`${gameConfig.rounds}`} icon={RotateCcw} color="text-blue-500" />
            
            {highScore && (
              <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <Star size={14} className="text-amber-400" /> High Score
                </div>
                <div className="text-xl font-black text-amber-500">{highScore.score}<span className="text-slate-300 text-sm">/{highScore.total}</span></div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={handleStart}
              className="group relative w-full py-5 bg-slate-900 text-white font-black rounded-2xl transition-all shadow-2xl shadow-slate-900/20 hover:scale-[1.02] active:scale-95 uppercase tracking-widest overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center justify-center gap-3">
                Bắt đầu nhiệm vụ <ChevronRight size={18} />
              </span>
            </button>
            <Link
              href="/arcade/games"
              className="flex items-center justify-center gap-2 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft size={14} /> Trở về Archive
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  // ── Playing Screen ───────────────────────────────────────────────────────
  if (phase === 'playing') {
    const gamesWithoutHUD = ['dead-cat-bounce', 'short-squeeze-jumper', 'trend-rider', 'candle-match', 'margin-sweeper']
    const hideHUD = gamesWithoutHUD.includes(gameConfig.slug)
    
    return (
      <div className="h-[calc(100vh-4rem)] bg-slate-900 relative overflow-hidden">
        {hideHUD ? (
          children({ onScore: handleScore, onComplete: handleComplete, isPaused })
        ) : (
          <TradingHUD
            symbol={gameConfig.slug.toUpperCase()}
            timeframe="H1"
            balance={10000 + score * 10}
            score={score}
            onBuy={() => handleScore(10)}
            onSell={() => handleScore(10)}
            onHold={() => handleScore(5)}
            onPause={handlePause}
            onResume={handleResume}
            onSettings={() => {}}
            isPaused={isPaused}
          >
            {children({ onScore: handleScore, onComplete: handleComplete, isPaused })}
          </TradingHUD>
        )}
      </div>
    )
  }

  // ── Results Screen ───────────────────────────────────────────────────────
  if (phase === 'results' && results) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 relative overflow-hidden">
        {/* Result Background Effects */}
        <AnimatePresence>
          {results.accuracy >= 80 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-emerald-500/5 animate-pulse"
            />
          )}
        </AnimatePresence>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full relative z-10 space-y-8 text-center"
        >
          <div className="space-y-4">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className="text-9xl mb-4"
            >
              {results.accuracy >= 80 ? '🏆' : results.accuracy >= 50 ? '⭐' : '👍'}
            </motion.div>
            
            <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none uppercase italic">
              {results.accuracy >= 80 ? 'Xuất sắc!' : 
               results.accuracy >= 50 ? 'Tốt lắm!' : 'Cố gắng hơn nhé!'}
            </h2>
          </div>

          <div className="bg-white rounded-[3rem] p-10 space-y-8 shadow-2xl shadow-slate-200/50 border border-slate-100">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Điểm số</div>
                <div className="text-4xl font-black text-slate-900 leading-none">
                  {results.finalScore}<span className="text-slate-200">/</span>{results.total}
                </div>
              </div>
              
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Chính xác</div>
                <div className={`text-4xl font-black leading-none ${
                  results.accuracy >= 80 ? 'text-emerald-500' :
                  results.accuracy >= 50 ? 'text-amber-500' : 'text-slate-400'
                }`}>
                  {results.accuracy}%
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-50">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">XP nhận được</div>
              <div className="text-5xl font-black text-emerald-500 drop-shadow-sm flex items-center justify-center gap-3">
                <Sparkles size={32} className="text-yellow-400" />
                +{results.xpEarned} XP
              </div>
              {results.capped && (
                <div className="mt-4 px-4 py-1.5 rounded-full bg-amber-50 text-amber-600 text-[9px] font-black uppercase tracking-widest inline-block border border-amber-100">
                  Daily XP Limit Reached
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={handleStart}
              className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl transition-all shadow-xl shadow-slate-900/20 hover:scale-[1.02] active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3"
            >
              <RotateCcw size={18} /> Chơi lại
            </button>
            <Link
              href="/arcade/games"
              className="w-full py-4 bg-white border border-slate-100 text-slate-600 font-black rounded-2xl transition-all hover:bg-slate-50 flex items-center justify-center uppercase tracking-widest text-[10px]"
            >
              Archive Game khác
            </Link>
          </div>

          <div className="pt-4">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">
              Combat Record: {gameConfig.nameVi}
            </p>
          </div>
        </motion.div>
      </div>
    )
  }

  return null
}

function StatRow({ label, value, icon: Icon, color }: { label: string; value: string; icon: any; color: string }) {
  return (
    <div className="flex items-center justify-between group">
      <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
        <Icon size={14} className="group-hover:scale-110 transition-transform" /> {label}
      </div>
      <div className={`text-sm font-black uppercase ${color}`}>{value}</div>
    </div>
  )
}
