'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { generateSimulatedCandles, type Candle } from '@/lib/arcade/market-engine'

// 10 candlestick patterns with fixed pixel proportions (Doji = 1px body, 4px wicks as base)
type CandlePattern = 
  | 'normal'           // Body:13 Upper:2 Lower:2 = Total:17
  | 'hammer'           // Body:4 Upper:1 Lower:15 = Total:20
  | 'shooting_star'    // Body:4 Upper:15 Lower:1 = Total:20
  | 'spinning_top'     // Body:7 Upper:6 Lower:6 = Total:19
  | 'doji'             // Body:1 Upper:4 Lower:4 = Total:9
  | 'long_legged_doji' // Body:1 Upper:8 Lower:8 = Total:17
  | 'dragonfly_doji'   // Body:1 Upper:1 Lower:13 = Total:15
  | 'gravestone_doji'  // Body:1 Upper:13 Lower:1 = Total:15
  | 'marubozu'         // Body:19 Upper:1 Lower:1 = Total:21
  | 'engulfing'        // Body:17 Upper:1 Lower:1 = Total:19

interface GameState {
  phase: 'ready' | 'playing' | 'over'
  catX: number
  catY: number
  velX: number
  velY: number
  onGround: boolean
  score: number
  distance: number
  cameraX: number
  currentPlatformPattern: CandlePattern | null
  patternStreak: number
  lastPatternTime: number
}

interface Platform {
  x: number
  y: number
  width: number
  height: number
  isGreen: boolean
  pattern: CandlePattern
  candle: Candle
}

interface Coin {
  x: number
  y: number
  collected: boolean
  type: 'normal' | 'golden'
}

const CAT_SIZE = 24
const GRAVITY = 1200
const JUMP_FORCE = 480
const MOVE_SPEED = 260
const WORLD_WIDTH = 1000
const WORLD_HEIGHT = 500
const VIEW_BOX_WIDTH = 800
const VIEW_BOX_HEIGHT = 400

// Pattern detection and naming for all 10 patterns
const PATTERN_INFO: Record<CandlePattern, { name: string; meaning: string; color: string }> = {
  normal: { name: 'Nến Thường', meaning: 'Tiếp tục xu hướng', color: '#94a3b8' },
  hammer: { name: 'Hammer', meaning: 'Đáy có thể hình thành', color: '#f59e0b' },
  shooting_star: { name: 'Shooting Star', meaning: 'Đỉnh có thể hình thành', color: '#ef4444' },
  spinning_top: { name: 'Spinning Top', meaning: 'Cân bằng, đi ngang', color: '#f97316' },
  doji: { name: 'Doji', meaning: 'Lực lượng cân bằng', color: '#8b5cf6' },
  long_legged_doji: { name: 'Long-Legged Doji', meaning: 'Cân bằng hoàn hảo', color: '#a855f7' },
  dragonfly_doji: { name: 'Dragonfly Doji', meaning: 'Đáy mạnh', color: '#22c55e' },
  gravestone_doji: { name: 'Gravestone Doji', meaning: 'Đỉnh mạnh', color: '#dc2626' },
  marubozu: { name: 'Marubozu', meaning: 'Xu hướng cực mạnh', color: '#06b6d4' },
  engulfing: { name: 'Engulfing', meaning: 'Đảo chiều mạnh!', color: '#10b981' },
}

// Fixed pixel dimensions from reference table
// Scale factor 7x - 1.4x bigger than before. Doji body = 7px, Marubozu = 133px
const CANDLE_SCALE = 7
const CANDLE_DIMS: Record<CandlePattern, { body: number; upper: number; lower: number }> = {
  normal:           { body: 13 * CANDLE_SCALE, upper: 2 * CANDLE_SCALE, lower: 2 * CANDLE_SCALE },  // 91,14,14 = 119
  hammer:           { body: 4 * CANDLE_SCALE, upper: 1 * CANDLE_SCALE, lower: 15 * CANDLE_SCALE },  // 28,7,105 = 140
  shooting_star:    { body: 4 * CANDLE_SCALE, upper: 15 * CANDLE_SCALE, lower: 1 * CANDLE_SCALE }, // 28,105,7 = 140
  spinning_top:     { body: 7 * CANDLE_SCALE, upper: 6 * CANDLE_SCALE, lower: 6 * CANDLE_SCALE },  // 49,42,42 = 133
  doji:             { body: 1 * CANDLE_SCALE, upper: 4 * CANDLE_SCALE, lower: 4 * CANDLE_SCALE },  // 7,28,28 = 63
  long_legged_doji: { body: 1 * CANDLE_SCALE, upper: 8 * CANDLE_SCALE, lower: 8 * CANDLE_SCALE },  // 7,56,56 = 119
  dragonfly_doji:   { body: 1 * CANDLE_SCALE, upper: 1 * CANDLE_SCALE, lower: 13 * CANDLE_SCALE },  // 7,7,91 = 105
  gravestone_doji:  { body: 1 * CANDLE_SCALE, upper: 13 * CANDLE_SCALE, lower: 1 * CANDLE_SCALE },  // 7,91,7 = 105
  marubozu:         { body: 19 * CANDLE_SCALE, upper: 1 * CANDLE_SCALE, lower: 1 * CANDLE_SCALE },  // 133,7,7 = 147
  engulfing:        { body: 17 * CANDLE_SCALE, upper: 1 * CANDLE_SCALE, lower: 1 * CANDLE_SCALE },  // 119,7,7 = 133
}

// Pattern weights for intentional random - higher = more frequent
// Targets: Marubozu 15%, Hammer 12%, Doji family 20%, Shooting Star 10%, Engulfing 10%, Spinning Top 8%, Normal 25%
const PATTERN_WEIGHTS: { pattern: CandlePattern; weight: number }[] = [
  { pattern: 'marubozu', weight: 15 },
  { pattern: 'hammer', weight: 12 },
  { pattern: 'doji', weight: 8 },
  { pattern: 'dragonfly_doji', weight: 6 },
  { pattern: 'gravestone_doji', weight: 6 },
  { pattern: 'shooting_star', weight: 10 },
  { pattern: 'engulfing', weight: 10 },
  { pattern: 'spinning_top', weight: 8 },
  { pattern: 'long_legged_doji', weight: 5 },
  { pattern: 'normal', weight: 20 },
]

let patternCounter = 0

function getWeightedRandomPattern(): CandlePattern {
  const totalWeight = PATTERN_WEIGHTS.reduce((sum, p) => sum + p.weight, 0)
  let random = Math.random() * totalWeight
  for (const { pattern, weight } of PATTERN_WEIGHTS) {
    random -= weight
    if (random <= 0) return pattern
  }
  return 'normal'
}

function detectPattern(candle: Candle, prevCandle?: Candle): CandlePattern {
  const bodySize = Math.abs(candle.close - candle.open)
  const totalRange = candle.high - candle.low
  const upperWick = candle.high - Math.max(candle.open, candle.close)
  const lowerWick = Math.min(candle.open, candle.close) - candle.low
  const isGreen = candle.close > candle.open
  const bodyRatio = bodySize / totalRange
  const upperRatio = upperWick / totalRange
  const lowerRatio = lowerWick / totalRange

  // STEP 1: Weighted random selection (60% chance) - promotes variety
  if (Math.random() < 0.6) {
    const targetPattern = getWeightedRandomPattern()
    patternCounter++

    // Check if candle shape matches the target pattern (loose matching)
    switch (targetPattern) {
      case 'marubozu':
        if (bodyRatio > 0.65 && upperRatio < 0.15 && lowerRatio < 0.15) return 'marubozu'
        break
      case 'hammer':
        if (lowerWick > upperWick * 1.5 && bodyRatio < 0.5) return 'hammer'
        break
      case 'shooting_star':
        if (upperWick > lowerWick * 1.5 && bodyRatio < 0.5) return 'shooting_star'
        break
      case 'doji':
        if (bodyRatio < 0.18 && Math.abs(upperRatio - lowerRatio) < 0.15) return 'doji'
        break
      case 'dragonfly_doji':
        if (bodyRatio < 0.18 && lowerRatio > 0.35 && upperRatio < 0.12) return 'dragonfly_doji'
        break
      case 'gravestone_doji':
        if (bodyRatio < 0.18 && upperRatio > 0.35 && lowerRatio < 0.12) return 'gravestone_doji'
        break
      case 'long_legged_doji':
        if (bodyRatio < 0.15 && upperRatio > 0.3 && lowerRatio > 0.3) return 'long_legged_doji'
        break
      case 'engulfing':
        if (prevCandle && bodyRatio > 0.55) {
          const prevBody = Math.abs(prevCandle.close - prevCandle.open)
          if (bodySize > prevBody) return 'engulfing'
        }
        break
      case 'spinning_top':
        if (bodyRatio > 0.25 && bodyRatio < 0.5 && Math.abs(upperRatio - lowerRatio) < 0.15) return 'spinning_top'
        break
      case 'normal':
        return 'normal'
    }
  }

  // STEP 2: Direct pattern detection (fallback, strict matching)

  // Marubozu: big body (>65%), tiny wicks (<15% each)
  if (bodyRatio > 0.65 && upperRatio < 0.15 && lowerRatio < 0.15) {
    return 'marubozu'
  }

  // Dragonfly Doji: tiny body, long lower wick
  if (bodyRatio < 0.15 && lowerRatio > 0.35 && upperRatio < 0.1) {
    return 'dragonfly_doji'
  }

  // Gravestone Doji: tiny body, long upper wick
  if (bodyRatio < 0.15 && upperRatio > 0.35 && lowerRatio < 0.1) {
    return 'gravestone_doji'
  }

  // Hammer: long lower wick dominates
  if (lowerWick > upperWick * 2 && bodyRatio < 0.45) {
    return 'hammer'
  }

  // Shooting Star: long upper wick dominates
  if (upperWick > lowerWick * 2 && bodyRatio < 0.45) {
    return 'shooting_star'
  }

  // Doji: tiny body, balanced wicks
  if (bodyRatio < 0.18 && Math.abs(upperRatio - lowerRatio) < 0.12) {
    return 'doji'
  }

  // Long-legged Doji: tiny body, both wicks long
  if (bodyRatio < 0.12 && upperRatio > 0.3 && lowerRatio > 0.3) {
    return 'long_legged_doji'
  }

  // Engulfing: large body, bigger than previous
  if (prevCandle && bodyRatio > 0.55) {
    const prevBody = Math.abs(prevCandle.close - prevCandle.open)
    if (bodySize > prevBody * 1.1) return 'engulfing'
  }

  // Spinning Top: narrow range (tighter criteria to reduce frequency)
  if (bodyRatio > 0.3 && bodyRatio < 0.48 && Math.abs(upperRatio - lowerRatio) < 0.12) {
    return 'spinning_top'
  }

  // Default
  return 'normal'
}

export default function DeadCatBounceGame({
  onScore,
  onComplete,
  isPaused,
}: {
  onScore: (points: number) => void
  onComplete: (finalScore: number) => void
  isPaused: boolean
}) {
  const [state, setState] = useState<GameState>({
    phase: 'ready',
    catX: 80,
    catY: WORLD_HEIGHT - 60 - CAT_SIZE, // On starting platform
    velX: 0,
    velY: 0,
    onGround: true,
    score: 0,
    distance: 0,
    cameraX: 0,
    currentPlatformPattern: null,
    patternStreak: 0,
    lastPatternTime: 0,
  })

  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [coins, setCoins] = useState<Coin[]>([])
  const keysRef = useRef<Set<string>>(new Set())
  const lastTimeRef = useRef<number>(0)
  const rafRef = useRef<number>(0)

  // Generate educational platforms from candles
  useEffect(() => {
    const candles = generateSimulatedCandles(100, 100)
    const plats: Platform[] = []
    const coinList: Coin[] = []

    // Safe starting area - wide solid platform at bottom
    const groundY = WORLD_HEIGHT - 60
    plats.push({ 
      x: 0, 
      y: groundY, 
      width: 350, 
      height: 60, 
      isGreen: true, 
      pattern: 'normal',
      candle: { time: 0, open: 100, high: 105, low: 98, close: 104, volume: 1000 }
    })

    // Generate trend-following path (alternating green with occasional red pullback)
    let currentX = 360
    let currentY = groundY
    let prevCandle: Candle | undefined

    candles.forEach((c, i) => {
      const isGreen = c.close >= c.open
      const pattern = detectPattern(c, prevCandle)
      prevCandle = c

      // Create stair-step upward trend
      if (i % 3 === 0) currentY -= 30 // Rise every 3rd platform
      if (currentY < 150) currentY = 150 // Cap height
      if (currentY > WORLD_HEIGHT - 100) currentY = WORLD_HEIGHT - 100

      const platWidth = pattern === 'engulfing' ? 100 : 70 + Math.random() * 40
      const spacing = pattern === 'doji' ? 50 : 90 // Doji = gap (thận trọng)

      plats.push({
        x: currentX,
        y: currentY,
        width: platWidth,
        height: 16,
        isGreen,
        pattern,
        candle: c,
      })

      // Special coins for pattern recognition
      if (pattern === 'engulfing' || pattern === 'hammer') {
        coinList.push({ 
          x: currentX + platWidth / 2 - 8, 
          y: currentY - 45, 
          collected: false,
          type: 'golden'
        })
      } else if (isGreen && Math.random() > 0.6) {
        coinList.push({ 
          x: currentX + platWidth / 2 - 8, 
          y: currentY - 35, 
          collected: false,
          type: 'normal'
        })
      }

      currentX += spacing + platWidth
    })

    setPlatforms(plats)
    setCoins(coinList)
  }, [])

  // Keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.code)
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault()
      }
    }
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  // Game loop
  useEffect(() => {
    if (state.phase !== 'playing' || isPaused) return

    const gameLoop = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = time

      setState(prev => {
        if (prev.phase !== 'playing') return prev

        let { catX, catY, velX, velY, onGround, score, distance, cameraX } = prev
        const keys = keysRef.current

        // Input
        if (keys.has('ArrowLeft') || keys.has('KeyA')) {
          velX = -MOVE_SPEED
        } else if (keys.has('ArrowRight') || keys.has('KeyD')) {
          velX = MOVE_SPEED
        } else {
          velX *= 0.85
        }

        if ((keys.has('Space') || keys.has('ArrowUp') || keys.has('KeyW')) && onGround) {
          velY = -JUMP_FORCE
          onGround = false
        }

        // Physics
        velY += GRAVITY * dt
        catX += velX * dt
        catY += velY * dt

        // Collision with candlestick bodies (not wicks) - for realistic landing
        let landedPattern: CandlePattern | null = null
        onGround = false
        for (const plat of platforms) {
          // Get fixed candle dimensions from table
          const dims = CANDLE_DIMS[plat.pattern]
          const upperWickHeight = dims.upper
          const bodyHeight = dims.body
          const lowerWickHeight = dims.lower

          // Calculate candle position (same as rendering - with push up offset)
          const totalHeight = upperWickHeight + bodyHeight + lowerWickHeight
          const pushUpOffset = 10
          const platformCenterY = plat.y + plat.height / 2 - pushUpOffset
          const candleTopY = platformCenterY - upperWickHeight - bodyHeight/2
          const bodyY = candleTopY + upperWickHeight
          // Body width 52% of platform (1.3x wider than before) - scaled with width
          const bodyWidth = plat.width * 0.52
          const bodyX = plat.x + (plat.width - bodyWidth) / 2

          // For small-body candles (Doji family), extend collision to include lower wick
          // Doji body is only 7px - need larger hitbox or player falls through
          let effectiveBodyHeight = bodyHeight
          let effectiveBodyY = bodyY
          if (bodyHeight < 20) {
            // Doji family: extend 70% of lower wick into collision box
            effectiveBodyHeight = bodyHeight + lowerWickHeight * 0.7
          } else if (bodyHeight < 40) {
            // Other small bodies: extend 50% of lower wick
            effectiveBodyHeight = bodyHeight + lowerWickHeight * 0.5
          }

          // Check collision with effective body area (increased tolerance for small bodies)
          const tolerance = bodyHeight < 20 ? 18 : 10
          if (
            catX + CAT_SIZE > bodyX &&
            catX < bodyX + bodyWidth &&
            catY + CAT_SIZE > effectiveBodyY &&
            catY + CAT_SIZE < effectiveBodyY + effectiveBodyHeight + tolerance &&
            velY > 0
          ) {
            catY = bodyY - CAT_SIZE
            velY = 0
            onGround = true
            landedPattern = plat.pattern

            // Educational: Different patterns have different landing feel
            if (plat.pattern === 'hammer') {
              // Hammer = strong support, extra bounce feeling
              velX *= 0.9
            } else if (plat.pattern === 'doji') {
              // Doji = indecision, slightly slippery
              velX *= 0.85
            } else if (!plat.isGreen) {
              // Red candle = pullback, normal friction
              velX *= 0.92
            }
            break
          }
        }

        // Auto-scroll camera
        const targetCameraX = catX - 150
        cameraX += (targetCameraX - cameraX) * 0.05
        cameraX = Math.max(0, cameraX)

        // Distance score
        distance = Math.max(distance, catX)
        const distanceScore = Math.floor(distance / 20)

        // Coin collection
        let coinBonus = 0
        const updatedCoins = coins.map(coin => {
          if (coin.collected) return coin
          const dx = catX + CAT_SIZE / 2 - coin.x - 8
          const dy = catY + CAT_SIZE / 2 - coin.y - 8
          if (Math.abs(dx) < 25 && Math.abs(dy) < 25) {
            coinBonus += 50
            return { ...coin, collected: true }
          }
          return coin
        })
        if (coinBonus > 0) {
          setCoins(updatedCoins)
          onScore(coinBonus)
        }

        // Pattern streak bonus
        let patternStreak = prev.patternStreak
        let lastPatternTime = prev.lastPatternTime
        let patternBonus = 0

        if (landedPattern && landedPattern !== 'normal') {
          if (Date.now() - lastPatternTime < 3000) {
            patternStreak = Math.min(patternStreak + 1, 5)
          } else {
            patternStreak = 1
          }
          lastPatternTime = Date.now()
          patternBonus = patternStreak * 20
          if (landedPattern === 'engulfing') patternBonus += 50
        }

        score = distanceScore + coins.filter(c => c.collected).length * 50 + patternBonus

        // Game over: fell off screen
        if (catY > WORLD_HEIGHT + 50) {
          onComplete(score)
          return { 
            ...prev, 
            phase: 'over', 
            score,
            currentPlatformPattern: landedPattern,
            patternStreak,
            lastPatternTime
          }
        }

        // Prevent going left of start
        catX = Math.max(0, catX)

        return { 
          ...prev, 
          catX, 
          catY, 
          velX, 
          velY, 
          onGround, 
          score, 
          distance, 
          cameraX,
          currentPlatformPattern: landedPattern,
          patternStreak,
          lastPatternTime
        }
      })

      rafRef.current = requestAnimationFrame(gameLoop)
    }

    rafRef.current = requestAnimationFrame(gameLoop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [state.phase, isPaused, platforms, coins, onScore, onComplete])

  const startGame = useCallback(() => {
    lastTimeRef.current = 0
    // Place cat on the starting platform
    const startX = 80
    const startY = WORLD_HEIGHT - 60 - CAT_SIZE
    setState({
      phase: 'playing',
      catX: startX,
      catY: startY,
      velX: 0,
      velY: 0,
      onGround: true, // Start on ground
      score: 0,
      distance: 0,
      cameraX: 0,
      currentPlatformPattern: null,
      patternStreak: 0,
      lastPatternTime: 0,
    })
    setCoins(prev => prev.map(c => ({ ...c, collected: false })))
  }, [])

  // Touch controls
  const handleJump = () => {
    if (state.phase === 'ready') {
      startGame()
    } else if (state.phase === 'playing' && state.onGround) {
      setState(prev => ({ ...prev, velY: -JUMP_FORCE, onGround: false }))
    }
  }

  const handleMoveLeft = () => {
    if (state.phase === 'playing') {
      setState(prev => ({ ...prev, velX: -MOVE_SPEED }))
    }
  }

  const handleMoveRight = () => {
    if (state.phase === 'playing') {
      setState(prev => ({ ...prev, velX: MOVE_SPEED }))
    }
  }

  return (
    <div className="relative w-full h-full bg-surface-900 overflow-hidden select-none pb-20">
      {/* Game Canvas - with bottom padding for banner */}
      <svg
        width="100%"
        height="calc(100% - 80px)"
        viewBox={`0 50 ${VIEW_BOX_WIDTH} ${VIEW_BOX_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0"
      >
        {/* Background grid */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#1e293b" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Candlestick Platforms - Realistic candle shapes for learning */}
        {platforms.map((plat, i) => {
          const c = plat.candle
          const isGreen = plat.isGreen
          const patternInfo = PATTERN_INFO[plat.pattern]
          const centerX = plat.x - state.cameraX + plat.width / 2
          const wickWidth = 3
          // Body width 52% of platform (1.3x wider than before) - scaled with width
          const bodyWidth = plat.width * 0.52

          // Get fixed candle dimensions from table (exact proportions from reference)
          // Draw candle downward from platform center to show full proportions
          const dims = CANDLE_DIMS[plat.pattern]
          const upperWickHeight = dims.upper
          const bodyHeight = dims.body
          const lowerWickHeight = dims.lower

          const totalHeight = upperWickHeight + bodyHeight + lowerWickHeight
          // Anchor candles at platform center without pushing up too high
          // Reduced offset to keep candles visible and cat landable
          const pushUpOffset = 10 // Small 10px offset to show wicks
          const platformCenterY = plat.y + plat.height / 2 - pushUpOffset
          const topY = platformCenterY - upperWickHeight - bodyHeight/2
          const bodyY = topY + upperWickHeight
          const bottomWickY = bodyY + bodyHeight

          const color = isGreen ? '#10b981' : '#ef4444'
          const darkColor = isGreen ? '#059669' : '#dc2626'

          return (
            <g key={i}>
              {/* Upper Wick (bóng trên) */}
              <rect
                x={centerX - wickWidth/2}
                y={topY}
                width={wickWidth}
                height={upperWickHeight}
                fill={darkColor}
                opacity={0.8}
              />

              {/* Candle Body (thân nến) */}
              <rect
                x={centerX - bodyWidth/2}
                y={bodyY}
                width={bodyWidth}
                height={bodyHeight}
                fill={color}
                stroke={darkColor}
                strokeWidth={1}
                rx={2}
              />

              {/* Lower Wick (bóng dưới) */}
              <rect
                x={centerX - wickWidth/2}
                y={bottomWickY}
                width={wickWidth}
                height={lowerWickHeight}
                fill={darkColor}
                opacity={0.8}
              />

              {/* Pattern name label above candle (for learning) */}
              {plat.pattern !== 'normal' && (
                <g>
                  <rect
                    x={centerX - 40}
                    y={topY - 28}
                    width={80}
                    height={18}
                    fill="#1e293b"
                    stroke={patternInfo.color}
                    strokeWidth={1}
                    rx={3}
                    opacity={0.9}
                  />
                  <text
                    x={centerX}
                    y={topY - 16}
                    textAnchor="middle"
                    fontSize="9"
                    fill={patternInfo.color}
                    fontWeight="bold"
                  >
                    {patternInfo.name.split(' ')[0]}
                  </text>
                </g>
              )}

              {/* Direction indicator for green/red */}
              <text
                x={centerX}
                y={plat.y + plat.height + 12}
                textAnchor="middle"
                fontSize="10"
                fill={isGreen ? '#10b981' : '#ef4444'}
                fontWeight="bold"
              >
                {isGreen ? '▲' : '▼'}
              </text>
            </g>
          )
        })}

        {/* Coins - golden for patterns, normal for regular */}
        {coins.map((coin, i) => !coin.collected && (
          <g key={i} transform={`translate(${coin.x - state.cameraX}, ${coin.y})`}>
            <circle 
              cx={10} 
              cy={10} 
              r={coin.type === 'golden' ? 14 : 12} 
              fill={coin.type === 'golden' ? '#f59e0b' : '#fbbf24'} 
              opacity={0.9} 
              stroke={coin.type === 'golden' ? '#fff' : 'none'}
              strokeWidth={coin.type === 'golden' ? 2 : 0}
            />
            <text x={10} y={coin.type === 'golden' ? 15 : 14} textAnchor="middle" fontSize={coin.type === 'golden' ? 16 : 14} fill="#78350f" fontWeight={coin.type === 'golden' ? 'bold' : 'normal'}>
              {coin.type === 'golden' ? '★' : '$'}
            </text>
          </g>
        ))}

        {/* Cat - scaled proportionally */}
        <g transform={`translate(${state.catX - state.cameraX}, ${state.catY})`}>
          <rect width={CAT_SIZE} height={CAT_SIZE} fill="#f97316" rx={4} />
          <circle cx={6} cy={7} r={2.5} fill="#1e293b" />
          <circle cx={14} cy={7} r={2.5} fill="#1e293b" />
          <path d="M 7 13 Q 10 16 13 13" stroke="#1e293b" strokeWidth={1.5} fill="none" />
          {/* Ears */}
          <polygon points="1,0 4,6 -1,6" fill="#f97316" />
          <polygon points="19,0 16,6 21,6" fill="#f97316" />
          {/* Tail */}
          <path d={`M ${CAT_SIZE} ${CAT_SIZE/2} Q ${CAT_SIZE+8} ${CAT_SIZE/2-5} ${CAT_SIZE+6} ${CAT_SIZE/2+8}`} stroke="#f97316" strokeWidth={3} fill="none" />
        </g>

        {/* Ground line */}
        <line x1={0} y1={WORLD_HEIGHT - 2} x2={WORLD_WIDTH} y2={WORLD_HEIGHT - 2} stroke="#334155" strokeWidth={2} />
      </svg>

      {/* HUD */}
      <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
        <div className="glass px-3 py-1.5 rounded-lg">
          <span className="text-xs text-surface-400">Điểm:</span>
          <span className="ml-2 font-bold text-amber-400">{state.score}</span>
          {state.patternStreak > 1 && (
            <span className="ml-2 text-xs text-purple-400">x{state.patternStreak} combo!</span>
          )}
        </div>
        
        {/* Pattern info popup when landing on special candles */}
        {state.currentPlatformPattern && state.currentPlatformPattern !== 'normal' && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="text-xs text-center">
              <span className="font-bold" style={{ color: PATTERN_INFO[state.currentPlatformPattern].color }}>
                {PATTERN_INFO[state.currentPlatformPattern].name}
              </span>
              <p className="text-surface-400 mt-0.5">{PATTERN_INFO[state.currentPlatformPattern].meaning}</p>
            </div>
          </div>
        )}
        
        <div className="glass px-3 py-1.5 rounded-lg">
          <span className="text-xs text-surface-400">Xu hướng:</span>
          <span className="ml-2 font-bold text-emerald-400">+{Math.floor(state.distance / 10)}%</span>
        </div>
      </div>

      {/* Ready Screen with Candle Tutorial - z-50 to be above banner */}
      {state.phase === 'ready' && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-900/90 backdrop-blur-sm overflow-auto z-50">
          <div className="text-center space-y-3 max-w-sm px-4 py-6">
            <div className="text-4xl">🐱</div>
            <h2 className="text-lg font-bold">Học Nến Qua Game</h2>
            
            {/* Candlestick Patterns Reference - All 10 types with exact pixel ratios */}
            <div className="glass rounded-xl p-3 space-y-3 text-left max-h-64 overflow-y-auto">
              <p className="text-xs text-surface-400 text-center">� Bảng 10 mô hình nến (Doji:1px body + 4px wicks):</p>
              
              {/* Pattern visual grid */}
              <div className="grid grid-cols-5 gap-2 text-center">
                {/* Row 1: Normal, Hammer, Shooting Star, Spinning Top, Doji */}
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="4" fill="#94a3b8" />
                    <rect x="5" y="6" width="10" height="26" fill="#64748b" rx="1" />
                    <rect x="9" y="32" width="2" height="4" fill="#94a3b8" />
                  </svg>
                  <span className="text-[9px] text-slate-400">Normal</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="2" fill="#f59e0b" />
                    <rect x="5" y="4" width="10" height="8" fill="#fbbf24" rx="1" />
                    <rect x="9" y="12" width="2" height="30" fill="#f59e0b" />
                  </svg>
                  <span className="text-[9px] text-amber-400">Hammer</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="30" fill="#ef4444" />
                    <rect x="5" y="32" width="10" height="8" fill="#f87171" rx="1" />
                    <rect x="9" y="40" width="2" height="2" fill="#ef4444" />
                  </svg>
                  <span className="text-[9px] text-red-400">Shooting</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="12" fill="#f97316" />
                    <rect x="5" y="14" width="10" height="14" fill="#fb923c" rx="1" />
                    <rect x="9" y="28" width="2" height="12" fill="#f97316" />
                  </svg>
                  <span className="text-[9px] text-orange-400">Spinning</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="4" width="2" height="16" fill="#8b5cf6" />
                    <rect x="8" y="20" width="4" height="2" fill="#a78bfa" />
                    <rect x="9" y="22" width="2" height="16" fill="#8b5cf6" />
                  </svg>
                  <span className="text-[9px] text-purple-400">Doji</span>
                </div>
                {/* Row 2: Long-legged, Dragonfly, Gravestone, Marubozu, Engulfing */}
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="20" fill="#a855f7" />
                    <rect x="8" y="22" width="4" height="2" fill="#c4b5fd" />
                    <rect x="9" y="24" width="2" height="18" fill="#a855f7" />
                  </svg>
                  <span className="text-[9px] text-violet-400">Long-Leg</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="2" fill="#22c55e" />
                    <rect x="8" y="4" width="4" height="2" fill="#4ade80" />
                    <rect x="9" y="6" width="2" height="36" fill="#22c55e" />
                  </svg>
                  <span className="text-[9px] text-green-400">Dragon</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="36" fill="#dc2626" />
                    <rect x="8" y="38" width="4" height="2" fill="#f87171" />
                    <rect x="9" y="40" width="2" height="2" fill="#dc2626" />
                  </svg>
                  <span className="text-[9px] text-red-500">Grave</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="2" fill="#06b6d4" />
                    <rect x="4" y="4" width="12" height="38" fill="#22d3ee" rx="1" />
                    <rect x="9" y="42" width="2" height="2" fill="#06b6d4" />
                  </svg>
                  <span className="text-[9px] text-cyan-400">Marubozu</span>
                </div>
                <div className="flex flex-col items-center">
                  <svg width="20" height="44" viewBox="0 0 20 44">
                    <rect x="9" y="2" width="2" height="2" fill="#10b981" />
                    <rect x="4" y="4" width="12" height="34" fill="#34d399" rx="1" />
                    <rect x="9" y="38" width="2" height="4" fill="#10b981" />
                  </svg>
                  <span className="text-[9px] text-emerald-400">Engulfing</span>
                </div>
              </div>

              <div className="border-t border-surface-700 pt-2 text-[9px] space-y-1">
                <p className="text-surface-400 text-center">� Nhảy đúng mô hình nến để ghi điểm cao!</p>
                <p className="text-slate-400">▪ <b>Thân to</b> (Marubozu, Engulfing) = Nhảy cao + Điểm x2</p>
                <p className="text-amber-400">▪ <b>Hammer/Dragonfly</b> = Đáy tiềm năng, nhảy boost</p>
                <p className="text-red-400">▪ <b>Shooting/Gravestone</b> = Đỉnh nguy hiểm, cẩn thận!</p>
                <p className="text-purple-400">▪ <b>Doji</b> = Cân bằng, có thể đổi hướng</p>
              </div>
            </div>

            <p className="text-xs text-surface-400">
              ⬅️ ➡️ Di chuyển · SPACE/↑ Nhảy<br/>
              Nhảy đúng mô hình = Combo x2 x3...
            </p>
            
            <button
              onClick={startGame}
              className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors"
            >
              BẮT ĐẦU HỌC →
            </button>
          </div>
        </div>
      )}

      {/* Mobile Controls */}
      {state.phase === 'playing' && (
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center md:hidden">
          <button
            onTouchStart={handleMoveLeft}
            className="w-16 h-16 rounded-full bg-surface-700/80 text-2xl active:bg-surface-600"
          >
            ⬅️
          </button>
          <button
            onTouchStart={handleJump}
            className="w-20 h-20 rounded-full bg-emerald-500/80 text-2xl font-bold active:bg-emerald-600"
          >
            ⬆️
          </button>
          <button
            onTouchStart={handleMoveRight}
            className="w-16 h-16 rounded-full bg-surface-700/80 text-2xl active:bg-surface-600"
          >
            ➡️
          </button>
        </div>
      )}

      {/* Broker Banner - Dead Cat Bounce only - z-10 below ready screen */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-surface-800 border-t border-surface-700 z-10">
        <div className="h-14 bg-surface-700/50 rounded-xl flex items-center justify-center border-2 border-dashed border-surface-600">
          <span className="text-surface-500 text-sm">🏦 Broker Banner</span>
        </div>
      </div>
    </div>
  )
}
