'use client'

import { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Trophy,
  Zap,
  ArrowLeft,
  RotateCcw,
  LayoutGrid,
  Sparkles,
  Target,
  Flame,
  Star,
  Coins,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
} from 'lucide-react'
import { GameConfig, getHighScore } from '@/lib/arcade/registry'
import { recordGameScore } from '@/lib/arcade/progression'
import { rollForDrop, addItemToInventory, type ArcadeItem } from '@/lib/arcade/inventory'
import TradingHUD from './TradingHUD'
import { triggerFeedback } from '@/lib/arcade/feedback'
import {
  getWallet,
  deductBet,
  settleGame,
  isBankrupt,
  formatVFC,
  BET_CONFIG,
  type GameDifficulty,
  type ArcadeWallet,
} from '@/lib/arcade/arcade-wallet'
import BankruptScreen from './BankruptScreen'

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
  const [wallet, setWallet] = useState<ArcadeWallet | null>(null)
  const [showBankrupt, setShowBankrupt] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [betDeducted, setBetDeducted] = useState(false)
  const [betError, setBetError] = useState<string | null>(null)
  const [results, setResults] = useState<{
    finalScore: number
    total: number
    xpEarned: number
    capped: boolean
    accuracy: number
    outcome: 'win' | 'partial' | 'loss'
    vfcLabel: string
    newBalance: number
    droppedItem?: ArcadeItem | null
  } | null>(null)

  const difficulty = gameConfig.difficulty as GameDifficulty
  const betConfig = BET_CONFIG[difficulty]
  const highScore = getHighScore(userId, gameConfig.slug)

  // Refresh wallet state
  const refreshWallet = useCallback(async () => {
    const w = await getWallet(userId)
    setWallet(w)
  }, [userId])

  useEffect(() => {
    setMounted(true)
    refreshWallet()
  }, [refreshWallet])

  // ── Check Bankrupt ─────────────────────────────────────────────────────────
  useEffect(() => {
    const checkStatus = async () => {
      if (userId.startsWith('admin-')) return
      const bankrupt = await isBankrupt(userId)
      if (bankrupt) {
        setShowBankrupt(true)
      }
    }
    checkStatus()
  }, [userId, wallet])

  const handleStart = useCallback(async () => {
    setBetError(null)

    const bankrupt = await isBankrupt(userId)
    if (bankrupt) {
      setShowBankrupt(true)
      return
    }

    const result = await deductBet(userId, difficulty)
    if (!result.success) {
      setBetError(`Không đủ VFC. Cần ${betConfig.bet} VFC, hiện có ${formatVFC(result.newBalance)} VFC.`)
      return
    }

    await refreshWallet()
    setBetDeducted(true)
    setPhase('playing')
    setScore(0)
    setIsPaused(false)
  }, [userId, difficulty, betConfig, refreshWallet])

  const handleScore = useCallback((points: number) => {
    setScore(prev => prev + points)
  }, [])

  const handleComplete = useCallback(async (finalScore: number) => {
    const total = gameConfig.rounds * 100
    const accuracy = Math.round((finalScore / total) * 100)

    // Settle the VFC bet
    const settlement = await settleGame(userId, difficulty, accuracy)

    // Also record XP
    const xpResult = recordGameScore(
      userId,
      gameConfig.slug,
      finalScore,
      total,
      gameConfig.xpRange[1],
      accuracy
    )

    await refreshWallet()

    setResults({
      finalScore,
      total,
      xpEarned: xpResult.xpEarned,
      capped: xpResult.capped,
      accuracy,
      outcome: settlement.outcome,
      vfcLabel: settlement.label,
      newBalance: settlement.newBalance,
      droppedItem: null // Default
    })

    // Roll for item drop if accuracy is decent
    if (accuracy >= 50) {
      const drop = rollForDrop(accuracy, difficulty)
      if (drop) {
        addItemToInventory(userId, drop)
        setResults(prev => prev ? { ...prev, droppedItem: drop } : null)
        triggerFeedback('perfect')
      }
    }

    setPhase('results')
    setBetDeducted(false)

    if (accuracy >= 80) triggerFeedback('perfect')

    // Check bankrupt after settlement
    const bankrupt = await isBankrupt(userId)
    if (bankrupt) {
      setTimeout(() => setShowBankrupt(true), 2000)
    }
  }, [gameConfig, userId, difficulty, refreshWallet])

  const handlePause = useCallback(() => setIsPaused(true), [])
  const handleResume = useCallback(() => setIsPaused(false), [])

  // ── Splash Screen ──────────────────────────────────────────────────────────
  if (phase === 'splash') {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5" />

        {/* Bankrupt overlay */}
        {showBankrupt && (
          <BankruptScreen
            userId={userId}
            currentBalance={wallet?.balance ?? 0}
            onConverted={(newBalance) => {
              setWallet(prev => prev ? { ...prev, balance: newBalance } : null)
              setShowBankrupt(false)
            }}
          />
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="max-w-md w-full relative z-10 space-y-8"
        >
          {/* Wallet Banner */}
          <div className="flex items-center justify-between bg-slate-900 text-white px-6 py-4 rounded-2xl">
            <div className="flex items-center gap-3">
              <Coins size={18} className="text-yellow-400" />
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ví VFC</div>
            </div>
            <div className={`text-xl font-black ${(!userId.startsWith('admin-') && wallet && wallet.balance < betConfig.bet * 2) ? 'text-red-400' : 'text-yellow-400'}`}>
              {userId.startsWith('admin-') ? '∞ VFC' : mounted && wallet ? `${formatVFC(wallet.balance)} VFC` : '...'}
              {!userId.startsWith('admin-') && mounted && wallet && wallet.balance < betConfig.bet * 2 && (
                <span className="ml-2 text-[9px] font-black uppercase tracking-widest text-red-400 border border-red-400/30 px-2 py-0.5 rounded-full">
                  Sắp hết!
                </span>
              )}
            </div>
          </div>

          {/* Game Header */}
          <div className="text-center space-y-6">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="text-8xl drop-shadow-2xl"
            >
              {gameConfig.emoji}
            </motion.div>
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic">
                {gameConfig.nameVi}
              </h1>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">
                {gameConfig.name}
              </p>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed bg-white/50 backdrop-blur-sm p-6 rounded-3xl border border-white">
              {gameConfig.description}
            </p>
          </div>

          {/* Bet Panel */}
          <div className="bg-white rounded-[2.5rem] p-8 space-y-5 shadow-xl shadow-slate-200/50 border border-slate-100">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">
              Thông tin ván cược
            </p>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-2xl bg-red-50 border border-red-100">
                <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Bet</div>
                <div className="text-lg font-black text-red-500">-{formatVFC(betConfig.bet)}</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Hòa (50-79%)</div>
                <div className="text-lg font-black text-slate-500">±0</div>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
                <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Win (80%+)</div>
                <div className="text-lg font-black text-blue-600">+{formatVFC(betConfig.winPayout - betConfig.bet)}</div>
              </div>
            </div>

            {/* Stats row */}
            <div className="space-y-3 pt-2 border-t border-slate-50">
              <StatRow label="Độ khó" value={difficulty === 'easy' ? 'Dễ' : difficulty === 'medium' ? 'Trung bình' : 'Khó'} icon={Target} color={difficulty === 'easy' ? 'text-blue-500' : difficulty === 'medium' ? 'text-amber-500' : 'text-red-500'} />
              <StatRow label="XP Thưởng" value={`${gameConfig.xpRange[0]}-${gameConfig.xpRange[1]} XP`} icon={Zap} color="text-yellow-500" />
              <StatRow label="Vòng chơi" value={`${gameConfig.rounds}`} icon={RotateCcw} color="text-blue-500" />
              {highScore && (
                <StatRow label="Best Score" value={`${highScore.score}/${highScore.total}`} icon={Star} color="text-amber-500" />
              )}
            </div>

            {betError && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold">
                <AlertTriangle size={16} /> {betError}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <button
              onClick={handleStart}
              disabled={!userId.startsWith('admin-') && (!wallet || wallet.balance < betConfig.bet)}
              className={`group relative w-full py-5 font-black rounded-2xl transition-all shadow-xl uppercase tracking-widest overflow-hidden flex items-center justify-center gap-3 ${
                userId.startsWith('admin-') || (wallet && wallet.balance >= betConfig.bet)
                  ? 'bg-slate-900 text-white hover:scale-[1.02] active:scale-95 shadow-slate-900/20'
                  : 'bg-slate-100 text-slate-300 cursor-not-allowed'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center gap-3">
                <Coins size={18} /> {userId.startsWith('admin-') ? 'FREE Play' : `Cược ${formatVFC(betConfig.bet)} VFC`} & Bắt đầu
              </span>
            </button>

            {(!userId.startsWith('admin-') && wallet && wallet.balance < betConfig.bet) && (
              <button
                onClick={() => setShowBankrupt(true)}
                className="w-full py-4 rounded-2xl bg-yellow-500 text-white font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-yellow-600 transition-colors"
              >
                <Zap size={16} /> Đổi XP → VFC
              </button>
            )}

            <Link
              href="/arcade/games"
              className="flex items-center justify-center gap-2 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft size={14} /> Trở về Archive
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  // ── Playing Screen ─────────────────────────────────────────────────────────
  if (phase === 'playing') {
    const gamesWithoutHUD = ['dead-cat-bounce', 'short-squeeze-jumper', 'trend-rider', 'candle-match', 'margin-sweeper', 'time-traveler']
    const hideHUD = gamesWithoutHUD.includes(gameConfig.slug)

    return (
      <div className="h-[calc(100vh-4rem)] bg-slate-900 relative overflow-hidden">
        {hideHUD ? (
          children({ onScore: handleScore, onComplete: handleComplete, isPaused })
        ) : (
          <TradingHUD
            symbol={gameConfig.slug.toUpperCase()}
            timeframe="H1"
            balance={wallet?.balance ?? 0}
            score={score}
            onBuy={() => handleScore(10)}
            onSell={() => handleScore(10)}
            onHold={() => handleScore(5)}
            onPause={handlePause}
            onResume={handleResume}
            onSettings={() => {}}
            isPaused={isPaused}
          >
            {children({ onScore: handleScore, onComplete: handleComplete, isPaused })}
          </TradingHUD>
        )}
      </div>
    )
  }

  // ── Results Screen ─────────────────────────────────────────────────────────
  if (phase === 'results' && results) {
    const OutcomeIcon = results.outcome === 'win' ? TrendingUp : results.outcome === 'loss' ? TrendingDown : Minus
    const outcomeColor = results.outcome === 'win' ? 'text-blue-600' : results.outcome === 'loss' ? 'text-red-500' : 'text-slate-400'
    const outcomeBg = results.outcome === 'win' ? 'bg-blue-50 border-blue-100' : results.outcome === 'loss' ? 'bg-red-50 border-red-100' : 'bg-slate-50 border-slate-100'

    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 relative overflow-hidden">
        {showBankrupt && (
          <BankruptScreen
            userId={userId}
            currentBalance={results.newBalance}
            onConverted={(newBalance) => {
              setWallet(prev => prev ? { ...prev, balance: newBalance } : null)
              setShowBankrupt(false)
            }}
          />
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full relative z-10 space-y-8 text-center"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="text-8xl"
            >
              {results.accuracy >= 80 ? '🏆' : results.accuracy >= 50 ? '⭐' : '💸'}
            </motion.div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic">
              {results.accuracy >= 80 ? 'Thắng lợi!' : results.accuracy >= 50 ? 'Hòa vốn!' : 'Thua cuộc!'}
            </h2>
          </div>

          <div className="bg-white rounded-[3rem] p-10 space-y-8 shadow-2xl shadow-slate-200/50 border border-slate-100">
            {/* VFC Outcome — Most Important */}
            <div className={`p-6 rounded-2xl border ${outcomeBg} flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <OutcomeIcon size={20} className={outcomeColor} />
                <span className={`text-sm font-black uppercase tracking-widest ${outcomeColor}`}>
                  {results.outcome === 'win' ? 'VFC Thắng' : results.outcome === 'loss' ? 'VFC Thua' : 'Hòa vốn'}
                </span>
              </div>
              <div className={`text-2xl font-black ${outcomeColor}`}>{results.vfcLabel}</div>
            </div>

            {/* Wallet Balance */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <Coins size={14} className="text-yellow-500" /> Số dư ví
              </div>
              <div className="text-xl font-black text-slate-900">
                {userId.startsWith('admin-') ? '∞ VFC' : `${formatVFC(results.newBalance)} VFC`}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-50">
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Điểm số</div>
                <div className="text-3xl font-black text-slate-900">{results.finalScore}<span className="text-slate-200 text-lg">/{results.total}</span></div>
              </div>
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Chính xác</div>
                <div className={`text-3xl font-black ${results.accuracy >= 80 ? 'text-blue-600' : results.accuracy >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                  {results.accuracy}%
                </div>
              </div>
            </div>

            {/* Item Drop Section */}
            {results.droppedItem && (
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-6 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group border-4 border-white/10 shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 animate-pulse" />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-blue-600 text-[8px] font-black uppercase tracking-widest">Loot Found</span>
                    <span className={`text-[8px] font-black uppercase tracking-widest ${results.droppedItem.color}`}>{results.droppedItem.rarity}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-3xl">
                      {results.droppedItem.icon}
                    </div>
                    <div className="text-left">
                      <h4 className="font-black italic uppercase text-lg leading-none">{results.droppedItem.name}</h4>
                      <p className="text-[9px] text-slate-400 font-medium mt-1 uppercase tracking-wider">Có thể bán tại Bazaar</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Sparkles size={14} className="text-yellow-400" /> XP nhận
              </div>
              <div className="text-blue-600 font-black">+{results.xpEarned} XP</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={handleStart}
              className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl hover:scale-[1.02] active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-slate-900/20 transition-all"
            >
              <RotateCcw size={18} /> {userId.startsWith('admin-') ? 'FREE Restart' : `Cược lại (${formatVFC(betConfig.bet)} VFC)`}
            </button>
            <Link
              href="/arcade/games"
              className="w-full py-4 bg-white border border-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-50 flex items-center justify-center uppercase tracking-widest text-[10px] transition-all"
            >
              Chọn game khác
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return null
}

function StatRow({ label, value, icon: Icon, color }: { label: string; value: string; icon: any; color: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
        <Icon size={14} /> {label}
      </div>
      <div className={`text-sm font-black uppercase ${color}`}>{value}</div>
    </div>
  )
}

