'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

type CandleType = 
  | 'doji' | 'hammer' | 'shooting_star' 
  | 'marubozu_bull' | 'marubozu_bear' 
  | 'spinning_top' | 'dragonfly_doji' | 'gravestone_doji'
  | 'special_boom'

interface GridItem {
  id: string
  type: CandleType
  x: number
  y: number
  isNew?: boolean
  isMatched?: boolean
}

interface CandleMatchGameProps {
  onScore: (points: number) => void
  onComplete: (finalScore: number) => void
  isPaused: boolean
}

const GRID_SIZE = 8
const CELL_SIZE = 60
const ANIMATION_SPEED = 200 // ms
const TYPES: CandleType[] = [
  'doji', 'hammer', 'shooting_star', 
  'marubozu_bull', 'marubozu_bear', 
  'spinning_top', 'dragonfly_doji', 'gravestone_doji'
]

const CANDLE_META: Record<CandleType, { icon: string, color: string, name: string, desc: string }> = {
  doji: { 
    icon: '十字', color: '#94a3b8', name: 'Doji',
    desc: 'Giá mở và đóng bằng nhau. Thể hiện sự lưỡng lự của thị trường.'
  },
  hammer: { 
    icon: '🔨', color: '#22c55e', name: 'Hammer (Búa)',
    desc: 'Thân nến nhỏ, râu dưới dài. Tín hiệu đảo chiều TĂNG mạnh.'
  },
  shooting_star: { 
    icon: '🌠', color: '#ef4444', name: 'Shooting Star',
    desc: 'Thân nến nhỏ, râu trên dài. Tín hiệu đảo chiều GIẢM mạnh.'
  },
  marubozu_bull: { 
    icon: '🟩', color: '#10b981', name: 'Marubozu Tăng',
    desc: 'Nến thân dài, không có râu. Thể hiện lực MUA cực mạnh.'
  },
  marubozu_bear: { 
    icon: '🟥', color: '#dc2626', name: 'Marubozu Giảm',
    desc: 'Nến thân dài, không có râu. Thể hiện lực BÁN cực mạnh.'
  },
  spinning_top: {
    icon: '🎡', color: '#f59e0b', name: 'Spinning Top',
    desc: 'Thân nhỏ, râu trên dưới dài. Thị trường đang giằng co quyết liệt.'
  },
  dragonfly_doji: {
    icon: '🦋', color: '#06b6d4', name: 'Dragonfly Doji',
    desc: 'Giá mở/đóng/cao bằng nhau. Tín hiệu đảo chiều TĂNG tiềm năng.'
  },
  gravestone_doji: {
    icon: '🪦', color: '#8b5cf6', name: 'Gravestone Doji',
    desc: 'Giá mở/đóng/thấp bằng nhau. Tín hiệu đảo chiều GIẢM tiềm năng.'
  },
  special_boom: { 
    icon: '💥', color: '#f59e0b', name: 'Siêu Tăng Trưởng',
    desc: 'Phá vỡ mọi rào cản kỹ thuật!'
  }
}

const PATTERN_META: Record<string, { name: string, desc: string }> = {
  'Morning Star': {
    name: 'Morning Star (Sao Mai)',
    desc: 'Cụm 3 nến đảo chiều TĂNG cực mạnh tại đáy chu kỳ.'
  },
  'Evening Star': {
    name: 'Evening Star (Sao Hôm)',
    desc: 'Cụm 3 nến đảo chiều GIẢM cực mạnh tại đỉnh chu kỳ.'
  },
  'Three Soldiers': {
    name: '3 Chàng Lính Trắng',
    desc: '3 nến tăng liên tiếp. Xác nhận xu hướng TĂNG bền vững.'
  },
  'Three Crows': {
    name: '3 Con Quạ Đen',
    desc: '3 nến giảm liên tiếp. Xác nhận xu hướng GIẢM sâu.'
  }
}

export default function CandleMatchGame({ onScore, onComplete, isPaused }: CandleMatchGameProps) {
  const [grid, setGrid] = useState<GridItem[][]>([])
  const [selected, setSelected] = useState<{ x: number, y: number } | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(30)
  const [gamePhase, setGamePhase] = useState<'playing' | 'gameover'>('playing')
  const [learningLog, setLearningLog] = useState<{type?: CandleType, patternName?: string, count: number}[]>([])

  // Initialize grid with unique IDs
  const initializeGrid = useCallback(() => {
    const newGrid: GridItem[][] = []
    for (let y = 0; y < GRID_SIZE; y++) {
      newGrid[y] = []
      for (let x = 0; x < GRID_SIZE; x++) {
        let type: CandleType
        do {
          type = TYPES[Math.floor(Math.random() * TYPES.length)]
        } while (
          (x > 1 && newGrid[y][x - 1].type === type && newGrid[y][x - 2].type === type) ||
          (y > 1 && newGrid[y - 1][x].type === type && newGrid[y - 2][x].type === type)
        )
        newGrid[y][x] = { id: `init-${x}-${y}-${Date.now()}`, type, x, y }
      }
    }
    setGrid(newGrid)
    setScore(0)
    setMoves(30)
    setGamePhase('playing')
    setLearningLog([])
  }, [])

  useEffect(() => {
    initializeGrid()
  }, [initializeGrid])

  // Match detection (Standard Match-3 + Special 3-Candle Sequences)
  const findMatches = (currentGrid: GridItem[][]) => {
    const matches: { x: number, y: number, type: CandleType, isSequence?: boolean, seqName?: string }[] = []
    
    // 1. Standard same-item matches (Horizontal)
    for (let y = 0; y < GRID_SIZE; y++) {
      let matchCount = 1
      for (let x = 0; x < GRID_SIZE; x++) {
        if (x < GRID_SIZE - 1 && currentGrid[y][x].type === currentGrid[y][x + 1].type) {
          matchCount++
        } else {
          if (matchCount >= 3) {
            for (let i = 0; i < matchCount; i++) {
              matches.push({ x: x - i, y, type: currentGrid[y][x].type })
            }
          }
          matchCount = 1
        }
      }
    }
    
    // 2. Standard same-item matches (Vertical)
    for (let x = 0; x < GRID_SIZE; x++) {
      let matchCount = 1
      for (let y = 0; y < GRID_SIZE; y++) {
        if (y < GRID_SIZE - 1 && currentGrid[y][x].type === currentGrid[y + 1][x].type) {
          matchCount++
        } else {
          if (matchCount >= 3) {
            for (let i = 0; i < matchCount; i++) {
              matches.push({ x, y: y - i, type: currentGrid[y][x].type })
            }
          }
          matchCount = 1
        }
      }
    }

    // 3. Special 3-Candle Sequences (Horizontal only)
    const sequences = [
      { name: 'Morning Star', types: ['marubozu_bear', 'doji', 'marubozu_bull'] },
      { name: 'Evening Star', types: ['marubozu_bull', 'doji', 'marubozu_bear'] },
      { name: 'Three Soldiers', types: ['marubozu_bull', 'marubozu_bull', 'marubozu_bull'] },
      { name: 'Three Crows', types: ['marubozu_bear', 'marubozu_bear', 'marubozu_bear'] }
    ]

    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x <= GRID_SIZE - 3; x++) {
        const types = [currentGrid[y][x].type, currentGrid[y][x+1].type, currentGrid[y][x+2].type]
        sequences.forEach(seq => {
          if (types.every((t, i) => t === seq.types[i])) {
            matches.push({ x, y, type: currentGrid[y][x].type, isSequence: true, seqName: seq.name })
            matches.push({ x: x+1, y, type: currentGrid[y][x+1].type, isSequence: true, seqName: seq.name })
            matches.push({ x: x+2, y, type: currentGrid[y][x+2].type, isSequence: true, seqName: seq.name })
          }
        })
      }
    }
    
    return matches
  }

  // Handle board changes (cascading matches)
  const processMatches = useCallback(async (currentGrid: GridItem[][]): Promise<boolean> => {
    const matches = findMatches(currentGrid)
    if (matches.length === 0) return false

    // Log individual candle types
    const matchTypes = Array.from(new Set(matches.filter(m => !m.isSequence).map(m => m.type)))
    matchTypes.forEach(type => {
      setLearningLog(prev => [{ type, count: matches.filter(m => m.type === type && !m.isSequence).length }, ...prev].slice(0, 5))
    })

    // Log special sequences
    const sequences = Array.from(new Set(matches.filter(m => m.isSequence).map(m => m.seqName)))
    sequences.forEach(name => {
      if (name) {
        setLearningLog(prev => [{ patternName: name, count: 1 }, ...prev].slice(0, 5))
      }
    })

    // Calculate score
    const sequencePoints = matches.filter(m => m.isSequence).length * 30
    const normalPoints = matches.filter(m => !m.isSequence).length * 10
    const totalPoints = sequencePoints + normalPoints
    
    setScore(s => s + totalPoints)
    onScore(totalPoints)

    // PHASE 1: MARK MATCHED (Highlight)
    const highlightedGrid = [...currentGrid.map(row => [...row])]
    matches.forEach(m => {
      if (highlightedGrid[m.y] && highlightedGrid[m.y][m.x]) {
        highlightedGrid[m.y][m.x] = { ...highlightedGrid[m.y][m.x], isMatched: true }
      }
    })
    setGrid(highlightedGrid)

    // Wait for the player to see the highlight
    await new Promise(r => setTimeout(r, 600))

    // PHASE 2: REMOVE AND FALL
    const fallenGrid: GridItem[][] = []
    for (let x = 0; x < GRID_SIZE; x++) {
      const column = currentGrid.map(row => row[x]).filter(item => !matches.some(m => m.x === x && m.y === item.y))
      const missingCount = GRID_SIZE - column.length
      
      const newItems: GridItem[] = []
      for (let i = 0; i < missingCount; i++) {
        newItems.push({
          id: `new-${x}-${i}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          type: TYPES[Math.floor(Math.random() * TYPES.length)],
          x,
          y: i,
          isNew: true
        })
      }
      
      const fullColumn = [...newItems, ...column.map((item, idx) => ({ ...item, x, y: idx + missingCount, isMatched: false }))]
      fullColumn.forEach((item, idx) => {
        if (!fallenGrid[idx]) fallenGrid[idx] = []
        fallenGrid[idx][x] = item
      })
    }

    setGrid(fallenGrid)
    await new Promise(r => setTimeout(r, ANIMATION_SPEED + 100))
    
    // Recurse to check for new matches, but we already found one, so we will return true eventually
    await processMatches(fallenGrid)
    return true 
  }, [onScore])

  const handleCellClick = async (x: number, y: number) => {
    if (isProcessing || isPaused || gamePhase === 'gameover') return

    if (!selected) {
      setSelected({ x, y })
    } else {
      const dx = Math.abs(x - selected.x)
      const dy = Math.abs(y - selected.y)

      if ((dx === 1 && dy === 0) || (dx === 0 && dy === 1)) {
        setIsProcessing(true)
        setMoves(m => m - 1)
        
        const newGrid = [...grid.map(row => [...row])]
        const temp = newGrid[y][x]
        newGrid[y][x] = { ...newGrid[selected.y][selected.x], x, y }
        newGrid[selected.y][selected.x] = { ...temp, x: selected.x, y: selected.y }
        
        setGrid(newGrid)
        setSelected(null)
        await new Promise(r => setTimeout(r, ANIMATION_SPEED))

        const hasMatch = await processMatches(newGrid)
        
        if (!hasMatch) {
          const resetGrid = [...newGrid.map(row => [...row])]
          const temp2 = resetGrid[y][x]
          resetGrid[y][x] = { ...resetGrid[selected.y][selected.x], x, y }
          resetGrid[selected.y][selected.x] = { ...temp2, x: selected.x, y: selected.y }
          setGrid(resetGrid)
          await new Promise(r => setTimeout(r, ANIMATION_SPEED))
        }

        setIsProcessing(false)
        
        if (moves <= 1) {
          setGamePhase('gameover')
          onComplete(score)
        }
      } else {
        setSelected({ x, y })
      }
    }
  }

  return (
    <div className="flex flex-col items-center h-full bg-slate-950 overflow-y-auto relative font-sans text-slate-100 pb-12">
      {/* Header Info */}
      <div className="w-full max-w-md p-4 flex justify-between items-center z-10 sticky top-0 bg-slate-950/80 backdrop-blur-md">
        <div className="glass px-4 py-2 rounded-xl border border-slate-800">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Lợi nhuận</p>
          <p className="text-xl font-bold text-emerald-400 tabular-nums">${score.toLocaleString()}</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-slate-300">CANDLE MATCH</p>
        </div>
        <div className="glass px-4 py-2 rounded-xl border border-slate-800">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Lượt đi</p>
          <p className="text-xl font-bold text-amber-400 tabular-nums">{moves}</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start justify-center p-4">
        {/* Game Board */}
        <div 
          className="relative bg-slate-900/50 p-2 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-sm"
          style={{ width: GRID_SIZE * CELL_SIZE + 16, height: GRID_SIZE * CELL_SIZE + 16 }}
        >
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-20 pointer-events-none">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-slate-700" />
            ))}
          </div>

          {grid.map((row, y) => row.map((item, x) => {
            const meta = CANDLE_META[item.type] || { color: '#ffffff', name: 'Unknown', desc: '' }
            const isSelected = selected?.x === x && selected?.y === y
            const isMatched = item.isMatched
            
            return (
              <div
                key={item.id}
                onClick={() => handleCellClick(x, y)}
                className={`absolute flex items-center justify-center cursor-pointer transition-all duration-300 
                  ${isSelected ? 'scale-90 z-20' : 'hover:scale-105'}
                  ${isMatched ? 'z-30' : 'z-10'}
                `}
                style={{
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                  left: x * CELL_SIZE + 8,
                  top: y * CELL_SIZE + 8,
                  transition: isProcessing ? `all ${ANIMATION_SPEED}ms cubic-bezier(0.34, 1.56, 0.64, 1)` : 'all 0.2s ease-out',
                  opacity: isMatched ? 0.8 : 1,
                  transform: isMatched ? 'scale(1.2)' : undefined
                }}
              >
                {/* Highlight Ring for Matched Items */}
                {isMatched && (
                  <div className="absolute inset-1 rounded-xl border-2 border-white animate-ping opacity-100 z-40" />
                )}
                {isMatched && (
                  <div className="absolute inset-0 rounded-xl border-2 border-white shadow-[0_0_20px_white] z-40" />
                )}

                <div 
                  className={`w-[85%] h-[85%] rounded-lg flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300
                    ${isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'border border-white/5 bg-slate-800/50'}
                    ${isMatched ? 'bg-white/40 border-white shadow-[0_0_25px_white]' : ''}
                  `}
                  style={{
                    boxShadow: isSelected ? `0 0 20px ${meta.color}44` : isMatched ? '0 0 40px white' : 'none'
                  }}
                >
                  <div 
                    className="text-2xl filter drop-shadow-lg"
                    style={{ color: meta.color }}
                  >
                    {item.type === 'marubozu_bull' || item.type === 'marubozu_bear' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-4 h-10 rounded-sm" style={{ backgroundColor: meta.color }} />
                      </div>
                    ) : item.type === 'doji' ? (
                      <div className="relative w-8 h-8 flex items-center justify-center">
                        <div className="absolute w-6 h-[2px]" style={{ backgroundColor: meta.color }} />
                        <div className="absolute h-6 w-[2px]" style={{ backgroundColor: meta.color }} />
                      </div>
                    ) : item.type === 'hammer' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-4 rounded-sm" style={{ backgroundColor: meta.color }} />
                        <div className="w-[2px] h-6" style={{ backgroundColor: meta.color }} />
                      </div>
                    ) : item.type === 'shooting_star' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-[2px] h-6" style={{ backgroundColor: meta.color }} />
                        <div className="w-6 h-4 rounded-sm" style={{ backgroundColor: meta.color }} />
                      </div>
                    ) : item.type === 'spinning_top' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-[2px] h-3" style={{ backgroundColor: meta.color }} />
                        <div className="w-6 h-3 rounded-sm" style={{ backgroundColor: meta.color }} />
                        <div className="w-[2px] h-3" style={{ backgroundColor: meta.color }} />
                      </div>
                    ) : item.type === 'dragonfly_doji' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-[2px]" style={{ backgroundColor: meta.color }} />
                        <div className="w-[2px] h-8" style={{ backgroundColor: meta.color }} />
                      </div>
                    ) : item.type === 'gravestone_doji' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-[2px] h-8" style={{ backgroundColor: meta.color }} />
                        <div className="w-6 h-[2px]" style={{ backgroundColor: meta.color }} />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full animate-ping" style={{ backgroundColor: meta.color }} />
                    )}
                  </div>
                  <div 
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${meta.color} 0%, transparent 70%)` }}
                  />
                </div>
              </div>
            )
          }))}
        </div>

        {/* Learning Log Panel */}
        <div className="w-full max-w-[320px] space-y-4">
          <div className="glass p-4 rounded-2xl border border-slate-800">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Kiến thức nến Nhật
            </h3>
            
            <div className="space-y-3">
              {learningLog.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-xs text-slate-600 italic">Hãy tạo một chuỗi nến để xem định nghĩa kỹ thuật!</p>
                </div>
              ) : (
                learningLog.map((log, i) => {
                  const isPattern = !!log.patternName
                  const meta = isPattern ? PATTERN_META[log.patternName!] : CANDLE_META[log.type!]
                  
                  if (!meta) return null

                  return (
                    <div key={i} className={`p-3 rounded-xl border animate-in slide-in-from-right duration-300 
                      ${isPattern ? 'bg-amber-500/10 border-amber-500/50' : 'bg-slate-900/50 border-slate-800'}
                    `}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg" style={{ color: isPattern ? '#f59e0b' : (meta as any).color }}>
                          {isPattern ? '✨' : '●'}
                        </span>
                        <span className="text-xs font-bold text-white uppercase">{meta.name}</span>
                        {!isPattern && <span className="ml-auto text-[10px] text-slate-500">x{log.count}</span>}
                        {isPattern && <span className="ml-auto text-[10px] text-amber-500 font-bold">COMBO!</span>}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{meta.desc}</p>
                    </div>
                  )
                })
              )}
            </div>
          </div>

          <div className="glass p-4 rounded-2xl border border-slate-800">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Combo đặc biệt</h3>
            <ul className="text-[10px] text-slate-500 space-y-1">
              <li>• Match-4: Xóa toàn bộ hàng/cột</li>
              <li>• Match-5: Siêu tăng trưởng toàn bảng</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Hint */}
      <div className="mt-4 text-center max-w-xs px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-[10px] text-slate-300 font-medium">
          HÃY KẾT NỐI 3 CÂY NẾN CÙNG LOẠI ĐỂ HỌC TẬP!
        </div>
      </div>

      {/* Game Over Overlay */}
      {gamePhase === 'gameover' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-slate-950/80 animate-in fade-in duration-500">
          <div className="text-center p-8 glass rounded-3xl border border-slate-800 max-w-sm w-full mx-4 shadow-2xl">
            <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-500/30">
              <span className="text-4xl">💰</span>
            </div>
            <h2 className="text-2xl font-black text-white mb-2">HẾT LƯỢT ĐI!</h2>
            <p className="text-slate-400 text-sm mb-6">Bạn đã thu về khoản lợi nhuận cực lớn từ thị trường!</p>
            
            <div className="bg-slate-900/80 rounded-2xl p-6 mb-8 border border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Tổng Lợi Nhuận</p>
              <p className="text-4xl font-black text-emerald-400">${score.toLocaleString()}</p>
            </div>
            
            <button
              onClick={initializeGrid}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] active:scale-95"
            >
              TÁI ĐẦU TƯ (CHƠI LẠI)
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
