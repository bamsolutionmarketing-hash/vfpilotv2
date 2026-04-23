'use client'

import { useState, useEffect, useCallback } from 'react'

interface MarginSweeperProps {
  onScore: (points: number) => void
  onComplete: (finalScore: number) => void
  isPaused: boolean
}

type CellValue = number | 'mine'
type CellState = 'hidden' | 'revealed' | 'flagged'

interface Cell {
  value: CellValue
  state: CellState
  x: number
  y: number
}

const GRID_SIZE = 16
const LEVERAGE_CONFIG = {
  1: { mines: 35, multiplier: 1, label: 'X1', risk: 'Low', lives: 5 },
  10: { mines: 50, multiplier: 10, label: 'X10', risk: 'Medium', lives: 3 },
  50: { mines: 65, multiplier: 50, label: 'X50', risk: 'High', lives: 2 },
  100: { mines: 90, multiplier: 100, label: 'X100', risk: 'Extreme', lives: 1 },
}

export default function MarginSweeperGame({ onScore, onComplete, isPaused }: MarginSweeperProps) {
  const [leverage, setLeverage] = useState<keyof typeof LEVERAGE_CONFIG>(1)
  const [grid, setGrid] = useState<Cell[][]>([])
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'lost' | 'won'>('idle')
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(0)
  const [flagsUsed, setFlagsUsed] = useState(0)
  const [lives, setLives] = useState(1)
  const [marketEvent, setMarketEvent] = useState<{ name: string, type: 'bull' | 'bear', desc: string, detail: string } | null>(null)
  const [isScannerActive, setIsScannerActive] = useState(false)
  const [lastChoiceResult, setLastChoiceResult] = useState<{ success: boolean, message: string } | null>(null)

  const NEWS_DATABASE = [
    { name: 'FED Interest Rate Hike', type: 'bear', desc: 'Interest rates rise, reducing liquidity.', detail: 'BEARISH: Cash moves out of risky assets.' },
    { name: 'SEC Approves Spot ETF', type: 'bull', desc: 'Institutional money floods the market.', detail: 'BULLISH: Strong long-term growth catalyst.' },
    { name: 'CPI Cooling Down', type: 'bull', desc: 'Inflation dropping faster than expected.', detail: 'BULLISH: Pressure on rate hikes eases.' },
    { name: 'Major Exchange Outage', type: 'bear', desc: 'Large exchange experiences technical issues.', detail: 'BEARISH: Panic spreads in the market.' },
    { name: 'Whale Alert: 50k BTC Move', type: 'bear', desc: 'Whale moving large amounts to exchanges.', detail: 'BEARISH: Potential selling pressure.' },
    { name: 'Tech Giant Adopts Crypto', type: 'bull', desc: 'Apple integrates digital asset payments.', detail: 'BULLISH: Widespread adoption catalyst.' },
    { name: 'GDP Growth Beats Expectation', type: 'bull', desc: 'Economy growing more stably than forecast.', detail: 'BULLISH: Healthy economic outlook.' },
    { name: 'Geopolitical Conflict', type: 'bear', desc: 'Geopolitical tensions rising.', detail: 'BEARISH: Investors flee to safe havens (Gold/USD).' },
    { name: 'Halving Event Approaching', type: 'bull', desc: 'Supply about to be cut in half.', detail: 'BULLISH: Supply/demand law drives price.' },
    { name: 'Regulatory Crackdown', type: 'bear', desc: 'Government tightens asset regulations.', detail: 'BEARISH: Regulatory hurdles increasing.' },
    { name: 'Jobless Claims Surge', type: 'bear', desc: 'Unemployment numbers spike unexpectedly.', detail: 'BEARISH: Signs of economic recession.' },
    { name: 'ZK Proof Breakthrough', type: 'bull', desc: 'New privacy tech being implemented.', detail: 'BULLISH: Tech breakthrough increases value.' },
  ]

  useEffect(() => {
    if (gameState !== 'playing' || isPaused) return
    
    const triggerEvent = () => {
      if (marketEvent) return
      const event = NEWS_DATABASE[Math.floor(Math.random() * NEWS_DATABASE.length)]
      setMarketEvent(event as any)
      setLastChoiceResult(null)
      
      setTimeout(() => {
        setMarketEvent(prev => prev?.name === event.name ? null : prev)
      }, 10000)
    }

    const interval = setInterval(() => {
      if (Math.random() > 0.5) triggerEvent()
    }, 15000)

    return () => clearInterval(interval)
  }, [gameState, isPaused, marketEvent])

  const initBoard = useCallback((lev: keyof typeof LEVERAGE_CONFIG) => {
    const config = LEVERAGE_CONFIG[lev]
    const newGrid: Cell[][] = Array(GRID_SIZE).fill(null).map((_, y) => 
      Array(GRID_SIZE).fill(null).map((_, x) => ({
        value: 0,
        state: 'hidden',
        x,
        y
      }))
    )

    let minesPlanted = 0
    while (minesPlanted < config.mines) {
      const rx = Math.floor(Math.random() * GRID_SIZE)
      const ry = Math.floor(Math.random() * GRID_SIZE)
      if (newGrid[ry][rx].value !== 'mine') {
        newGrid[ry][rx].value = 'mine'
        minesPlanted++
      }
    }

    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        if (newGrid[y][x].value === 'mine') continue
        let count = 0
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = y + dy, nx = x + dx
            if (ny >= 0 && ny < GRID_SIZE && nx >= 0 && nx < GRID_SIZE) {
              if (newGrid[ny][nx].value === 'mine') count++
            }
          }
        }
        newGrid[y][x].value = count
      }
    }

    setGrid(newGrid)
    setGameState('playing')
    setScore(0)
    setTime(0)
    setFlagsUsed(0)
    setLives(config.lives)
    setMarketEvent(null)
    setLastChoiceResult(null)
    setIsScannerActive(false)
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (gameState === 'playing' && !isPaused) {
      interval = setInterval(() => setTime(t => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [gameState, isPaused])

  const revealAllMines = (currentGrid: Cell[][]) => {
    currentGrid.forEach(row => row.forEach(cell => {
      if (cell.value === 'mine') cell.state = 'revealed'
    }))
    setGrid([...currentGrid])
  }

  const reveal = (x: number, y: number, currentGrid: Cell[][]) => {
    if (x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE) return
    const cell = currentGrid[y][x]
    if (cell.state !== 'hidden') return

    cell.state = 'revealed'
    
    if (cell.value === 'mine') {
      setLives(prev => {
        const next = prev - 1
        if (next <= 0) {
          setGameState('lost')
          revealAllMines(currentGrid)
          setTimeout(() => onComplete(score), 1500)
        }
        return next
      })
      return
    }

    const profit = (typeof cell.value === 'number' ? (cell.value + 1) : 0) * LEVERAGE_CONFIG[leverage].multiplier
    setScore(s => s + profit)
    onScore(profit)

    if (cell.value === 0) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          reveal(x + dx, y + dy, currentGrid)
        }
      }
    }
  }

  const handleCellClick = (x: number, y: number) => {
    if (gameState !== 'playing' || isPaused) return
    if (grid[y][x].state === 'flagged') return

    const newGrid = [...grid.map(row => [...row])]
    
    if (isScannerActive) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const ny = y + dy, nx = x + dx
          if (ny >= 0 && ny < GRID_SIZE && nx >= 0 && nx < GRID_SIZE) {
            const cell = newGrid[ny][nx]
            if (cell.state === 'hidden') {
              if (cell.value === 'mine') {
                cell.state = 'flagged'
                setFlagsUsed(f => f + 1)
              } else {
                reveal(nx, ny, newGrid)
              }
            }
          }
        }
      }
      setIsScannerActive(false)
    } else {
      reveal(x, y, newGrid)
    }
    
    setGrid(newGrid)

    const hiddenNonMines = newGrid.flat().filter(c => c.value !== 'mine' && c.state !== 'revealed')
    if (hiddenNonMines.length === 0 && gameState === 'playing') {
      setGameState('won')
      const winBonus = 1000 * LEVERAGE_CONFIG[leverage].multiplier
      setScore(s => s + winBonus)
      onScore(winBonus)
      setTimeout(() => onComplete(score + winBonus), 2000)
    }
  }

  const handleRightClick = (e: React.MouseEvent, x: number, y: number) => {
    e.preventDefault()
    if (gameState !== 'playing' || isPaused) return
    if (grid[y][x].state === 'revealed') return

    const newGrid = [...grid.map(row => [...row])]
    const cell = newGrid[y][x]
    if (cell.state === 'flagged') {
      cell.state = 'hidden'
      setFlagsUsed(f => f - 1)
    } else {
      cell.state = 'flagged'
      setFlagsUsed(f => f + 1)
    }
    setGrid(newGrid)
  }

  const handleMarketChoice = (choice: 'buy' | 'sell') => {
    if (!marketEvent) return

    const isCorrect = (marketEvent.type === 'bull' && choice === 'buy') || 
                      (marketEvent.type === 'bear' && choice === 'sell')

    if (isCorrect) {
      const newGrid = [...grid.map(row => [...row])]
      const hiddenMines = newGrid.flat().filter(c => c.value === 'mine' && c.state === 'hidden')
      if (hiddenMines.length > 0) {
        const target = hiddenMines[Math.floor(Math.random() * hiddenMines.length)]
        target.state = 'flagged'
        setFlagsUsed(f => f + 1)
        setGrid(newGrid)
        const bonus = 100 * LEVERAGE_CONFIG[leverage].multiplier
        setScore(s => s + bonus)
        onScore(bonus)
        setLastChoiceResult({ success: true, message: `Correct! ${marketEvent.detail} Disarmed 1 mine (TP).` })
      } else {
        setLastChoiceResult({ success: true, message: `Correct! ${marketEvent.detail}` })
      }
    } else {
      setScore(s => Math.max(0, s - 50 * LEVERAGE_CONFIG[leverage].multiplier))
      setLastChoiceResult({ success: false, message: `Mistake! ${marketEvent.detail} Fees deducted.` })
    }
    
    setMarketEvent(null)
    setTimeout(() => setLastChoiceResult(null), 5000)
  }

  const buyTool = (type: 'scanner' | 'hedge') => {
    if (gameState !== 'playing') return
    const costs = { scanner: 200 * (leverage as number), hedge: 500 * (leverage as number) }
    if (score < costs[type]) return

    setScore(s => s - costs[type])
    if (type === 'scanner') setIsScannerActive(true)
    if (type === 'hedge') setLives(l => l + 1)
  }

  const getNumberColor = (val: number) => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#475569']
    return colors[val - 1] || '#0f172a'
  }

  return (
    <div className="flex flex-col lg:flex-row items-start justify-center h-full bg-[#fafafa] overflow-y-auto font-sans text-slate-900 p-4 md:p-8 gap-8">
      {/* Sidebar: News & Tools */}
      <div className="w-full lg:w-80 flex flex-col gap-6 lg:sticky lg:top-0">
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm min-h-[250px] flex flex-col">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Market Terminal
          </h3>
          
          <div className="flex-1 flex flex-col justify-center">
            {marketEvent ? (
              <div className="animate-in slide-in-from-left duration-500 flex flex-col gap-5">
                <div className={`p-4 rounded-2xl border-2 ${
                  marketEvent.type === 'bull' ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'
                }`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{marketEvent.type === 'bull' ? '🐂' : '🐻'}</span>
                    <p className="text-xs font-black uppercase text-slate-900 leading-tight">{marketEvent.name}</p>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-relaxed font-medium">{marketEvent.desc}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleMarketChoice('buy')}
                    className="py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-black rounded-xl transition-all shadow-lg shadow-emerald-500/10 active:scale-95"
                  >
                    BUY
                  </button>
                  <button
                    onClick={() => handleMarketChoice('sell')}
                    className="py-3 bg-red-500 hover:bg-red-600 text-white text-[11px] font-black rounded-xl transition-all shadow-lg shadow-red-500/10 active:scale-95"
                  >
                    SELL
                  </button>
                </div>
              </div>
            ) : lastChoiceResult ? (
              <div className={`p-5 rounded-2xl border text-center animate-in zoom-in duration-300 ${
                lastChoiceResult.success ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-red-50 border-red-100 text-red-600'
              }`}>
                <p className="text-3xl mb-3">{lastChoiceResult.success ? '✅' : '❌'}</p>
                <p className="text-[11px] font-black leading-tight uppercase mb-2">{lastChoiceResult.success ? 'Success' : 'Failed'}</p>
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{lastChoiceResult.message}</p>
              </div>
            ) : (
              <div className="text-center space-y-4 opacity-40">
                <div className="w-10 h-10 border-4 border-slate-100 border-t-blue-500 rounded-full animate-spin mx-auto" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scanning signals...</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-5">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Tool Station</h3>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => buyTool('scanner')}
              disabled={score < 200 * (leverage as number) || isScannerActive}
              className={`flex items-center justify-between px-4 py-3 rounded-xl border text-[10px] font-bold transition-all ${
                isScannerActive ? 'bg-blue-500 text-white border-blue-600 shadow-lg shadow-blue-500/20' : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-blue-300'
              }`}
            >
              <span>🔭 SCANNER</span>
              <span className="opacity-60">${(200 * (leverage as number)).toLocaleString()}</span>
            </button>
            <button
              onClick={() => buyTool('hedge')}
              disabled={score < 500 * (leverage as number)}
              className="flex items-center justify-between px-4 py-3 rounded-xl border bg-slate-50 border-slate-100 text-slate-400 hover:border-red-300 text-[10px] font-bold transition-all"
            >
              <span>🛡️ HEDGE</span>
              <span className="opacity-60">${(500 * (leverage as number)).toLocaleString()}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-2xl w-full flex flex-col items-center gap-6">
        {/* HUD */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl border border-slate-100">
            {(Object.keys(LEVERAGE_CONFIG) as unknown as Array<keyof typeof LEVERAGE_CONFIG>).map((lev) => (
              <button
                key={lev}
                disabled={gameState === 'playing'}
                onClick={() => setLeverage(lev)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all ${
                  leverage === lev 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                    : 'bg-transparent text-slate-400 hover:text-slate-600 disabled:opacity-50'
                }`}
              >
                {LEVERAGE_CONFIG[lev].label}
              </button>
            ))}
          </div>

          <div className="flex gap-8 items-center px-4">
            <div className="text-center">
              <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-black mb-1">Stop Loss</p>
              <div className="flex gap-1 justify-center">
                {Array.from({ length: Math.max(lives, LEVERAGE_CONFIG[leverage].lives) }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-4 rounded-full transition-all duration-500 ${i < lives ? 'bg-red-500 shadow-sm' : 'bg-slate-100'}`} 
                  />
                ))}
              </div>
            </div>
            <div className="text-center border-l border-slate-100 pl-8">
              <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-black mb-1">Profit</p>
              <p className="text-xl font-mono font-bold text-emerald-500 tabular-nums">
                ${score.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Board Area */}
        <div className="relative">
          {gameState === 'playing' && (
            <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[9px] font-black z-30 border shadow-sm transition-all duration-500 ${
              leverage >= 50 ? 'bg-red-500 text-white border-red-600 animate-pulse' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
            }`}>
              {leverage >= 50 ? '⚠️ HIGH VOLATILITY' : 'LOW VOLATILITY'}
            </div>
          )}

          {gameState === 'idle' ? (
            <div className="w-full max-w-[500px] aspect-square bg-white rounded-[3rem] border border-slate-100 shadow-sm flex flex-col items-center justify-center p-12 text-center">
              <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 mb-6">
                <span className="text-5xl">🏦</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-3">Margin Sweeper</h2>
              <p className="text-sm text-slate-500 font-medium max-w-sm mb-10 leading-relaxed">
                Train your fundamental analysis by reacting to news signals to optimize profit and reduce risk.
              </p>
              <button
                onClick={() => initBoard(leverage)}
                className="group relative px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
              >
                OPEN POSITION
              </button>
            </div>
          ) : (
            <div 
              className={`grid gap-1 p-2 bg-white rounded-[2rem] border shadow-sm relative overflow-hidden transition-all duration-700
                ${leverage >= 50 ? 'border-red-200' : leverage >= 10 ? 'border-amber-200' : 'border-slate-100'}
              `}
              style={{ 
                gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                width: 'min(92vw, 580px)',
                aspectRatio: '1/1'
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                <span className="text-[140px] font-black rotate-12 text-slate-900">{LEVERAGE_CONFIG[leverage].label}</span>
              </div>

              {grid.flat().map((cell) => (
                <div
                  key={`${cell.x}-${cell.y}`}
                  onClick={() => handleCellClick(cell.x, cell.y)}
                  onContextMenu={(e) => handleRightClick(e, cell.x, cell.y)}
                  className={`
                    flex items-center justify-center rounded-sm transition-all duration-300 cursor-pointer select-none z-10
                    ${cell.state === 'hidden' ? 'bg-slate-100 hover:bg-slate-200' : ''}
                    ${cell.state === 'revealed' ? (cell.value === 'mine' ? 'bg-red-500' : 'bg-slate-50') : ''}
                    ${cell.state === 'flagged' ? 'bg-amber-100 ring-1 ring-amber-300' : ''}
                  `}
                >
                  {cell.state === 'revealed' && (
                    cell.value === 'mine' ? (
                      <span className="animate-bounce scale-[0.6]">💥</span>
                    ) : (
                      cell.value > 0 && (
                        <span 
                          className="text-[9px] md:text-[11px] font-black leading-none"
                          style={{ color: getNumberColor(cell.value) }}
                        >
                          {cell.value}
                        </span>
                      )
                    )
                  )}
                  {cell.state === 'flagged' && <span className="text-amber-600 font-bold text-[7px] md:text-[9px]">TP</span>}
                </div>
              ))}

              {gameState === 'lost' && (
                <div className="absolute inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-white/40 animate-in fade-in duration-700">
                  <div className="text-center p-10 bg-white rounded-[3rem] border border-slate-100 shadow-2xl max-w-sm mx-4">
                    <p className="text-5xl mb-6">📉</p>
                    <h2 className="text-2xl font-black text-slate-900 mb-2 uppercase italic tracking-tight">Liquidated</h2>
                    <p className="text-slate-500 font-medium text-sm mb-8 leading-relaxed">Account liquidated. Train your analysis skills to manage risk better.</p>
                    <button
                      onClick={() => initBoard(leverage)}
                      className="w-full py-5 bg-red-500 hover:bg-red-600 text-white font-black rounded-2xl transition-all shadow-lg shadow-red-500/20"
                    >
                      RETRY
                    </button>
                  </div>
                </div>
              )}

              {gameState === 'won' && (
                <div className="absolute inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-white/40 animate-in fade-in duration-700">
                  <div className="text-center p-10 bg-white rounded-[3rem] border border-slate-100 shadow-2xl max-w-sm mx-4">
                    <p className="text-5xl mb-6">🏦</p>
                    <h2 className="text-2xl font-black text-slate-900 mb-2 uppercase italic tracking-tight">Pro Trader</h2>
                    <p className="text-slate-500 font-medium text-sm mb-8 leading-relaxed">Market conquered with significant profits!</p>
                    <button
                      onClick={() => initBoard(leverage)}
                      className="w-full py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl transition-all shadow-lg shadow-emerald-500/20"
                    >
                      CONTINUE
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm w-full">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Margin Guide
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] text-slate-500 leading-relaxed font-medium">
            <p>• <strong className="text-slate-900">Market Terminal:</strong> React to news by picking BUY/SELL. Correct calls disarm 1 mine (TP) and add bonus.</p>
            <p>• <strong className="text-slate-900">Leverage:</strong> Higher leverage means bigger profits but much thinner Stop Loss margin.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
