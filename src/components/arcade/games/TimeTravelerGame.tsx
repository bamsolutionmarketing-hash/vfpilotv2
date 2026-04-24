'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, TrendingUp, TrendingDown, RefreshCcw, Trophy, Target, AlertCircle, Play, ChevronRight } from 'lucide-react'
import { HISTORICAL_SCENARIOS, type Scenario, type HistoricalCandle } from '@/lib/arcade/historical-data'

interface TimeTravelerProps {
  onScore: (points: number) => void
  onComplete: (finalScore: number) => void
  isPaused: boolean
}

export default function TimeTravelerGame({ onScore, onComplete, isPaused }: TimeTravelerProps) {
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null)
  const [phase, setPhase] = useState<'selection' | 'playing' | 'result'>('selection')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleCandles, setVisibleCandles] = useState<HistoricalCandle[]>([])
  const [score, setScore] = useState(0)
  const [leverage, setLeverage] = useState(10) // Default 10x
  const [sessionBalance, setSessionBalance] = useState(1000)
  const [globalTarget] = useState(1000000) // $1,000,000 Global Target
  const [position, setPosition] = useState<{ type: 'long' | 'short'; entry: number; amount: number } | null>(null)
  const [resultStatus, setResultStatus] = useState<'win' | 'lose' | 'scenario_complete' | null>(null)

  const TICK_SPEED = 1200 // Target 30s for ~25 candles

  // Start game with scenario
  const startScenario = (scenario: Scenario) => {
    setSelectedScenario(scenario)
    setPhase('playing')
    setCurrentIndex(0)
    setVisibleCandles([scenario.data[0]])
    setScore(0)
    setResultStatus(null)
    setPosition(null)
  }

  const restartFullGame = () => {
    setSessionBalance(1000)
    setPhase('selection')
    setResultStatus(null)
  }

  // Game Loop
  useEffect(() => {
    if (phase !== 'playing' || isPaused || !selectedScenario) return

    const interval = setInterval(() => {
      // Real-time Liquidation check (using sessionBalance + unrealized)
      // We check this in a separate useEffect for better reactivity

      setCurrentIndex(prev => {
        const next = prev + 1
        
        // Scenario End
        if (next >= selectedScenario.data.length) {
          clearInterval(interval)
          handleGameEnd()
          return prev
        }
        
        const nextCandle = selectedScenario.data[next]
        setVisibleCandles(v => [...v, nextCandle].slice(-15))
        return next
      })
    }, TICK_SPEED)

    return () => clearInterval(interval)
  }, [phase, isPaused, selectedScenario])

  // Real-time Win/Loss Monitoring
  useEffect(() => {
    if (phase !== 'playing') return

    // Calculate current effective balance (Balance + Unrealized)
    const currentPrice = selectedScenario?.data[currentIndex]?.close || 0
    const unrealized = position 
      ? position.amount * (position.type === 'long' 
        ? (currentPrice - position.entry) / position.entry
        : (position.entry - currentPrice) / position.entry) * leverage
      : 0
    
    const effectiveBalance = sessionBalance + unrealized

    if (effectiveBalance >= globalTarget) {
      setPhase('result')
      setResultStatus('win')
      setSessionBalance(effectiveBalance)
      onComplete(Math.floor(effectiveBalance))
    } else if (effectiveBalance <= 0) {
      setPhase('result')
      setResultStatus('lose')
      setSessionBalance(0)
      onComplete(0)
    }
  }, [sessionBalance, currentIndex, position, leverage, globalTarget, phase])

  const handleGameEnd = () => {
    // Auto-close any open position
    const currentPrice = selectedScenario?.data[currentIndex]?.close || 0
    let finalBalance = sessionBalance
    
    if (position) {
      const pnl = position.type === 'long' 
        ? (currentPrice - position.entry) / position.entry
        : (position.entry - currentPrice) / position.entry
      finalBalance += position.amount * pnl * leverage
    }

    setSessionBalance(finalBalance)
    
    if (finalBalance >= globalTarget) {
      setResultStatus('win')
      onComplete(Math.floor(finalBalance))
    } else {
      setResultStatus('scenario_complete')
    }
    setPhase('result')
  }

  // Actions
  const handleAction = (type: 'long' | 'short') => {
    if (phase !== 'playing' || !selectedScenario || position) return
    const currentPrice = selectedScenario.data[currentIndex].close
    // Use 50% of balance per trade
    const tradeAmount = sessionBalance * 0.5
    setPosition({ type, entry: currentPrice, amount: tradeAmount })
  }

  const handleClose = () => {
    if (!position || !selectedScenario) return
    const currentPrice = selectedScenario.data[currentIndex].close
    const rawPnl = position.type === 'long' 
      ? (currentPrice - position.entry) / position.entry
      : (position.entry - currentPrice) / position.entry
    
    const leveragedPnl = rawPnl * leverage
    const profit = position.amount * leveragedPnl
    
    setSessionBalance(prev => prev + profit)
    const points = Math.floor(leveragedPnl * 1000)
    setScore(s => s + points)
    onScore(points)
    setPosition(null)
  }

  if (phase === 'selection') {
    if (!HISTORICAL_SCENARIOS || HISTORICAL_SCENARIOS.length === 0) {
      return (
        <div className="h-full flex items-center justify-center bg-white p-8">
          <p className="text-slate-400 font-bold">No scenarios found.</p>
        </div>
      )
    }
    return (
      <div className="h-full flex flex-col p-8 bg-white overflow-y-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight italic uppercase">Market Time Traveler</h2>
          <p className="text-sm text-slate-500 font-medium">Select a historical scenario to replay.</p>
        </div>

        <div className="grid gap-6">
          {/* Global Progress Card */}
          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl border-4 border-blue-500/30 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Trophy size={120} />
            </div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
              <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
              Your Mission: $1,000,000
            </h4>
            
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Current Wealth</div>
                <div className="text-3xl font-black">${sessionBalance.toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Goal</div>
                <div className="text-3xl font-black text-blue-400">$1M</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10 relative">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((sessionBalance / 1000000) * 100, 100)}%` }}
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.6)]"
              />
            </div>
            <p className="mt-4 text-[10px] font-medium text-white/40 uppercase tracking-widest text-center">
              {sessionBalance >= 1000000 ? "Goal Achieved! You are a Legend." : `Keep trading. You need $${(1000000 - sessionBalance).toLocaleString()} more.`}
            </p>
          </div>

          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-4 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-slate-200" />
            Select Timeline
            <span className="w-8 h-[2px] bg-slate-200" />
          </h4>

          {HISTORICAL_SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => startScenario(scenario)}
              className="group p-6 rounded-[2rem] border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-left flex items-center justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                    scenario.difficulty === 'Easy' ? 'bg-blue-100 text-blue-600' :
                    scenario.difficulty === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {scenario.difficulty}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{scenario.period}</span>
                </div>
                <h4 className="text-xl font-black text-slate-900 uppercase italic">{scenario.name}</h4>
                <p className="text-xs text-slate-500 font-medium max-w-md">{scenario.description}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all border border-slate-100">
                <Play size={24} />
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (phase === 'result') {
    const isWin = resultStatus === 'win'
    const isLose = resultStatus === 'lose'
    const isNext = resultStatus === 'scenario_complete'

    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-white text-center">
        <div className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center mb-6 shadow-2xl ${
          isWin ? 'bg-blue-600 text-white animate-bounce' : 
          isLose ? 'bg-red-600 text-white' : 'bg-slate-900 text-white'
        }`}>
          {isWin ? <Trophy size={48} /> : isLose ? <AlertCircle size={48} /> : <ChevronRight size={48} />}
        </div>
        
        <h2 className={`text-4xl font-black uppercase italic mb-2 ${
          isWin ? 'text-blue-600' : isLose ? 'text-red-600' : 'text-slate-900'
        }`}>
          {isWin ? 'Millionaire Status!' : isLose ? 'Liquidated' : 'Scenario Complete'}
        </h2>
        
        <p className="text-slate-500 font-medium mb-8 max-w-sm mx-auto">
          {isWin ? `Congratulations! You turned $1,000 into $1,000,000. You are a market legend.` : 
           isLose ? `You lost everything. Your account has been reset to $1,000.` : 
           `You survived this timeline. You still need $${(1000000 - sessionBalance).toLocaleString()} to reach your goal.`}
        </p>
        
        <div className="grid grid-cols-2 gap-4 w-full max-w-md mb-8">
          <div className="p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Wealth</div>
            <div className="text-2xl font-black text-slate-900">${sessionBalance.toLocaleString()}</div>
          </div>
          <div className="p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Target</div>
            <div className="text-2xl font-black text-blue-600">$1M</div>
          </div>
        </div>

        {isLose ? (
          <button 
            onClick={restartFullGame}
            className="w-full max-w-md h-16 bg-red-600 text-white rounded-3xl font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            <RefreshCcw size={20} />
            Reset & Try Again
          </button>
        ) : isWin ? (
          <button 
            onClick={restartFullGame}
            className="w-full max-w-md h-16 bg-blue-600 text-white rounded-3xl font-black uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            <Trophy size={20} />
            Start New Legacy
          </button>
        ) : (
          <button 
            onClick={() => setPhase('selection')}
            className="w-full max-w-md h-16 bg-slate-900 text-white rounded-3xl font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            <ChevronRight size={20} />
            Next Scenario
          </button>
        )}
      </div>
    )
  }

  const currentPrice = selectedScenario?.data[currentIndex]?.close || 0
  const unrealizedPnL = position 
    ? (position.type === 'long' 
      ? (currentPrice - position.entry) / position.entry
      : (position.entry - currentPrice) / position.entry) * 100
    : 0

  return (
    <div className="h-full flex flex-col bg-[#fafafa] relative overflow-hidden">
      {/* Game HUD */}
      <div className="p-8 flex items-center justify-between z-10 bg-white border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Clock size={14} className="text-blue-500" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{selectedScenario?.period}</span>
          </div>
          <h3 className="text-xl font-black text-slate-900 uppercase italic">{selectedScenario?.name}</h3>
        </div>
        <div className="text-right flex items-center gap-6">
          <div className="text-right">
            <div className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Global Target</div>
            <div className="text-xl font-black text-blue-600">$1,000,000</div>
          </div>
          <div className="w-[1px] h-8 bg-slate-100" />
          <div className="text-right">
            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Current Balance</div>
            <div className={`text-2xl font-black ${sessionBalance >= 1000 ? 'text-blue-600' : 'text-red-500'}`}>${sessionBalance.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Real-time Leverage Warning Effect */}
      {leverage >= 50 && (
        <motion.div 
          animate={{ opacity: [0, 0.1, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="absolute inset-0 border-[16px] border-red-500 pointer-events-none z-40"
        />
      )}

      {/* Breaking News Overlay */}
      <AnimatePresence>
        {selectedScenario?.news?.find(n => n.index === currentIndex) && (
          <motion.div
            initial={{ y: -50, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.8 }}
            className="absolute top-24 left-0 right-0 z-50 px-8"
          >
            <motion.div 
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className={`p-5 rounded-[1.8rem] shadow-2xl border-2 flex items-center gap-5 backdrop-blur-2xl ${
                selectedScenario.news.find(n => n.index === currentIndex)?.type === 'bullish' 
                  ? 'bg-blue-600/95 border-blue-400 text-white shadow-blue-500/30' 
                  : selectedScenario.news.find(n => n.index === currentIndex)?.type === 'bearish'
                  ? 'bg-red-600/95 border-red-400 text-white shadow-red-500/30'
                  : 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-200/20'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <AlertCircle size={24} />
              </div>
              <div className="flex-1">
                <div className="text-[9px] font-black uppercase tracking-[0.25em] opacity-80 mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  {selectedScenario.news.find(n => n.index === currentIndex)?.title}
                </div>
                <div className="text-lg font-black leading-tight italic uppercase tracking-tight">
                  {selectedScenario.news.find(n => n.index === currentIndex)?.content}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Scrolling Chart Area */}
      <div className="flex-1 px-8 flex items-end bg-white relative overflow-hidden min-h-[350px] border-y border-slate-50">
        <div className="absolute inset-0 bg-grid-tech opacity-[0.04]" />
        
        {/* Dynamic Price Line */}
        <div 
          className="absolute left-0 right-0 border-t border-slate-100 z-0 transition-all duration-300"
          style={{ 
            bottom: ((currentPrice - Math.min(...visibleCandles.map(d => d.low))) / (Math.max(...visibleCandles.map(d => d.high)) - Math.min(...visibleCandles.map(d => d.low)) || 1)) * 220 + 30 
          }}
        >
          <div className="absolute right-0 top-0 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-l-lg z-20 shadow-xl">
            {currentPrice.toLocaleString()}
          </div>
        </div>

        <div className="flex-1 flex items-end justify-center gap-3 pb-10">
          {visibleCandles.map((c, i) => {
            const isGreen = c.close >= c.open
            const visibleData = visibleCandles
            const localHigh = Math.max(...visibleData.map(d => d.high))
            const localLow = Math.min(...visibleData.map(d => d.low))
            const localRange = (localHigh - localLow) || 1
            
            const getPos = (val: number) => ((val - localLow) / localRange) * 220
            
            const bodyHeight = Math.abs(getPos(c.close) - getPos(c.open))
            const bodyBottom = getPos(Math.min(c.open, c.close))
            const wickTop = getPos(c.high)
            const wickBottom = getPos(c.low)
            const wickHeight = wickTop - wickBottom
            
            return (
              <div key={i} className="relative w-8 lg:w-12 flex flex-col items-center justify-end h-[220px] shrink-0">
                {/* Wick */}
                <div 
                  className={`absolute w-1 rounded-full opacity-40 ${isGreen ? 'bg-blue-400' : 'bg-red-400'}`}
                  style={{ height: Math.max(wickHeight, 1), bottom: wickBottom }}
                />
                
                {/* Body */}
                <motion.div 
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  className={`w-full rounded-md relative z-10 shadow-2xl ${
                    isGreen 
                      ? 'bg-gradient-to-t from-blue-600 to-blue-400 shadow-blue-500/30' 
                      : 'bg-gradient-to-t from-red-600 to-red-400 shadow-red-500/30'
                  }`}
                  style={{ height: Math.max(bodyHeight, 6), bottom: bodyBottom }}
                >
                  {isGreen && <div className="absolute inset-0 bg-white/20 blur-sm opacity-50 rounded-md" />}
                </motion.div>
              </div>
            )
          })}
        </div>

        {/* Position Marker */}
        {position && (
          <div 
            className="absolute left-0 right-0 border-t-2 border-dashed border-blue-500 z-20 pointer-events-none transition-all duration-300" 
            style={{ 
              bottom: ((position.entry - Math.min(...visibleCandles.map(d => d.low))) / (Math.max(...visibleCandles.map(d => d.high)) - Math.min(...visibleCandles.map(d => d.low)) || 1)) * 220 + 30 
            }}
          >
            <span className="absolute left-6 -top-8 text-[10px] font-black text-white bg-blue-600 px-3 py-1.5 rounded-lg shadow-2xl uppercase tracking-widest z-30">
              Entry: {position.type.toUpperCase()} @ {position.entry.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="p-8 bg-white border-t border-slate-100">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Adjust Leverage ({leverage}x)</h4>
            {leverage >= 50 && (
              <span className="text-[9px] font-black text-red-500 uppercase tracking-widest animate-pulse flex items-center gap-1">
                <AlertCircle size={10} /> Extreme Risk
              </span>
            )}
          </div>
          <div className="flex gap-2">
            {[1, 10, 25, 50, 75, 100].map(lev => (
              <button
                key={lev}
                onClick={() => setLeverage(lev)}
                className={`flex-1 py-3 rounded-2xl text-xs font-black transition-all ${
                  leverage === lev 
                    ? 'bg-slate-900 text-white shadow-xl scale-105' 
                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                }`}
              >
                {lev}x
              </button>
            ))}
          </div>
        </div>

        {phase === 'playing' ? (
          <div className="space-y-6">
            {!position ? (
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleAction('long')}
                  className="h-20 bg-blue-600 hover:bg-blue-700 text-white rounded-3xl transition-all flex items-center justify-center gap-4 active:scale-95 shadow-xl shadow-blue-500/20"
                >
                  <TrendingUp size={24} />
                  <span className="text-sm font-black uppercase tracking-widest">BUY / LONG</span>
                </button>
                <button 
                  onClick={() => handleAction('short')}
                  className="h-20 bg-red-500 hover:bg-red-600 text-white rounded-3xl transition-all flex items-center justify-center gap-4 active:scale-95 shadow-xl shadow-red-500/20"
                >
                  <TrendingDown size={24} />
                  <span className="text-sm font-black uppercase tracking-widest">SELL / SHORT</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className={`p-6 rounded-3xl border-2 flex items-center justify-between ${unrealizedPnL >= 0 ? 'bg-blue-50 border-blue-200' : 'bg-red-50 border-red-200'}`}>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PnL ({leverage}x)</div>
                    <div className={`text-2xl font-black ${unrealizedPnL >= 0 ? 'text-blue-600' : 'text-red-500'}`}>
                      {unrealizedPnL >= 0 ? '+' : ''}{(unrealizedPnL * leverage).toFixed(2)}%
                    </div>
                  </div>
                  <button 
                    onClick={handleClose}
                    className="px-8 py-4 bg-slate-900 text-white text-xs font-black rounded-2xl hover:bg-slate-800 transition-all uppercase tracking-widest"
                  >
                    Close Position
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}
