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
  | 'connector' // Thêm loại mới

interface Point2D {
  x: number // 0 to 1
  y: number // relative offset, scaled by amplitude (-1 is UP, 1 is DOWN)
}

const PATTERN_INFO: Record<PatternType, {
  name: string
  nameVi: string
  direction: 'up' | 'down' | 'none'
  desc: string
  color: string
  points: Point2D[]
}> = {
  connector: {
    name: 'Connector',
    nameVi: 'Thị trường đi ngang',
    direction: 'none',
    desc: 'Đoạn nghỉ',
    color: '#cbd5e1',
    points: [
      { x: 0, y: 0 }, { x: 0.25, y: -0.15 }, { x: 0.5, y: 0.1 }, { x: 0.75, y: -0.05 }, { x: 1, y: 0 }
    ]
  },
  head_and_shoulders: {
    name: 'Head and Shoulders',
    nameVi: 'Vai Đầu Vai',
    direction: 'down',
    desc: 'Đảo chiều giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: -0.6 }, { x: 0.3, y: 0 }, { x: 0.5, y: -1.2 },
      { x: 0.7, y: 0 }, { x: 0.85, y: -0.6 }, { x: 1, y: 0 }
    ]
  },
  inverse_head_and_shoulders: {
    name: 'Inverse Head and Shoulders',
    nameVi: 'Vai Đầu Vai Ngược',
    direction: 'up',
    desc: 'Đảo chiều tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: 0.6 }, { x: 0.3, y: 0 }, { x: 0.5, y: 1.2 },
      { x: 0.7, y: 0 }, { x: 0.85, y: 0.6 }, { x: 1, y: 0 }
    ]
  },
  double_top: {
    name: 'Double Top',
    nameVi: 'Hai Đỉnh (M)',
    direction: 'down',
    desc: 'Đảo chiều giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.25, y: -1 }, { x: 0.5, y: 0 }, { x: 0.75, y: -1 }, { x: 1, y: 0 }
    ]
  },
  double_bottom: {
    name: 'Double Bottom',
    nameVi: 'Hai Đáy (W)',
    direction: 'up',
    desc: 'Đảo chiều tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.25, y: 1 }, { x: 0.5, y: 0 }, { x: 0.75, y: 1 }, { x: 1, y: 0 }
    ]
  },
  triple_top: {
    name: 'Triple Top',
    nameVi: 'Ba Đỉnh',
    direction: 'down',
    desc: 'Đảo chiều giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: -1 }, { x: 0.3, y: 0 }, { x: 0.5, y: -1 },
      { x: 0.7, y: 0 }, { x: 0.85, y: -1 }, { x: 1, y: 0 }
    ]
  },
  triple_bottom: {
    name: 'Triple Bottom',
    nameVi: 'Ba Đáy',
    direction: 'up',
    desc: 'Đảo chiều tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: 1 }, { x: 0.3, y: 0 }, { x: 0.5, y: 1 },
      { x: 0.7, y: 0 }, { x: 0.85, y: 1 }, { x: 1, y: 0 }
    ]
  },
  ascending_triangle: {
    name: 'Ascending Triangle',
    nameVi: 'Tam Giác',
    direction: 'up',
    desc: 'Tích lũy tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.4 },
      { x: 0.6, y: -1.2 }, { x: 0.8, y: -0.6 }, { x: 1, y: -1.2 }
    ]
  },
  descending_triangle: {
    name: 'Descending Triangle',
    nameVi: 'Tam Giác',
    direction: 'down',
    desc: 'Tích lũy giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.4 },
      { x: 0.6, y: 1.2 }, { x: 0.8, y: 0.6 }, { x: 1, y: 1.2 }
    ]
  },
  bullish_symmetrical_triangle: {
    name: 'Bullish Symmetrical Triangle',
    nameVi: 'Tam Giác Cân',
    direction: 'up',
    desc: 'Tiếp diễn tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.2 },
      { x: 0.6, y: -0.8 }, { x: 0.8, y: -0.4 }, { x: 1, y: -0.6 }
    ]
  },
  bearish_symmetrical_triangle: {
    name: 'Bearish Symmetrical Triangle',
    nameVi: 'Tam Giác Cân',
    direction: 'down',
    desc: 'Tiếp diễn giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.2 },
      { x: 0.6, y: 0.8 }, { x: 0.8, y: 0.4 }, { x: 1, y: 0.6 }
    ]
  },
  bull_flag: {
    name: 'Bull Flag',
    nameVi: 'Cờ',
    direction: 'up',
    desc: 'Tiếp diễn tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.8 },
      { x: 0.6, y: -1.1 }, { x: 0.8, y: -0.7 }, { x: 1, y: -1 }
    ]
  },
  bear_flag: {
    name: 'Bear Flag',
    nameVi: 'Cờ',
    direction: 'down',
    desc: 'Tiếp diễn giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.8 },
      { x: 0.6, y: 1.1 }, { x: 0.8, y: 0.7 }, { x: 1, y: 1 }
    ]
  },
  bullish_pennant: {
    name: 'Bullish Pennant',
    nameVi: 'Cờ Đuôi Nheo',
    direction: 'up',
    desc: 'Tiếp diễn tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.6 },
      { x: 0.6, y: -1.0 }, { x: 0.8, y: -0.7 }, { x: 1, y: -0.9 }
    ]
  },
  bearish_pennant: {
    name: 'Bearish Pennant',
    nameVi: 'Cờ Đuôi Nheo',
    direction: 'down',
    desc: 'Tiếp diễn giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.2 }, { x: 0.4, y: 0.6 },
      { x: 0.6, y: 1.0 }, { x: 0.8, y: 0.7 }, { x: 1, y: 0.9 }
    ]
  },
  falling_wedge: {
    name: 'Falling Wedge',
    nameVi: 'Nêm',
    direction: 'up',
    desc: 'Đảo chiều/Tiếp diễn tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: 1.0 }, { x: 0.4, y: 0.5 },
      { x: 0.6, y: 1.2 }, { x: 0.8, y: 0.8 }, { x: 1, y: 1.3 }
    ]
  },
  rising_wedge: {
    name: 'Rising Wedge',
    nameVi: 'Nêm',
    direction: 'down',
    desc: 'Đảo chiều/Tiếp diễn giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.0 }, { x: 0.4, y: -0.5 },
      { x: 0.6, y: -1.2 }, { x: 0.8, y: -0.8 }, { x: 1, y: -1.3 }
    ]
  },
  cup_and_handle: {
    name: 'Cup and Handle',
    nameVi: 'Cốc Tay Cầm',
    direction: 'up',
    desc: 'Tiếp diễn tăng - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: 0.8 }, { x: 0.3, y: 1.5 }, { x: 0.5, y: 1.8 },
      { x: 0.7, y: 1.5 }, { x: 0.85, y: 0.5 }, { x: 0.95, y: 0.8 }, { x: 1, y: 0.6 }
    ]
  },
  inverse_cup_and_handle: {
    name: 'Inverse Cup and Handle',
    nameVi: 'Cốc Tay Cầm Ngược',
    direction: 'down',
    desc: 'Tiếp diễn giảm - Breakout XUỐNG',
    color: '#ef4444',
    points: [
      { x: 0, y: 0 }, { x: 0.15, y: -0.8 }, { x: 0.3, y: -1.5 }, { x: 0.5, y: -1.8 },
      { x: 0.7, y: -1.5 }, { x: 0.85, y: -0.5 }, { x: 0.95, y: -0.8 }, { x: 1, y: -0.6 }
    ]
  },
  bullish_rectangle: {
    name: 'Bullish Rectangle',
    nameVi: 'Chữ Nhật',
    direction: 'up',
    desc: 'Tích lũy chữ nhật - Breakout LÊN',
    color: '#22c55e',
    points: [
      { x: 0, y: 0 }, { x: 0.2, y: -1.2 }, { x: 0.4, y: -0.2 },
      { x: 0.6, y: -1.2 }, { x: 0.8, y: -0.2 }, { x: 1, y: -1.2 }
    ]
  },
  bearish_rectangle: {
    name: 'Bearish Rectangle',
    nameVi: 'Chữ Nhật',
    direction: 'down',
    desc: 'Tích lũy chữ nhật - Breakout XUỐNG',
    color: '#ef4444',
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
  color: string // New field for random color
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

  // Generate pattern segment
  const generateSegment = useCallback((startX: number, startY: number, type: 'chart' | 'connector'): PatternSegment => {
    segmentCounter++
    
    let pattern: PatternType
    if (type === 'chart') {
      pattern = segmentCounter <= 2 // Ensure first chart is predictable
        ? 'double_bottom' 
        : PATTERNS[Math.floor(Math.random() * PATTERNS.length)]
    } else {
      pattern = 'connector'
    }
    
    const info = PATTERN_INFO[pattern]
    const segmentWidth = type === 'chart' ? SEGMENT_WIDTH : CONNECTOR_WIDTH
    const amplitude = type === 'chart' ? 120 : 60
    
    // Normalize and scale points
    const absolutePoints = info.points.map(p => ({
      x: startX + p.x * segmentWidth,
      y: startY + p.y * amplitude
    }))
    
    const junctionX = absolutePoints[absolutePoints.length - 1].x
    const junctionY = absolutePoints[absolutePoints.length - 1].y
    
    // Random deceptive colors
    const deceptiveColors = ['#22c55e', '#ef4444', '#06b6d4', '#f59e0b', '#8b5cf6', '#ec4899']
    const randomColor = type === 'chart' 
      ? deceptiveColors[Math.floor(Math.random() * deceptiveColors.length)]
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

  // Initialize game world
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

  // Start game
  const startGame = useCallback(() => {
    initGameWorld()
    setState(prev => ({
      ...prev,
      phase: 'playing',
      riderX: 50,
      riderY: 250,
      velY: 0,
      score: 0,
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

  // Handle choice at junction
  const makeChoice = useCallback((choice: 'up' | 'down') => {
    if (!junction) return
    
    const currentSeg = segments.find(s => s.junctionX === junction.x && !s.predicted && s.type === 'chart')
    if (!currentSeg) return
    
    // Prevent predicting too early (e.g. while still on the previous connector)
    const distToJunction = currentSeg.junctionX - state.riderX
    if (distToJunction > 300 || distToJunction < -50) {
      return // Too far to make a choice
    }
    
    const correctDir = currentSeg.correctDirection
    const isCorrect = correctDir === choice
    const points = isCorrect ? 100 + state.streak * 10 : 30
    
    setState(prev => {
      const nextPassedCount = prev.passedChartCount + 1
      let newSpeed = prev.currentSpeed
      if (nextPassedCount > 0 && nextPassedCount % 10 === 0) {
        newSpeed *= 2
      }
      
      return {
        ...prev,
        score: prev.score + points,
        passedChartCount: nextPassedCount,
        currentSpeed: isCorrect ? Math.max(BASE_SPEED, newSpeed - 40) : newSpeed + 40,
        lastChoice: choice,
        streak: isCorrect ? prev.streak + 1 : 0,
        velY: choice === 'up' ? -JUMP_FORCE : JUMP_FORCE
      }
    })
    
    onScore(points)
    
    // Mark segment as predicted
    setSegments(prev => prev.map(s => 
      s.id === currentSeg.id ? { ...s, predicted: true } : s
    ))
    
    setShowFeedback({ 
      type: isCorrect ? 'correct' : 'wrong', 
      text: isCorrect ? `Chính xác! +${points}` : `Sai hướng! TĂNG TỐC!` 
    })
    setTimeout(() => setShowFeedback(null), 1500)
    
    // Move to next chart junction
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

  // Input handling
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
    
    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key] = false
    }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [state.phase, startGame, makeChoice])

  // Game loop
  useEffect(() => {
    if (state.phase !== 'playing' || isPaused) return
    
    const gameLoop = (timestamp: number) => {
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = timestamp
      
      setState(prev => {
        let { riderX, riderY, velY, cameraX, cameraY, currentSpeed } = prev
        
        // Passive speed increase over time (difficulty ramp)
        currentSpeed += 5 * dt 
        
        let moveX = currentSpeed * dt
        
        // Find current unpredicted CHART segment
        const activeUnpredicted = segments.find(s => !s.predicted && s.type === 'chart')
        
        // Check if player failed to make a choice before falling off the junction cliff
        if (activeUnpredicted && riderX > activeUnpredicted.junctionX) {
          return { ...prev, phase: 'over' }
        }
        
        // Find the segment the rider is currently sliding on
        const currentSeg = segments.find(s => 
          riderX >= s.x && riderX <= (s.type === 'chart' ? s.junctionX + 5 : s.junctionX)
        )
        
        riderX += moveX
        
        // Handle Y movement
        if (velY !== 0) {
          // Mid-air (jumping)
          riderY += velY * dt
          velY *= 0.95 // reduced damping for loftier jump
          
          // Snap to the next path if we've crossed the gap
          const nextSeg = segments.find(s => riderX >= s.x)
          if (nextSeg && Math.abs(velY) < 50) {
            velY = 0 // Stop jump
          }
        } else if (currentSeg) {
          // Surfing the path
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
        
        // Camera follow both X and Y
        // We want the rider at X = 500px from left
        cameraX = riderX - 500
        cameraY = riderY - VIEW_BOX_HEIGHT / 2
        
        return {
          ...prev,
          riderX,
          riderY,
          velY,
          cameraX,
          cameraY,
          currentPattern: currentSeg?.pattern || null
        }
      })
      
      // Generate new segments dynamically
      setSegments(prevSegs => {
        const lastSeg = prevSegs[prevSegs.length - 1]
        
        // Check using absolute camera bounds to trigger generation
        if (lastSeg && lastSeg.junctionX < state.cameraX + VIEW_BOX_WIDTH + 1000) {
          const nextType = lastSeg.type === 'chart' ? 'connector' : 'chart'
          let nextX: number
          let nextY: number
          
          if (lastSeg.type === 'chart') {
            nextX = lastSeg.junctionX + GAP_X
            nextY = lastSeg.junctionY + (lastSeg.correctDirection === 'up' ? -JUMP_Y : JUMP_Y)
          } else {
            nextX = lastSeg.junctionX
            nextY = lastSeg.junctionY
          }
          
          const newSeg = generateSegment(nextX, nextY, nextType)
          
          // Also update junction if we generated a new chart and we don't have one
          const updatedSegs = [...prevSegs.slice(-20), newSeg]
          
          return updatedSegs
        }
        return prevSegs.filter(s => s.junctionX > state.cameraX - 400)
      })
      
      // Update junction pointer if needed
      setJunction(prevJunction => {
         if (!prevJunction || prevJunction.x < state.riderX - 100) {
            // Find next chart
            const nextChart = segments.find(s => s.x > state.riderX - 50 && s.type === 'chart')
            if (nextChart) {
              return {
                x: nextChart.junctionX,
                yUp: nextChart.junctionY - JUMP_Y,
                yDown: nextChart.junctionY + JUMP_Y,
                active: false,
                resolved: false
              }
            }
         }
         return prevJunction
      })
      
      animationRef.current = requestAnimationFrame(gameLoop)
    }
    
    animationRef.current = requestAnimationFrame(gameLoop)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [state.phase, state.cameraX, state.riderX, isPaused, segments, generateSegment])

  // Touch controls
  const handleChoiceUp = () => {
    if (state.phase === 'ready') startGame()
    else if (state.phase === 'playing') makeChoice('up')
  }
  
  const handleChoiceDown = () => {
    if (state.phase === 'playing') makeChoice('down')
  }

  // Get current pattern info (Only show for charts)
  const currentPatternInfo = state.currentPattern && state.currentPattern !== 'connector' 
    ? PATTERN_INFO[state.currentPattern] 
    : null

  return (
    <div className="relative w-full h-full bg-surface-900 overflow-hidden select-none pb-20">
      {/* Game Canvas */}
      <svg
        width="100%"
        height="calc(100% - 80px)"
        viewBox={`${state.cameraX} ${state.cameraY} ${VIEW_BOX_WIDTH} ${VIEW_BOX_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0"
      >
        {/* Background */}
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* The background rect needs to stick to the camera to fill the screen */}
        <rect x={state.cameraX} y={state.cameraY} width={VIEW_BOX_WIDTH} height={VIEW_BOX_HEIGHT} fill="url(#bgGradient)" />
        
        {/* Grid lines - infinite scroll logic based on camera */}
        {Array.from({ length: 25 }).map((_, i) => (
          <line
            key={'v'+i}
            x1={Math.floor(state.cameraX / 100) * 100 + i * 100}
            y1={state.cameraY}
            x2={Math.floor(state.cameraX / 100) * 100 + i * 100}
            y2={state.cameraY + VIEW_BOX_HEIGHT}
            stroke="#334155"
            strokeWidth="1"
            opacity="0.3"
          />
        ))}
        {Array.from({ length: Math.ceil(VIEW_BOX_HEIGHT / 50) + 2 }).map((_, i) => (
          <line
            key={'h' + i}
            x1={state.cameraX}
            y1={Math.floor(state.cameraY / 50) * 50 + i * 50}
            x2={state.cameraX + VIEW_BOX_WIDTH}
            y2={Math.floor(state.cameraY / 50) * 50 + i * 50}
            stroke="#334155"
            strokeWidth="1"
            opacity="0.2"
          />
        ))}
        
        {/* Pattern Segments */}
        {segments.map((seg) => {
          const info = PATTERN_INFO[seg.pattern]
          
          const minY = Math.min(...seg.points.map(p => p.y))
          const maxY = Math.max(...seg.points.map(p => p.y))
          
          return (
            <g key={seg.id}>
              {/* Support/Resistance Lines (visual guides) ONLY FOR CHARTS */}
              {seg.type === 'chart' && (
                <>
                  <line
                    x1={seg.x}
                    y1={minY}
                    x2={seg.junctionX}
                    y2={minY}
                    stroke={seg.predicted ? '#475569' : info.color}
                    strokeWidth="1"
                    strokeDasharray="4,4"
                    opacity={seg.predicted ? 0.3 : 0.5}
                  />
                  <line
                    x1={seg.x}
                    y1={maxY}
                    x2={seg.junctionX}
                    y2={maxY}
                    stroke={seg.predicted ? '#475569' : info.color}
                    strokeWidth="1"
                    strokeDasharray="4,4"
                    opacity={seg.predicted ? 0.3 : 0.5}
                  />
                </>
              )}
            
              {/* Trend line connecting segment points */}
              <polyline
                points={seg.points.map(p => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke={seg.predicted ? '#64748b' : seg.color}
                strokeWidth={seg.type === 'connector' ? "3" : "6"}
                strokeLinejoin="round"
                strokeLinecap="round"
                filter={seg.predicted || seg.type === 'connector' ? '' : 'url(#glow)'}
              />
              
              {/* Pattern name label ONLY FOR CHARTS */}
              {seg.type === 'chart' && (
                <g transform={`translate(${seg.x + 20}, ${minY - 15})`}>
                  <rect x="-5" y="-12" width="100" height="18" fill="#1e293b" opacity="0.8" rx="4" />
                  <text
                    x={0}
                    y={0}
                    fill={seg.predicted ? '#64748b' : 'white'}
                    fontSize="11"
                    fontWeight="bold"
                  >
                    {info.nameVi}
                  </text>
                </g>
              )}
            </g>
          )
        })}
        
        {/* Junction Visual Guides (Hide after 10 patterns) */}
        {junction && state.phase === 'playing' && state.passedChartCount < 10 && (
          <g>
            {/* Junction indicator */}
            <circle
              cx={junction.x}
              cy={junction.yUp + JUMP_Y} // Which is junctionY
              r={15}
              fill="#06b6d4"
              opacity="0.3"
            >
              <animate attributeName="r" values="10;25;10" dur="1s" repeatCount="indefinite" />
            </circle>
            
            {/* Up Path Guide */}
            <path
              d={`M ${junction.x} ${junction.yUp + JUMP_Y} Q ${junction.x + GAP_X/2} ${junction.yUp + JUMP_Y} ${junction.x + GAP_X} ${junction.yUp}`}
              stroke="#22c55e"
              strokeWidth="2"
              strokeDasharray="4,4"
              fill="none"
              opacity="0.5"
            />
            <text x={junction.x + GAP_X/2} y={junction.yUp + JUMP_Y/2} fill="#22c55e" fontSize="12" fontWeight="bold" opacity="0.6">
              ↑
            </text>
            
            {/* Down Path Guide */}
            <path
              d={`M ${junction.x} ${junction.yDown - JUMP_Y} Q ${junction.x + GAP_X/2} ${junction.yDown - JUMP_Y} ${junction.x + GAP_X} ${junction.yDown}`}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="4,4"
              fill="none"
              opacity="0.5"
            />
             <text x={junction.x + GAP_X/2} y={junction.yDown - JUMP_Y/2} fill="#ef4444" fontSize="12" fontWeight="bold" opacity="0.6">
              ↓
            </text>
          </g>
        )}
        
        {/* Player (Rider) */}
        <g transform={`translate(${state.riderX}, ${state.riderY})`}>
          {/* Rider body */}
          <circle cx={0} cy={0} r={RIDER_SIZE / 2} fill="#fbbf24" stroke="white" strokeWidth="2" filter="url(#glow)" />
          {/* Direction indicator */}
          <text x={0} y={10} textAnchor="middle" fontSize="32">
            🏄‍♂️
          </text>
          {/* Engine trail */}
          <circle cx={-RIDER_SIZE / 2} cy={0} r={RIDER_SIZE / 6} fill="#06b6d4" opacity="0.6">
            <animate attributeName="r" values={`${RIDER_SIZE/8};${RIDER_SIZE/4};${RIDER_SIZE/8}`} dur="0.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0;0.8" dur="0.2s" repeatCount="indefinite" />
          </circle>
        </g>
        
        {/* Feedback overlay - Fixed relative to camera */}
        {showFeedback && (
          <g transform={`translate(${state.cameraX + VIEW_BOX_WIDTH / 2}, ${state.cameraY + 100})`}>
            <rect x="-120" y="-25" width="240" height="50" rx="10" 
              fill={showFeedback.type === 'correct' ? '#22c55e' : '#ef4444'} 
              opacity="0.9" 
            />
            <text x={0} y={5} textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
              {showFeedback.text}
            </text>
          </g>
        )}
      </svg>

      {/* HUD */}
      <div className="absolute top-2 left-2 right-2 flex justify-between items-start z-10">
        <div className="flex flex-col gap-1">
          <div className="glass px-3 py-1 rounded-lg">
            <span className="text-xs text-surface-400">Điểm:</span>
            <span className="ml-1 font-bold text-amber-400">{state.score}</span>
          </div>
          <div className="glass px-3 py-1 rounded-lg border border-surface-700">
            <span className="text-xs text-surface-400">Mô hình:</span>
            <span className="ml-1 font-bold text-white">{state.passedChartCount}</span>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          {state.streak > 0 && (
            <div className="glass px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/50">
              <span className="text-xs text-emerald-400 font-bold">🔥 Tinh Mắt x{state.streak}</span>
            </div>
          )}
          <div className="glass px-3 py-1 rounded-lg border border-surface-700">
            <span className="text-xs text-surface-400">Tốc độ: </span>
            <span className={`text-xs font-bold ${state.currentSpeed > BASE_SPEED ? 'text-red-400' : 'text-cyan-400'}`}>
              {Math.round(state.currentSpeed)}
            </span>
          </div>
        </div>
      </div>

      {/* Pattern Info Panel - Removed hints to deceive player */}
      {currentPatternInfo && state.phase === 'playing' && (
        <div className="absolute top-14 left-2 right-2 glass p-3 rounded-lg z-10 border border-surface-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-800 text-xl border border-surface-600">
              🔍
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-white">
                Mô hình: {currentPatternInfo.nameVi}
              </p>
              <p className="text-xs text-surface-400 mt-0.5">
                Hãy quan sát hình dáng biểu đồ để quyết định!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Persistent On-screen Controls (replaces the junction popup) */}
      {state.phase === 'playing' && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass p-3 rounded-xl z-20 text-center border border-surface-700 hidden md:flex items-center gap-4">
          <p className="text-surface-300 text-xs whitespace-nowrap">Bấm để nhảy <br/>(Tránh rớt vực ở cuối biểu đồ màu):</p>
          <div className="flex gap-2">
            <button
              onClick={handleChoiceUp}
              className="px-4 py-1.5 bg-surface-800 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded font-bold transition flex items-center gap-2"
            >
              <span className="bg-surface-700 px-1.5 rounded text-[10px] text-white">W / ↑</span> LÊN
            </button>
            <button
              onClick={handleChoiceDown}
              className="px-4 py-1.5 bg-surface-800 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded font-bold transition flex items-center gap-2"
            >
              <span className="bg-surface-700 px-1.5 rounded text-[10px] text-white">S / ↓</span> XUỐNG
            </button>
          </div>
        </div>
      )}

      {/* Ready Screen */}
      {state.phase === 'ready' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-900/95 z-30 pb-20 backdrop-blur-sm">
          <div className="text-6xl mb-4 drop-shadow-lg">📉🏄‍♂️📈</div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            Trend Rider
          </h2>
          <p className="text-surface-300 text-center max-w-md mb-6 text-sm leading-relaxed px-4">
            Trượt trên các đường nối màu trắng. <strong className="text-emerald-400">Nhảy LÊN/XUỐNG</strong> ở cuối các biểu đồ mô hình giá thực tế!
          </p>
          <div className="glass p-5 rounded-xl mb-8 text-sm text-surface-300 max-w-sm border border-surface-700 shadow-xl space-y-2">
            <p className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2">🎯 <span className="text-emerald-400 font-bold">Đúng:</span></span>
              <span className="text-right">+100 điểm & Giữ tốc độ gốc</span>
            </p>
            <p className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2">⚠️ <span className="text-amber-400 font-bold">Sai:</span></span>
              <span className="text-right">+30 điểm & Bị <strong className="text-red-400">TĂNG TỐC ĐỘ</strong></span>
            </p>
            <p className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2">💀 <span className="text-red-400 font-bold">Quên nhảy:</span></span>
              <span className="text-right">Game Over</span>
            </p>
          </div>
          <button
            onClick={startGame}
            className="px-10 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-full font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.4)] transform transition hover:scale-105 active:scale-95"
          >
            Bắt đầu trượt!
          </button>
        </div>
      )}

      {/* Game Over Screen */}
      {state.phase === 'over' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-900/95 z-30 pb-20 backdrop-blur-sm">
          <div className="text-6xl mb-4 drop-shadow-lg animate-bounce">💥</div>
          <h2 className="text-3xl font-black text-white mb-6">Cháy Tài Khoản!</h2>
          <div className="glass p-6 rounded-xl text-center mb-8 border border-surface-700 shadow-xl">
            <p className="text-surface-400 text-sm mb-1">Tổng lợi nhuận</p>
            <p className="text-amber-400 font-black text-4xl mb-4">{state.score} <span className="text-lg">pts</span></p>
            {state.streak > 2 && (
              <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-lg p-2">
                <p className="text-emerald-400 text-sm font-bold">🔥 Streak kỷ lục: x{state.streak}</p>
              </div>
            )}
          </div>
          <button
            onClick={startGame}
            className="px-10 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full font-bold text-lg shadow-[0_0_20px_rgba(16,185,129,0.4)] transform transition hover:scale-105 active:scale-95"
          >
            Nạp thêm tiền (Chơi lại)
          </button>
        </div>
      )}

      {/* Mobile Controls */}
      {state.phase === 'playing' && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-8 md:hidden z-20">
          <button
            onTouchStart={handleChoiceUp}
            className="w-20 h-20 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 text-white text-3xl font-bold active:from-emerald-500 active:to-emerald-700 shadow-[0_10px_20px_rgba(16,185,129,0.4)] transform transition active:scale-95 border-4 border-emerald-300"
          >
            ↑
          </button>
          <button
            onTouchStart={handleChoiceDown}
            className="w-20 h-20 rounded-full bg-gradient-to-b from-red-400 to-red-600 text-white text-3xl font-bold active:from-red-500 active:to-red-700 shadow-[0_10px_20px_rgba(239,68,68,0.4)] transform transition active:scale-95 border-4 border-red-300"
          >
            ↓
          </button>
        </div>
      )}

      {/* Start hint */}
      {state.phase === 'ready' && (
        <div className="absolute bottom-24 left-0 right-0 text-center md:hidden z-20 animate-pulse">
          <p className="text-cyan-400 text-sm font-medium bg-surface-900/50 inline-block px-4 py-1 rounded-full border border-cyan-500/30">
            Chạm để bắt đầu
          </p>
        </div>
      )}
    </div>
  )
}
