'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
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

  const handleSettings = useCallback(() => {
    // Settings modal would open here
    console.log('Settings clicked')
  }, [])

  // ── Splash Screen ──────────────────────────────────────────────────────────
  if (phase === 'splash') {
    return (
      <div className="dark min-h-[calc(100vh-4rem)] bg-surface-950 text-white p-6">
        <div className="max-w-md mx-auto space-y-6 py-8">
          <div className="text-center space-y-4">
            <div className="text-6xl">{gameConfig.emoji}</div>
            <h1 className="text-3xl font-extrabold text-white j-heading">{gameConfig.nameVi}</h1>
            <p className="text-surface-400 text-sm font-medium">{gameConfig.name}</p>
            <p className="text-surface-300 text-sm leading-relaxed">
              {gameConfig.description}
            </p>
          </div>
  
          <div className="glass rounded-2xl p-6 space-y-3 bg-surface-900/50 border-surface-800">
            <div className="flex justify-between text-sm">
              <span className="text-surface-400 font-medium">Danh mục</span>
              <span className="font-bold text-white">{gameConfig.category}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-surface-400 font-medium">Độ khó</span>
              <span className={`font-bold ${
                gameConfig.difficulty === 'easy' ? 'text-emerald-400' :
                gameConfig.difficulty === 'medium' ? 'text-amber-400' : 'text-red-400'
              }`}>
                {gameConfig.difficulty === 'easy' ? 'Dễ' : 
                 gameConfig.difficulty === 'medium' ? 'Trung bình' : 'Khó'}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-surface-400 font-medium">XP thưởng</span>
              <span className="font-bold text-emerald-400">{gameConfig.xpRange[0]}-{gameConfig.xpRange[1]}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-surface-400 font-medium">Vòng chơi</span>
              <span className="font-bold text-white">{gameConfig.rounds}</span>
            </div>
            {highScore && (
              <div className="flex justify-between text-sm border-t border-surface-700 pt-3 mt-3">
                <span className="text-surface-400 font-medium">Điểm cao nhất</span>
                <span className="font-bold text-amber-400">{highScore.score}/{highScore.total}</span>
              </div>
            )}
          </div>
  
          <div className="space-y-3">
            <button
              onClick={handleStart}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl transition-all shadow-lg shadow-emerald-900/20 active:scale-95 uppercase tracking-widest"
            >
              BẮT ĐẦU →
            </button>
            <Link
              href="/arcade/games"
              className="block w-full py-4 border border-surface-700 text-surface-400 hover:text-white hover:bg-surface-800 font-bold rounded-2xl text-center transition-all uppercase tracking-widest"
            >
              ← Quay lại
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // ── Playing Screen ───────────────────────────────────────────────────────
  if (phase === 'playing') {
    // Hide TradingHUD for games that have their own interface
    const gamesWithoutHUD = ['dead-cat-bounce', 'short-squeeze-jumper', 'trend-rider', 'candle-match', 'margin-sweeper']
    const hideHUD = gamesWithoutHUD.includes(gameConfig.slug)
    
    if (hideHUD) {
      return (
        <div className="dark h-[calc(100vh-4rem)] bg-surface-950 relative overflow-hidden">
          {children({ onScore: handleScore, onComplete: handleComplete, isPaused })}
        </div>
      )
    }
    
    return (
      <div className="dark h-[calc(100vh-4rem)] bg-surface-950">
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
          onSettings={handleSettings}
          isPaused={isPaused}
        >
          {children({ onScore: handleScore, onComplete: handleComplete, isPaused })}
        </TradingHUD>
      </div>
    )
  }

  // ── Results Screen ───────────────────────────────────────────────────────
  if (phase === 'results' && results) {
    return (
      <div className="dark min-h-[calc(100vh-4rem)] bg-surface-950 text-white p-6">
        <div className="max-w-md mx-auto space-y-6 py-8 text-center">
          <div className="text-6xl mb-4">{results.accuracy >= 80 ? '🏆' : results.accuracy >= 50 ? '⭐' : '👍'}</div>
          
          <h2 className="text-3xl font-extrabold j-heading">
            {results.accuracy >= 80 ? 'Xuất sắc!' : 
             results.accuracy >= 50 ? 'Tốt lắm!' : 'Cố gắng hơn nhé!'}
          </h2>
  
          <div className="glass rounded-2xl p-8 space-y-6 bg-surface-900/50 border-surface-800">
            <div>
              <div className="text-xs text-surface-400 font-bold uppercase tracking-widest mb-1">Điểm số</div>
              <div className="text-4xl font-black text-white">
                {results.finalScore}<span className="text-surface-600">/</span>{results.total}
              </div>
            </div>
            
            <div>
              <div className="text-xs text-surface-400 font-bold uppercase tracking-widest mb-1">Chính xác</div>
              <div className={`text-2xl font-black ${
                results.accuracy >= 80 ? 'text-emerald-400' :
                results.accuracy >= 50 ? 'text-amber-400' : 'text-surface-400'
              }`}>
                {results.accuracy}%
              </div>
            </div>
  
            <div className="border-t border-surface-800 pt-6">
              <div className="text-xs text-surface-400 font-bold uppercase tracking-widest mb-1">XP nhận được</div>
              <div className="text-3xl font-black text-emerald-400">
                +{results.xpEarned} XP
              </div>
              {results.capped && (
                <div className="text-[10px] text-amber-500 font-bold mt-2 uppercase tracking-widest">
                  (Đã đạt giới hạn XP hôm nay)
                </div>
              )}
            </div>
          </div>
  
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleStart}
              className="py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl transition-all shadow-lg shadow-emerald-900/20 active:scale-95 uppercase tracking-widest"
            >
              Chơi lại
            </button>
            <Link
              href="/arcade/games"
              className="py-4 bg-surface-800 hover:bg-surface-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center uppercase tracking-widest"
            >
              Game khác
            </Link>
          </div>
  
          {/* Share card placeholder */}
          <div className="glass rounded-2xl p-6 text-center bg-surface-900/30 border-surface-800/50">
            <div className="text-[10px] text-surface-500 font-black uppercase tracking-[0.2em] mb-3">Thành tích chiến dịch</div>
            <div className="text-sm font-medium text-surface-200">
              {gameConfig.nameVi}: Đạt {results.finalScore} điểm!
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
