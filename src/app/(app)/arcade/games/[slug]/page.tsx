'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { getGame } from '@/lib/arcade/registry'
import GameShell from '@/components/arcade/GameShell'
import DeadCatBounceGame from '@/components/arcade/games/DeadCatBounceGame'
import ShortSqueezeJumperGame from '@/components/arcade/games/ShortSqueezeJumperGame'
import TrendRiderGame from '@/components/arcade/games/TrendRiderGame'
import CandleMatchGame from '@/components/arcade/games/CandleMatchGame'
import MarginSweeperGame from '@/components/arcade/games/MarginSweeperGame'
import TimeTravelerGame from '@/components/arcade/games/TimeTravelerGame'
import { generateSimulatedCandles } from '@/lib/arcade/market-engine'
import CandleChart from '@/components/arcade/CandleChart'
import { useState, useMemo } from 'react'
import { useMockUser } from '@/components/dev-mode'

// Simple placeholder game content for games not yet implemented
function PlaceholderGameContent({ onScore, onComplete, isPaused }: {
  onScore: (points: number) => void
  onComplete: (finalScore: number) => void
  isPaused: boolean
}) {
  const [currentRound, setCurrentRound] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const candles = useMemo(() => generateSimulatedCandles(30), [])

  const handleAction = (points: number) => {
    if (isPaused) return
    const newScore = totalScore + points
    setTotalScore(newScore)
    onScore(points)
    setCurrentRound(prev => {
      const next = prev + 1
      if (next >= 10) {
        onComplete(newScore)
      }
      return next
    })
  }

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 space-y-4">
      <div className="text-xs text-surface-500">
        Vòng {currentRound + 1}/10
      </div>
      <CandleChart candles={candles} width={400} height={200} showVolume />
      <div className="text-center">
        <p className="text-sm text-surface-400">Nhấn BUY / HOLD / SELL để ra quyết định</p>
        <p className="text-xs text-surface-500 mt-1">Điểm: {totalScore}</p>
      </div>
    </div>
  )
}

export default function GameDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const gameConfig = getGame(slug)

  if (!gameConfig) {
    return (
      <div className="max-w-md mx-auto text-center py-12 space-y-4">
        <div className="text-4xl">🤷</div>
        <h1 className="text-xl font-bold">Không tìm thấy game</h1>
        <p className="text-surface-400 text-sm">Game &quot;{slug}&quot; không tồn tại.</p>
        <Link href="/arcade/games" className="text-sm text-purple-400 hover:text-purple-300">
          ← Quay lại danh sách game
        </Link>
      </div>
    )
  }

  const user = useMockUser()
  const userId = user.id

  // Render specific game component based on slug
  const renderGameContent = (props: { onScore: (p: number) => void; onComplete: (s: number) => void; isPaused: boolean }) => {
    switch (slug) {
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
      default:
        return <PlaceholderGameContent {...props} />
    }
  }

  return (
    <GameShell gameConfig={gameConfig} userId={userId}>
      {renderGameContent}
    </GameShell>
  )
}
