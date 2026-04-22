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
      <div className="max-w-md mx-auto space-y-6 py-8">
        <div className="text-center space-y-4">
          <div className="text-6xl">{gameConfig.emoji}</div>
          <h1 className="text-2xl font-extrabold">{gameConfig.nameVi}</h1>
          <p className="text-surface-400 text-sm">{gameConfig.name}</p>
          <p className="text-surface-400 text-sm leading-relaxed">
            {gameConfig.description}
          </p>
        </div>

        <div className="glass rounded-xl p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-surface-400">Danh mục</span>
            <span className="font-medium">{gameConfig.category}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-surface-400">Độ khó</span>
            <span className={`font-medium ${
              gameConfig.difficulty === 'easy' ? 'text-emerald-400' :
              gameConfig.difficulty === 'medium' ? 'text-amber-400' : 'text-red-400'
            }`}>
              {gameConfig.difficulty === 'easy' ? 'Dễ' : 
               gameConfig.difficulty === 'medium' ? 'Trung bình' : 'Khó'}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-surface-400">XP thưởng</span>
            <span className="font-medium text-emerald-400">{gameConfig.xpRange[0]}-{gameConfig.xpRange[1]}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-surface-400">Vòng chơi</span>
            <span className="font-medium">{gameConfig.rounds}</span>
          </div>
          {highScore && (
            <div className="flex justify-between text-sm border-t border-surface-700 pt-2 mt-2">
              <span className="text-surface-400">Điểm cao nhất</span>
              <span className="font-medium text-amber-400">{highScore.score}/{highScore.total}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <button
            onClick={handleStart}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors"
          >
            BẮT ĐẦU →
          </button>
          <Link
            href="/arcade/games"
            className="block w-full py-3 border border-surface-600 text-surface-400 hover:text-white font-medium rounded-xl text-center transition-colors"
          >
            ← Quay lại
          </Link>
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
        <div className="h-[calc(100vh-8rem)] relative">
          {children({ onScore: handleScore, onComplete: handleComplete, isPaused })}
        </div>
      )
    }
    
    return (
      <div className="h-[calc(100vh-8rem)]">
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
      <div className="max-w-md mx-auto space-y-6 py-8 text-center">
        <div className="text-6xl">{results.accuracy >= 80 ? '🏆' : results.accuracy >= 50 ? '⭐' : '👍'}</div>
        
        <h2 className="text-2xl font-extrabold">
          {results.accuracy >= 80 ? 'Xuất sắc!' : 
           results.accuracy >= 50 ? 'Tốt lắm!' : 'Cố gắng hơn nhé!'}
        </h2>

        <div className="glass rounded-xl p-6 space-y-4">
          <div>
            <div className="text-sm text-surface-400">Điểm số</div>
            <div className="text-3xl font-extrabold text-surface-100">
              {results.finalScore}/{results.total}
            </div>
          </div>
          
          <div>
            <div className="text-sm text-surface-400">Chính xác</div>
            <div className={`text-xl font-bold ${
              results.accuracy >= 80 ? 'text-emerald-400' :
              results.accuracy >= 50 ? 'text-amber-400' : 'text-surface-400'
            }`}>
              {results.accuracy}%
            </div>
          </div>

          <div className="border-t border-surface-700 pt-4">
            <div className="text-sm text-surface-400">XP nhận được</div>
            <div className="text-2xl font-extrabold text-emerald-400">
              +{results.xpEarned} XP
            </div>
            {results.capped && (
              <div className="text-xs text-amber-400 mt-1">
                (Đã đạt giới hạn XP hôm nay)
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleStart}
            className="py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors"
          >
            Chơi lại
          </button>
          <Link
            href="/arcade/games"
            className="py-3 bg-surface-700 hover:bg-surface-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center"
          >
            Game khác
          </Link>
        </div>

        {/* Share card placeholder */}
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-xs text-surface-500 mb-2">Chia sẻ thành tích</div>
          <div className="text-sm">
            {gameConfig.nameVi}: {results.finalScore} điểm!
          </div>
        </div>
      </div>
    )
  }

  return null
}
