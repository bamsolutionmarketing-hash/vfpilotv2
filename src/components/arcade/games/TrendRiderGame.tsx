'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

type PatternType = 
  | 'head_and_shoulders'
  | 'inverse_head_and_shoulders'
  | 'double_top'
  | 'double_bottom'
  | 'triple_top'
  | 'triple_bottom'
  | 'ascending_triangle'
  | 'descending_triangle'
  | 'bullish_symmetrical_triangle'
  | 'bearish_symmetrical_triangle'
  | 'bull_flag'
  | 'bear_flag'
  | 'bullish_pennant'
  | 'bearish_pennant'
  | 'falling_wedge'
  | 'rising_wedge'
  | 'cup_and_handle'
  | 'inverse_cup_and_handle'
  | 'bullish_rectangle'
  | 'bearish_rectangle'
  | 'connector'

interface Point2D {
  x: number // 0 to 1
  y: number // relative offset, scaled by amplitude (-1 is UP, 1 is DOWN)
}

const PATTERN_INFO: Record<PatternType, {
  name: string
  direction: 'up' | 'down' | 'none'
  desc: string
  color: string
  points: Point2D[]
}> = {
  connector: {
    name: 'Consolidation',
    direction: 'none',
    desc: 'Market is sideways',
    color: '#94a3b8',
    points: [
      { x: 0, y: 0 }, { x: 0.25, y: -0.15 }, { x: 0.5, y: 0.1 }, { x: 0.75, y: -0.05 }, { x: 1, y: 0 }
    ]
  },
  head_and_shoulders: {
    name: 'Head & Shoulders',
    direction: 'down',
    desc: 'Bearish Reversal - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: -0.6 }, { x: 0.3, y: 0 }, { x: 0.5, y: -1.2 },
      { x: 0.7, y: 0 }, { x: 0.85, y: -0.6 }, { x: 1, y: 0 }
    ]
  },
  inverse_head_and_shoulders: {
    name: 'Inv Head & Shoulders',
    direction: 'up',
    desc: 'Bullish Reversal - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: 0.6 }, { x: 0.3, y: 0 }, { x: 0.5, y: 1.2 },
      { x: 0.7, y: 0 }, { x: 0.85, y: 0.6 }, { x: 1, y: 0 }
    ]
  },
  double_top: {
    name: 'Double Top (M)',
    direction: 'down',
    desc: 'Bearish Reversal - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.25, y: -1 }, { x: 0.5, y: 0 }, { x: 0.75, y: -1 }, { x: 1, y: 0 }
    ]
  },
  double_bottom: {
    name: 'Double Bottom (W)',
    direction: 'up',
    desc: 'Bullish Reversal - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.25, y: 1 }, { x: 0.5, y: 0 }, { x: 0.75, y: 1 }, { x: 1, y: 0 }
    ]
  },
  triple_top: {
    name: 'Triple Top',
    direction: 'down',
    desc: 'Bearish Reversal - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: -1 }, { x: 0.3, y: 0 }, { x: 0.5, y: -1 },
      { x: 0.7, y: 0 }, { x: 0.85, y: -1 }, { x: 1, y: 0 }
    ]
  },
  triple_bottom: {
    name: 'Triple Bottom',
    direction: 'up',
    desc: 'Bullish Reversal - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: 1 }, { x: 0.3, y: 0 }, { x: 0.5, y: 1 },
      { x: 0.7, y: 0 }, { x: 0.85, y: 1 }, { x: 1, y: 0 }
    ]
  },
  ascending_triangle: {
    name: 'Ascending Triangle',
    direction: 'up',
    desc: 'Bullish Accumulation - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.4 },
      { x: 0.6, y: -1.2 }, { x: 0.8, y: -0.6 }, { x: 1, y: -1.2 }
    ]
  },
  descending_triangle: {
    name: 'Descending Triangle',
    direction: 'down',
    desc: 'Bearish Accumulation - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.4 },
      { x: 0.6, y: 1.2 }, { x: 0.8, y: 0.6 }, { x: 1, y: 1.2 }
    ]
  },
  bullish_symmetrical_triangle: {
    name: 'Bullish Triangle',
    direction: 'up',
    desc: 'Bullish Continuation - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.2 },
      { x: 0.6, y: -0.8 }, { x: 0.8, y: -0.4 }, { x: 1, y: -0.6 }
    ]
  },
  bearish_symmetrical_triangle: {
    name: 'Bearish Triangle',
    direction: 'down',
    desc: 'Bearish Continuation - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.2 },
      { x: 0.6, y: 0.8 }, { x: 0.8, y: 0.4 }, { x: 1, y: 0.6 }
    ]
  },
  bull_flag: {
    name: 'Bull Flag',
    direction: 'up',
    desc: 'Bullish Continuation - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.8 },
      { x: 0.6, y: -1.1 }, { x: 0.8, y: -0.7 }, { x: 1, y: -1 }
    ]
  },
  bear_flag: {
    name: 'Bear Flag',
    direction: 'down',
    desc: 'Bearish Continuation - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.8 },
      { x: 0.6, y: 1.1 }, { x: 0.8, y: 0.7 }, { x: 1, y: 1 }
    ]
  },
  bullish_pennant: {
    name: 'Bullish Pennant',
    direction: 'up',
    desc: 'Bullish Continuation - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.6 },
      { x: 0.6, y: -1.0 }, { x: 0.8, y: -0.7 }, { x: 1, y: -0.9 }
    ]
  },
  bearish_pennant: {
    name: 'Bearish Pennant',
    direction: 'down',
    desc: 'Bearish Continuation - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.6 },
      { x: 0.6, y: 1.0 }, { x: 0.8, y: 0.7 }, { x: 1, y: 0.9 }
    ]
  },
  falling_wedge: {
    name: 'Falling Wedge',
    direction: 'up',
    desc: 'Bullish Breakout Potential - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.0 }, { x: 0.4, y: 0.5 },
      { x: 0.6, y: 1.2 }, { x: 0.8, y: 0.8 }, { x: 1, y: 1.3 }
    ]
  },
  rising_wedge: {
    name: 'Rising Wedge',
    direction: 'down',
    desc: 'Bearish Breakout Potential - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.0 }, { x: 0.4, y: -0.5 },
      { x: 0.6, y: -1.2 }, { x: 0.8, y: -0.8 }, { x: 1, y: -1.3 }
    ]
  },
  cup_and_handle: {
    name: 'Cup & Handle',
    direction: 'up',
    desc: 'Bullish Continuation - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: 0.8 }, { x: 0.3, y: 1.5 }, { x: 0.5, y: 1.8 },
      { x: 0.7, y: 1.5 }, { x: 0.85, y: 0.5 }, { x: 0.95, y: 0.8 }, { x: 1, y: 0.6 }
    ]
  },
  inverse_cup_and_handle: {
    name: 'Inv Cup & Handle',
    direction: 'down',
    desc: 'Bearish Continuation - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: -0.8 }, { x: 0.3, y: -1.5 }, { x: 0.5, y: -1.8 },
      { x: 0.7, y: -1.5 }, { x: 0.85, y: -0.5 }, { x: 0.95, y: -0.8 }, { x: 1, y: -0.6 }
    ]
  },
  bullish_rectangle: {
    name: 'Bullish Rectangle',
    direction: 'up',
    desc: 'Bullish Consolidation - Break UP',
    color: '#10b981',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.2 },
      { x: 0.6, y: -1.2 }, { x: 0.8, y: -0.2 }, { x: 1, y: -1.2 }
    ]
  },
  bearish_rectangle: {
    name: 'Bearish Rectangle',
    direction: 'down',
    desc: 'Bearish Consolidation - Break DOWN',
    color: '#f43f5e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.2 },
      { x: 0.6, y: 1.2 }, { x: 0.8, y: 0.2 }, { x: 1, y: 1.2 }
    ]
  }
}

const PATTERNS: PatternType[] = [
  'head_and_shoulders', 'inverse_head_and_shoulders', 'double_top', 'double_bottom',
  'triple_top', 'triple_bottom', 'ascending_triangle', 'descending_triangle',
  'bullish_symmetrical_triangle', 'bearish_symmetrical_triangle', 'bull_flag', 'bear_flag',
  'bullish_pennant', 'bearish_pennant', 'falling_wedge', 'rising_wedge',
  'cup_and_handle', 'inverse_cup_and_handle', 'bullish_rectangle', 'bearish_rectangle'
]

interface GameState {
  phase: 'ready' | 'playing' | 'over'
  riderX: number
  riderY: number
  velY: number
  score: number
  targetScore: number
  cameraX: number
  cameraY: number
  currentPattern: PatternType | null
  currentSpeed: number
  lastChoice: 'up' | 'down' | 'none'
  streak: number
  passedChartCount: number
}

interface PatternSegment {
  id: number
  x: number
  y: number
  width: number
  type: 'chart' | 'connector'
  pattern: PatternType
  color: string
  correctDirection: 'up' | 'down' | 'none'
  junctionX: number
  junctionY: number
  predicted: boolean
  points: {x: number, y: number}[]
}

interface Junction {
  x: number
  yUp: number
  yDown: number
  active: boolean
  resolved: boolean
}

const RIDER_SIZE = 48
const JUMP_FORCE = 600
const VIEW_BOX_WIDTH = 1600
const VIEW_BOX_HEIGHT = 1000
const SEGMENT_WIDTH = 1000
const CONNECTOR_WIDTH = 400
const GAP_X = 100
const JUMP_Y = 200
const BASE_SPEED = 250

let segmentCounter = 0

export default function TrendRiderGame({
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
    riderX: 80,
    riderY: 250,
    velY: 0,
    score: 0,
    targetScore: 10,
    cameraX: 0,
    cameraY: 0,
    currentPattern: null,
    currentSpeed: BASE_SPEED,
    lastChoice: 'none',
    streak: 0,
    passedChartCount: 0
  })
  
  const [segments, setSegments] = useState<PatternSegment[]>([])
  const [junction, setJunction] = useState<Junction | null>(null)
  const [showFeedback, setShowFeedback] = useState<{type: 'correct' | 'wrong' | 'missed', text: string} | null>(null)
  
  const animationRef = useRef<number | null>(null)
  const lastTimeRef = useRef(0)
  const keys = useRef<Record<string, boolean>>({})

  const generateSegment = useCallback((startX: number, startY: number, type: 'chart' | 'connector'): PatternSegment => {
    segmentCounter++
    
    let pattern: PatternType
    if (type === 'chart') {
      pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)]
    } else {
      pattern = 'connector'
    }
    
    const info = PATTERN_INFO[pattern]
    const segmentWidth = type === 'chart' ? SEGMENT_WIDTH : CONNECTOR_WIDTH
    const amplitude = type === 'chart' ? 120 : 60
    
    const absolutePoints = info.points.map(p => ({
      x: startX + p.x * segmentWidth,
      y: startY + p.y * amplitude
    }))
    
    const junctionX = absolutePoints[absolutePoints.length - 1].x
    const junctionY = absolutePoints[absolutePoints.length - 1].y
    
    const themeColors = ['#10b981', '#f43f5e', '#3b82f6', '#f59e0b', '#8b5cf6', '#475569']
    const randomColor = type === 'chart' 
      ? themeColors[Math.floor(Math.random() * themeColors.length)]
      : '#cbd5e1'
    
    return {
      id: segmentCounter,
      x: startX,
      y: startY,
      width: segmentWidth,
      type,
      pattern,
      color: randomColor,
      correctDirection: info.direction,
      junctionX,
      junctionY,
      predicted: type === 'connector',
      points: absolutePoints
    }
  }, [])

  const initGameWorld = useCallback(() => {
    const initialSegments: PatternSegment[] = []
    let x = 50
    let y = 250
    let currentType: 'chart' | 'connector' = 'chart'
    
    for (let i = 0; i < 10; i++) {
      const seg = generateSegment(x, y, currentType)
      initialSegments.push(seg)
      
      if (currentType === 'chart') {
        x = seg.junctionX + GAP_X
        y = seg.junctionY + (seg.correctDirection === 'up' ? -JUMP_Y : JUMP_Y)
        currentType = 'connector'
      } else {
        x = seg.junctionX
        y = seg.junctionY
        currentType = 'chart'
      }
    }
    
    setSegments(initialSegments)
    const firstChart = initialSegments.find(s => s.type === 'chart')
    if (firstChart) {
      setJunction({
        x: firstChart.junctionX,
        yUp: firstChart.junctionY - JUMP_Y,
        yDown: firstChart.junctionY + JUMP_Y,
        active: false,
        resolved: false
      })
    }
    segmentCounter = 0
  }, [generateSegment])

  const startGame = useCallback(() => {
    initGameWorld()
    setState(prev => ({
      ...prev,
      phase: 'playing',
      riderX: 50,
      riderY: 250,
      velY: 0,
      score: 0,
      targetScore: 10,
      cameraX: -250,
      cameraY: 0,
      currentPattern: null,
      currentSpeed: BASE_SPEED,
      lastChoice: 'none',
      streak: 0,
      passedChartCount: 0
    }))
    setShowFeedback(null)
    lastTimeRef.current = 0
  }, [initGameWorld])

  const makeChoice = useCallback((choice: 'up' | 'down') => {
    if (!junction) return
    
    const currentSeg = segments.find(s => s.junctionX === junction.x && !s.predicted && s.type === 'chart')
    if (!currentSeg) return
    
    const distToJunction = currentSeg.junctionX - state.riderX
    if (distToJunction > 400 || distToJunction < -100) return
    
    const correctDir = currentSeg.correctDirection
    const isCorrect = correctDir === choice
    const points = isCorrect ? 100 + state.streak * 10 : 30
    
    setState(prev => {
      const nextPassedCount = prev.passedChartCount + 1
      let newSpeed = prev.currentSpeed
      if (nextPassedCount > 0 && nextPassedCount % 10 === 0) newSpeed *= 1.5
      
      return {
        ...prev,
        score: prev.score + points,
        passedChartCount: nextPassedCount,
        currentSpeed: isCorrect ? Math.max(BASE_SPEED, newSpeed - 20) : newSpeed + 30,
        lastChoice: choice,
        streak: isCorrect ? prev.streak + 1 : 0,
        velY: choice === 'up' ? -JUMP_FORCE : JUMP_FORCE,
        phase: nextPassedCount >= prev.targetScore ? 'over' : 'playing'
      }
    })
    
    if (state.passedChartCount + 1 >= state.targetScore) {
      setTimeout(() => onComplete(state.score + points), 1000)
    }
    
    onScore(points)
    
    setSegments(prev => prev.map(s => 
      s.id === currentSeg.id ? { ...s, predicted: true } : s
    ))
    
    setShowFeedback({ 
      type: isCorrect ? 'correct' : 'wrong', 
      text: isCorrect ? `Correct! +${points}` : `Wrong Direction! ACCELERATING!` 
    })
    setTimeout(() => setShowFeedback(null), 1500)
    
    const nextChart = segments.find(s => s.id > currentSeg.id && s.type === 'chart')
    if (nextChart) {
      setJunction({
        x: nextChart.junctionX,
        yUp: nextChart.junctionY - JUMP_Y,
        yDown: nextChart.junctionY + JUMP_Y,
        active: false,
        resolved: false
      })
    }
  }, [state.streak, state.riderX, junction, segments, onScore])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keys.current[e.key] = true
      if (e.code === 'ArrowUp' || e.key === 'w') {
        e.preventDefault()
        if (state.phase === 'ready') startGame()
        else if (state.phase === 'playing') makeChoice('up')
      } else if (e.code === 'ArrowDown' || e.key === 's') {
        e.preventDefault()
        if (state.phase === 'playing') makeChoice('down')
      }
    }
    const handleKeyUp = (e: KeyboardEvent) => { keys.current[e.key] = false }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [state.phase, startGame, makeChoice])

  useEffect(() => {
    if (state.phase !== 'playing' || isPaused) return
    const gameLoop = (timestamp: number) => {
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = timestamp
      
      setState(prev => {
        let { riderX, riderY, velY, cameraX, cameraY, currentSpeed } = prev
        currentSpeed += 3 * dt 
        let moveX = currentSpeed * dt
        const activeUnpredicted = segments.find(s => !s.predicted && s.type === 'chart')
        if (activeUnpredicted && riderX > activeUnpredicted.junctionX + 50) {
          setTimeout(() => onComplete(prev.score), 500)
          return { ...prev, phase: 'over' }
        }
        const currentSeg = segments.find(s => riderX >= s.x && riderX <= (s.type === 'chart' ? s.junctionX + 5 : s.junctionX))
        riderX += moveX
        if (velY !== 0) {
          riderY += velY * dt
          velY *= 0.96
          const nextSeg = segments.find(s => riderX >= s.x)
          if (nextSeg && Math.abs(velY) < 40) velY = 0
        } else if (currentSeg) {
          const pts = currentSeg.points
          for (let i = 0; i < pts.length - 1; i++) {
            if (riderX >= pts[i].x && riderX <= pts[i+1].x + 0.1) {
              const denominator = pts[i+1].x - pts[i].x
              const t = denominator === 0 ? 0 : (riderX - pts[i].x) / denominator
              riderY = pts[i].y + t * (pts[i+1].y - pts[i].y)
              break
            }
          }
        }
        cameraX = riderX - 500
        cameraY = riderY - VIEW_BOX_HEIGHT / 2
        return { ...prev, riderX, riderY, velY, cameraX, cameraY, currentPattern: currentSeg?.pattern || null }
      })

      setSegments(prevSegs => {
        const lastSeg = prevSegs[prevSegs.length - 1]
        if (lastSeg && lastSeg.junctionX < state.cameraX + VIEW_BOX_WIDTH + 1000) {
          const nextType = lastSeg.type === 'chart' ? 'connector' : 'chart'
          let nextX = lastSeg.type === 'chart' ? lastSeg.junctionX + GAP_X : lastSeg.junctionX
          let nextY = lastSeg.type === 'chart' ? lastSeg.junctionY + (lastSeg.correctDirection === 'up' ? -JUMP_Y : JUMP_Y) : lastSeg.junctionY
          return [...prevSegs.slice(-15), generateSegment(nextX, nextY, nextType)]
        }
        return prevSegs.filter(s => s.junctionX > state.cameraX - 400)
      })

      setJunction(prevJunction => {
         if (!prevJunction || prevJunction.x < state.riderX - 100) {
            const nextChart = segments.find(s => s.x > state.riderX - 50 && s.type === 'chart')
            if (nextChart) return { x: nextChart.junctionX, yUp: nextChart.junctionY - JUMP_Y, yDown: nextChart.junctionY + JUMP_Y, active: false, resolved: false }
         }
         return prevJunction
      })
      animationRef.current = requestAnimationFrame(gameLoop)
    }
    animationRef.current = requestAnimationFrame(gameLoop)
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current) }
  }, [state.phase, state.cameraX, state.riderX, isPaused, segments, generateSegment])

  const currentPatternInfo = state.currentPattern && state.currentPattern !== 'connector' ? PATTERN_INFO[state.currentPattern] : null

  return (
    <div className="relative w-full h-full bg-[#fafafa] overflow-hidden select-none">
      <svg
        width="100%"
        height="100%"
        viewBox={`${state.cameraX} ${state.cameraY} ${VIEW_BOX_WIDTH} ${VIEW_BOX_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0"
      >
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f8fafc" />
          </linearGradient>
        </defs>
        <rect x={state.cameraX} y={state.cameraY} width={VIEW_BOX_WIDTH} height={VIEW_BOX_HEIGHT} fill="url(#bgGradient)" />
        {Array.from({ length: 25 }).map((_, i) => (
          <line key={'v'+i} x1={Math.floor(state.cameraX / 100) * 100 + i * 100} y1={state.cameraY} x2={Math.floor(state.cameraX / 100) * 100 + i * 100} y2={state.cameraY + VIEW_BOX_HEIGHT} stroke="#e2e8f0" strokeWidth="1" opacity="0.3" />
        ))}
        {Array.from({ length: Math.ceil(VIEW_BOX_HEIGHT / 50) + 2 }).map((_, i) => (
          <line key={'h' + i} x1={state.cameraX} y1={Math.floor(state.cameraY / 50) * 50 + i * 50} x2={state.cameraX + VIEW_BOX_WIDTH} y2={Math.floor(state.cameraY / 50) * 50 + i * 50} stroke="#e2e8f0" strokeWidth="1" opacity="0.2" />
        ))}
        {segments.map((seg) => {
          const info = PATTERN_INFO[seg.pattern]
          const minY = Math.min(...seg.points.map(p => p.y))
          const maxY = Math.max(...seg.points.map(p => p.y))
          return (
            <g key={seg.id}>
              {seg.type === 'chart' && (
                <>
                  <line x1={seg.x} y1={minY} x2={seg.junctionX} y2={minY} stroke={seg.predicted ? '#cbd5e1' : info.color} strokeWidth="1.5" strokeDasharray="6,6" opacity={seg.predicted ? 0.2 : 0.4} />
                  <line x1={seg.x} y1={maxY} x2={seg.junctionX} y2={maxY} stroke={seg.predicted ? '#cbd5e1' : info.color} strokeWidth="1.5" strokeDasharray="6,6" opacity={seg.predicted ? 0.2 : 0.4} />
                </>
              )}
              <polyline points={seg.points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={seg.predicted ? '#e2e8f0' : seg.color} strokeWidth={seg.type === 'connector' ? "4" : "8"} strokeLinejoin="round" strokeLinecap="round" />
              {seg.type === 'chart' && (
                <g transform={`translate(${seg.x + 20}, ${minY - 20})`}>
                  <rect x="-8" y="-14" width="160" height="24" fill="white" stroke="#f1f5f9" rx="6" />
                  <text x="0" y="2" fill={seg.predicted ? '#94a3b8' : '#1e293b'} fontSize="12" fontWeight="black" textAnchor="start">{info.name}</text>
                </g>
              )}
            </g>
          )
        })}
        <g transform={`translate(${state.riderX - RIDER_SIZE/2}, ${state.riderY - RIDER_SIZE})`}>
          {/* Surfer Board */}
          <rect x="-10" y="25" width="68" height="8" fill="#1e293b" rx="4" />
          <path d="M -10 25 L -15 29 L -10 33 Z" fill="#1e293b" />
          
          {/* Surfer Character */}
          <rect x="18" y="0" width="12" height="24" fill="#3b82f6" rx="4" />
          <circle cx="24" cy="-6" r="8" fill="#1e293b" />
          <rect x="20" y="4" width="12" height="6" fill="#bae6fd" />
          
          {/* Flame / Thruster */}
          {state.velY !== 0 && (
            <path d="M 14 33 L 24 50 L 34 33 Z" fill="#f59e0b" opacity="0.8">
              <animate attributeName="d" values="M 14 33 L 24 50 L 34 33 Z; M 14 33 L 24 55 L 34 33 Z; M 14 33 L 24 50 L 34 33 Z" dur="0.1s" repeatCount="indefinite" />
            </path>
          )}
        </g>
      </svg>
      <div className="absolute top-6 left-6 right-6 flex justify-between items-start pointer-events-none">
        <div className="bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm px-6 py-3 rounded-2xl flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Profit Potential</span>
          <span className="text-2xl font-black text-slate-900 font-mono">${state.score.toLocaleString()}</span>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm px-6 py-3 rounded-2xl flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Progress</span>
            <span className="text-xl font-black text-blue-600 font-mono">{state.passedChartCount}/{state.targetScore}</span>
          </div>
          {state.streak > 1 && (
            <div className="bg-emerald-500 text-white px-4 py-1.5 rounded-full text-[11px] font-black shadow-lg animate-bounce">
              🔥 {state.streak} STREAK
            </div>
          )}
        </div>
      </div>
      {showFeedback && (
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 animate-in fade-in zoom-in duration-300">
          <div className={`px-10 py-5 rounded-[2rem] border-4 shadow-2xl ${showFeedback.type === 'correct' ? 'bg-emerald-500 border-white text-white' : 'bg-red-500 border-white text-white'}`}>
            <p className="text-2xl font-black italic uppercase tracking-tighter">{showFeedback.text}</p>
          </div>
        </div>
      )}
      {state.phase === 'ready' && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/95 backdrop-blur-sm z-50 p-6 overflow-auto">
          <div className="text-center space-y-8 max-w-sm">
            <div className="text-7xl">🛹</div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Trend Rider</h2>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">Surf the market patterns! Predict the breakout direction to maintain momentum and grow your capital.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                <span className="text-xl">⬆️</span>
                <p className="text-[10px] font-black text-slate-900 mt-2 uppercase">W / UP</p>
                <p className="text-[9px] text-slate-400">Bullish Breakout</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left">
                <span className="text-xl">⬇️</span>
                <p className="text-[10px] font-black text-slate-900 mt-2 uppercase">S / DOWN</p>
                <p className="text-[9px] text-slate-400">Bearish Breakout</p>
              </div>
            </div>
            <button onClick={startGame} className="w-full py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 uppercase tracking-widest">OPEN TRADE →</button>
          </div>
        </div>
      )}
      {state.phase === 'over' && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/95 backdrop-blur-md z-50 p-6">
          <div className="text-center space-y-8 max-w-sm">
            <div className="text-7xl">{state.passedChartCount >= state.targetScore ? '🏆' : '💀'}</div>
            <h2 className="text-4xl font-black text-slate-900 italic tracking-tighter uppercase">
              {state.passedChartCount >= state.targetScore ? 'Session Complete' : 'Market Crash'}
            </h2>
            <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100">
              <span className="text-[11px] font-black uppercase text-slate-400 block mb-1">Final Capital</span>
              <span className="text-5xl font-black text-slate-900 font-mono">${state.score.toLocaleString()}</span>
            </div>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest animate-pulse">Processing Results...</p>
            <p className="text-[11px] text-slate-400 font-medium">
              {state.passedChartCount >= state.targetScore 
                ? 'Excellent trend analysis! You\'ve successfully managed the session volatility.' 
                : 'You missed the breakout point. Always watch the patterns!'}
            </p>
          </div>
        </div>
      )}
      {state.phase === 'playing' && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-8 md:hidden">
          <button 
            onTouchStart={(e) => { e.preventDefault(); makeChoice('up') }} 
            className="w-20 h-20 rounded-full bg-emerald-500/90 shadow-xl text-white text-3xl flex items-center justify-center active:scale-90"
          >
            ↑
          </button>
          <button 
            onTouchStart={(e) => { e.preventDefault(); makeChoice('down') }} 
            className="w-20 h-20 rounded-full bg-red-500/90 shadow-xl text-white text-3xl flex items-center justify-center active:scale-90"
          >
            ↓
          </button>
        </div>
      )}
    </div>
  )
}
