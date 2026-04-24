'use client'

import { useParams } from 'next/navigation'
import { getGame } from '@/lib/arcade/registry'
import GameShell from '@/components/arcade/GameShell'
import CandleChart from '@/components/arcade/CandleChart'
import { useState, useEffect, useCallback } from 'react'
import { fetchKlines, Candle, getGameDisplay } from '@/lib/arcade/market-engine'

// Real Game Components
import DeadCatBounceGame from '@/components/arcade/games/DeadCatBounceGame'
import ShortSqueezeJumperGame from '@/components/arcade/games/ShortSqueezeJumperGame'
import TrendRiderGame from '@/components/arcade/games/TrendRiderGame'
import CandleMatchGame from '@/components/arcade/games/CandleMatchGame'
import MarginSweeperGame from '@/components/arcade/games/MarginSweeperGame'
import TimeTravelerGame from '@/components/arcade/games/TimeTravelerGame'

// ── Simple Game Implementations ────────────────────────────────────────────────

// Demo rhythm game
function RhythmGame({ onScore, onComplete, isPaused }: {
  onScore: (points: number) => void
  onComplete: (score: number) => void
  isPaused: boolean
}) {
  const [candles, setCandles] = useState<Candle[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [gameScore, setGameScore] = useState(0)
  const [display, setDisplay] = useState({ fakeSymbol: { name: 'BTCUSD', icon: '₿' }, fakeTimeframe: 'H1' })

  useEffect(() => {
    const load = async () => {
      const data = await fetchKlines('BTCUSDT', '1h', 30)
      setCandles(data)
      setDisplay(getGameDisplay('BTCUSDT'))
    }
    load()
  }, [])

  const handleHit = useCallback((accuracy: 'perfect' | 'good' | 'ok' | 'miss') => {
    if (isPaused) return
    
    const points = { perfect: 100, good: 70, ok: 40, miss: 0 }[accuracy]
    setGameScore(prev => prev + points)
    onScore(points)
    
    setCurrentIndex(prev => {
      const next = prev + 1
      if (next >= candles.length) {
        onComplete(gameScore + points)
        return prev
      }
      return next
    })
  }, [isPaused, candles.length, gameScore, onScore, onComplete])

  if (candles.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <span className="text-surface-400">Đang tải...</span>
      </div>
    )
  }

  const currentCandle = candles[currentIndex]!
  const isGreen = currentCandle.close >= currentCandle.open

  return (
    <div className="h-full flex flex-col items-center justify-center p-4">
      {/* Symbol display */}
      <div className="text-center mb-8">
        <div className="text-2xl font-bold">{display.fakeSymbol.name}</div>
        <div className="text-sm text-surface-400">{display.fakeTimeframe}</div>
      </div>

      {/* Rhythm indicator */}
      <div className="glass rounded-2xl p-8 mb-8 text-center">
        <div className={`text-6xl mb-4 ${isGreen ? 'text-emerald-400' : 'text-red-400'}`}>
          {isGreen ? '📈' : '📉'}
        </div>
        <div className="text-lg font-bold mb-2">
          {isGreen ? 'Nến XANH' : 'Nến ĐỎ'}
        </div>
        <div className="text-sm text-surface-400">
          {currentIndex + 1} / {candles.length}
        </div>
      </div>

      {/* Mini chart preview */}
      <div className="w-full max-w-md mb-8">
        <CandleChart 
          candles={candles.slice(Math.max(0, currentIndex - 10), currentIndex + 5)} 
          height={150}
          highlightIndex={Math.min(10, currentIndex)}
        />
      </div>

      {/* Hit zone */}
      <div className="flex gap-2">
        <button 
          onClick={() => handleHit('perfect')}
          className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm font-bold"
        >
          PERFECT
        </button>
        <button 
          onClick={() => handleHit('good')}
          className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm font-bold"
        >
          GOOD
        </button>
        <button 
          onClick={() => handleHit('miss')}
          className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm font-bold"
        >
          MISS
        </button>
      </div>
    </div>
  )
}

// Platformer placeholder
function PlatformerGame({ onScore, onComplete, isPaused }: {
  onScore: (points: number) => void
  onComplete: (score: number) => void
  isPaused: boolean
}) {
  const [position, setPosition] = useState(50)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)

  useEffect(() => {
    if (isPaused) return
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onComplete(score)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    
    return () => clearInterval(timer)
  }, [isPaused, score, onComplete])

  const jump = () => {
    if (isPaused) return
    setPosition(prev => {
      const newPos = prev + 10
      if (newPos >= 100) {
        const points = 50
        setScore(s => s + points)
        onScore(points)
        return 0
      }
      return newPos
    })
  }

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex justify-between mb-4">
        <span className="text-lg font-bold">⏱️ {timeLeft}s</span>
        <span className="text-lg font-bold text-emerald-400">{score}</span>
      </div>
      
      <div className="flex-1 glass rounded-xl relative overflow-hidden">
        {/* Platformer visualization */}
        <div className="absolute inset-0 flex items-end p-8">
          <div 
            className="w-16 h-16 bg-emerald-500 rounded-xl transition-all duration-200"
            style={{ marginLeft: `${position}%` }}
          >
            🐱
          </div>
        </div>
        
        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-surface-700" />
      </div>

      <button 
        onClick={jump}
        className="mt-4 w-full py-4 bg-emerald-500 text-white font-bold rounded-xl"
      >
        JUMP / NHẢY
      </button>
    </div>
  )
}

// Arcade timing game
function ArcadeGame({ onScore, onComplete, isPaused }: {
  onScore: (points: number) => void
  onComplete: (score: number) => void
  isPaused: boolean
}) {
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [balloonSize, setBalloonSize] = useState(20)
  const [isInflating, setIsInflating] = useState(false)
  const [popThreshold] = useState(() => 60 + Math.random() * 40)

  useEffect(() => {
    if (isPaused || !isInflating) return
    
    const interval = setInterval(() => {
      setBalloonSize(prev => {
        const next = prev + 1
        if (next >= popThreshold) {
          // POP! Lost this round
          setIsInflating(false)
          setBalloonSize(20)
          nextRound(0)
          return 20
        }
        return next
      })
    }, 50)
    
    return () => clearInterval(interval)
  }, [isPaused, isInflating, popThreshold])

  const nextRound = (points: number) => {
    setScore(s => s + points)
    onScore(points)
    setRound(r => {
      const next = r + 1
      if (next >= 10) {
        onComplete(score + points)
        return r
      }
      return next
    })
    setBalloonSize(20)
  }

  const startInflate = () => {
    if (isPaused) return
    setIsInflating(true)
  }

  const stopInflate = () => {
    if (isPaused) return
    setIsInflating(false)
    
    // Calculate points based on size (closer to pop = more points, but riskier)
    const risk = balloonSize / popThreshold
    const points = risk > 0.8 ? 100 : risk > 0.6 ? 70 : risk > 0.4 ? 40 : 20
    nextRound(points)
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <div className="text-2xl font-bold">Vòng {round + 1}/10</div>
        <div className="text-lg text-emerald-400">{score} điểm</div>
      </div>

      {/* Balloon */}
      <div 
        className="rounded-full bg-rose-400 transition-all duration-100 flex items-center justify-center mb-8"
        style={{ 
          width: balloonSize * 3, 
          height: balloonSize * 3,
        }}
      >
        🎈
      </div>

      <div className="text-sm text-surface-400 mb-4">
        Giữ để bơm, thả để bank điểm. Đừng để nổ!
      </div>

      <button
        onMouseDown={startInflate}
        onMouseUp={stopInflate}
        onTouchStart={startInflate}
        onTouchEnd={stopInflate}
        className="px-8 py-4 bg-rose-500 text-white font-bold rounded-xl active:scale-95 transition-transform"
      >
        {isInflating ? 'Đang bơm...' : 'GIỮ ĐỂ BƠM'}
      </button>
    </div>
  )
}

// ── Main Game Page ────────────────────────────────────────────────────────────
export default function GameDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const game = getGame(slug)

  if (!game) {
    return (
      <div className="text-center py-12">
        <h1 className="text-xl font-bold mb-2">Không tìm thấy game</h1>
        <a href="/arcade/games" className="text-purple-400 hover:text-purple-300">
          ← Quay lại danh sách
        </a>
      </div>
    )
  }

  // Render appropriate game based on category
  const renderGame = (props: { onScore: (points: number) => void; onComplete: (score: number) => void; isPaused: boolean }) => {
    // Specific implemented games
    switch (game.slug) {
      case 'dead-cat-bounce':
        return <DeadCatBounceGame {...props} />
      case 'short-squeeze-jumper':
        return <ShortSqueezeJumperGame {...props} />
      case 'trend-rider':
        return <TrendRiderGame {...props} />
      case 'candle-match':
        return <CandleMatchGame {...props} />
      case 'margin-sweeper':
        return <MarginSweeperGame {...props} />
      case 'time-traveler':
        return <TimeTravelerGame {...props} />
    }

    // Fallback to category-based generic games
    switch (game.category) {
      case 'rhythm':
        return <RhythmGame {...props} />
      case 'platformer':
        return <PlatformerGame {...props} />
      case 'arcade':
        return <ArcadeGame {...props} />
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-4xl mb-4">🚧</div>
              <p className="text-surface-400">Game đang phát triển ({game.slug})</p>
            </div>
          </div>
        )
    }
  }

  return (
    <GameShell 
      gameConfig={game} 
      userId="demo-user"
    >
      {({ onScore, onComplete, isPaused }) => renderGame({ onScore, onComplete, isPaused })}
    </GameShell>
  )
}
