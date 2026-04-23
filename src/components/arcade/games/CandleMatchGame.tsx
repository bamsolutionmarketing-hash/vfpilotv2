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
    icon: '┼', color: '#64748b', name: 'Doji',
    desc: 'Open and close are almost equal. Shows market indecision.'
  },
  hammer: { 
    icon: '🔨', color: '#10b981', name: 'Hammer',
    desc: 'Small body, long lower wick. Strong bullish reversal signal.'
  },
  shooting_star: { 
    icon: '🌠', color: '#f43f5e', name: 'Shooting Star',
    desc: 'Small body, long upper wick. Strong bearish reversal signal.'
  },
  marubozu_bull: { 
    icon: '🟩', color: '#10b981', name: 'Bull Marubozu',
    desc: 'Long body, no wicks. Shows extreme buying pressure.'
  },
  marubozu_bear: { 
    icon: '🟥', color: '#f43f5e', name: 'Bear Marubozu',
    desc: 'Long body, no wicks. Shows extreme selling pressure.'
  },
  spinning_top: {
    icon: '🎡', color: '#f59e0b', name: 'Spinning Top',
    desc: 'Small body, long wicks. Intense struggle between bulls and bears.'
  },
  dragonfly_doji: {
    icon: '🦋', color: '#06b6d4', name: 'Dragonfly Doji',
    desc: 'Open/Close/High are equal. Potential bullish reversal.'
  },
  gravestone_doji: {
    icon: '🪦', color: '#8b5cf6', name: 'Gravestone Doji',
    desc: 'Open/Close/Low are equal. Potential bearish reversal.'
  },
  special_boom: { 
    icon: '💥', color: '#f59e0b', name: 'Market Breakout',
    desc: 'Breaking all technical barriers!'
  }
}

const PATTERN_META: Record<string, { name: string, desc: string }> = {
  'Morning Star': {
    name: 'Morning Star',
    desc: '3-candle bullish reversal pattern at the bottom of a trend.'
  },
  'Evening Star': {
    name: 'Evening Star',
    desc: '3-candle bearish reversal pattern at the top of a trend.'
  },
  'Three Soldiers': {
    name: 'Three White Soldiers',
    desc: '3 consecutive green candles. Confirms a strong uptrend.'
  },
  'Three Crows': {
    name: 'Three Black Crows',
    desc: '3 consecutive red candles. Confirms a strong downtrend.'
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

  const findMatches = (currentGrid: GridItem[][]) => {
    const matches: { x: number, y: number, type: CandleType, isSequence?: boolean, seqName?: string }[] = []
    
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

  const processMatches = useCallback(async (currentGrid: GridItem[][]): Promise<boolean> => {
    const matches = findMatches(currentGrid)
    if (matches.length === 0) return false

    const matchTypes = Array.from(new Set(matches.filter(m => !m.isSequence).map(m => m.type)))
    matchTypes.forEach(type => {
      setLearningLog(prev => [{ type, count: matches.filter(m => m.type === type && !m.isSequence).length }, ...prev].slice(0, 5))
    })

    const sequences = Array.from(new Set(matches.filter(m => m.isSequence).map(m => m.seqName)))
    sequences.forEach(name => {
      if (name) setLearningLog(prev => [{ patternName: name, count: 1 }, ...prev].slice(0, 5))
    })

    const sequencePoints = matches.filter(m => m.isSequence).length * 30
    const normalPoints = matches.filter(m => !m.isSequence).length * 10
    const totalPoints = sequencePoints + normalPoints
    
    setScore(s => s + totalPoints)
    onScore(totalPoints)

    const highlightedGrid = [...currentGrid.map(row => [...row])]
    matches.forEach(m => {
      if (highlightedGrid[m.y] && highlightedGrid[m.y][m.x]) {
        highlightedGrid[m.y][m.x] = { ...highlightedGrid[m.y][m.x], isMatched: true }
      }
    })
    setGrid(highlightedGrid)

    await new Promise(r => setTimeout(r, 600))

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
    <div className="relative w-full h-full bg-[#fafafa] overflow-hidden select-none flex flex-col items-center pb-12">
      <div className="w-full max-w-md p-6 flex justify-between items-center z-10 sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Capital</p>
          <p className="text-xl font-black text-slate-900 tabular-nums">${score.toLocaleString()}</p>
        </div>
        <div className="bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Moves</p>
          <p className="text-xl font-black text-blue-600 tabular-nums">{moves}</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center p-6 w-full max-w-6xl">
        <div 
          className="relative bg-white p-3 rounded-[2.5rem] border border-slate-100 shadow-xl"
          style={{ width: GRID_SIZE * CELL_SIZE + 24, height: GRID_SIZE * CELL_SIZE + 24 }}
        >
          <div className="absolute inset-3 grid grid-cols-8 grid-rows-8 opacity-40 pointer-events-none">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-slate-100" />
            ))}
          </div>

          {grid.map((row, y) => row.map((item, x) => {
            const meta = CANDLE_META[item.type] || { color: '#000000', name: 'Unknown', desc: '' }
            const isSelected = selected?.x === x && selected?.y === y
            const isMatched = item.isMatched
            
            return (
              <div
                key={item.id}
                onClick={() => handleCellClick(x, y)}
                className={`absolute flex items-center justify-center cursor-pointer transition-all duration-300 
                  ${isSelected ? 'scale-90 z-20' : 'hover:scale-105 active:scale-95'}
                  ${isMatched ? 'z-30' : 'z-10'}
                `}
                style={{
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                  left: x * CELL_SIZE + 12,
                  top: y * CELL_SIZE + 12,
                  transition: isProcessing ? `all ${ANIMATION_SPEED}ms cubic-bezier(0.34, 1.56, 0.64, 1)` : 'all 0.2s ease-out',
                }}
              >
                <div 
                  className={`w-[90%] h-[90%] rounded-2xl flex flex-col items-center justify-center relative transition-all duration-300
                    ${isSelected ? 'ring-4 ring-blue-100 bg-white shadow-xl' : 'bg-slate-50 border border-slate-100'}
                    ${isMatched ? 'bg-emerald-500 border-none scale-110 shadow-2xl shadow-emerald-500/40' : ''}
                  `}
                >
                  <div className="text-2xl" style={{ color: isMatched ? 'white' : meta.color }}>
                    {item.type === 'marubozu_bull' || item.type === 'marubozu_bear' ? (
                      <div className="w-5 h-10 rounded-sm" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                    ) : item.type === 'doji' ? (
                      <div className="relative w-8 h-8 flex items-center justify-center">
                        <div className="absolute w-6 h-[3px]" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                        <div className="absolute h-6 w-[3px]" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                      </div>
                    ) : item.type === 'hammer' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-7 h-4 rounded-sm" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                        <div className="w-[3px] h-6" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                      </div>
                    ) : item.type === 'shooting_star' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-[3px] h-6" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                        <div className="w-7 h-4 rounded-sm" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                      </div>
                    ) : item.type === 'spinning_top' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-[3px] h-3" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                        <div className="w-7 h-3 rounded-sm" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                        <div className="w-[3px] h-3" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                      </div>
                    ) : item.type === 'dragonfly_doji' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-7 h-[3px]" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                        <div className="w-[3px] h-8" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                      </div>
                    ) : item.type === 'gravestone_doji' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-[3px] h-8" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                        <div className="w-7 h-[3px]" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full" style={{ backgroundColor: isMatched ? 'white' : meta.color }} />
                    )}
                  </div>
                </div>
              </div>
            )
          }))}
        </div>

        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-lg">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Market Patterns
            </h3>
            
            <div className="space-y-4">
              {learningLog.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-[11px] text-slate-400 font-medium leading-relaxed italic">Match candles to learn technical analysis patterns.</p>
                </div>
              ) : (
                learningLog.map((log, i) => {
                  const isPattern = !!log.patternName
                  const meta = isPattern ? PATTERN_META[log.patternName!] : CANDLE_META[log.type!]
                  if (!meta) return null
                  return (
                    <div key={i} className={`p-4 rounded-2xl border transition-all duration-300 animate-in slide-in-from-right
                      ${isPattern ? 'bg-blue-50 border-blue-100' : 'bg-slate-50 border-slate-100'}
                    `}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-black text-slate-900 uppercase">{meta.name}</span>
                        {isPattern && <span className="ml-auto text-[10px] text-blue-600 font-black tracking-tighter">PATTERN!</span>}
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{meta.desc}</p>
                    </div>
                  )
                })
              )}
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-[2rem] text-white">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Expert Moves</h3>
            <ul className="text-[11px] space-y-2 font-medium opacity-80">
              <li className="flex gap-2"><span>⚡</span> Match 4 for a row clearance</li>
              <li className="flex gap-2"><span>🚀</span> Match 5 for market breakout</li>
            </ul>
          </div>
        </div>
      </div>

      {gamePhase === 'gameover' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-md animate-in fade-in duration-500">
          <div className="text-center p-10 bg-white rounded-[3rem] border border-slate-100 shadow-2xl max-w-sm w-full mx-6">
            <div className="text-6xl mb-6">📉</div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2 uppercase">Session Ended</h2>
            <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">Your trading session has concluded. High capital gains achieved!</p>
            
            <div className="bg-slate-50 rounded-[2rem] p-8 mb-10 border border-slate-100">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1">Final Capital</p>
              <p className="text-5xl font-black text-slate-900 font-mono">${score.toLocaleString()}</p>
            </div>
            
            <button
              onClick={initializeGrid}
              className="w-full py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 uppercase tracking-widest"
            >
              REINVEST CAPITAL ↻
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
