'use client'

import { useState, useCallback } from 'react'
import { Pause, Play, Settings, TrendingUp, Wallet } from 'lucide-react'

interface TradingHUDProps {
  symbol?: string
  timeframe?: string
  balance?: number
  score?: number
  children: React.ReactNode
  onBuy: () => void
  onSell: () => void
  onHold: () => void
  onPause?: () => void
  onResume?: () => void
  onSettings?: () => void
  isPaused?: boolean
  disabled?: boolean
}

export default function TradingHUD({
  symbol = 'BTCUSD',
  timeframe = 'H1',
  balance = 10000,
  score = 0,
  children,
  onBuy,
  onSell,
  onHold,
  onPause,
  onResume,
  onSettings,
  isPaused = false,
  disabled = false,
}: TradingHUDProps) {
  const [showPauseMenu, setShowPauseMenu] = useState(false)

  const handlePause = useCallback(() => {
    if (isPaused) {
      onResume?.()
      setShowPauseMenu(false)
    } else {
      onPause?.()
      setShowPauseMenu(true)
    }
  }, [isPaused, onPause, onResume])

  return (
    <div className="flex flex-col h-full bg-surface-900 rounded-2xl overflow-hidden border border-surface-800">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-surface-800 border-b border-surface-700">
        <div className="flex items-center gap-4">
          {/* Symbol & Timeframe */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-surface-100">{symbol}</span>
            <span className="px-2 py-0.5 bg-surface-700 rounded text-[10px] font-medium text-surface-400">
              {timeframe}
            </span>
          </div>

          {/* Balance */}
          <div className="hidden sm:flex items-center gap-2 text-sm">
            <Wallet size={16} className="text-emerald-400" />
            <span className="text-surface-400">Balance:</span>
            <span className="font-mono font-bold text-emerald-400">
              ${balance.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Score */}
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp size={16} className="text-amber-400" />
            <span className="font-mono font-bold text-amber-400">{score.toLocaleString()}</span>
          </div>

          {/* Pause Button */}
          <button
            onClick={handlePause}
            className="p-2 rounded-lg bg-surface-700 hover:bg-surface-600 text-surface-300 transition-colors"
          >
            {isPaused ? <Play size={18} /> : <Pause size={18} />}
          </button>

          {/* Settings Button */}
          <button
            onClick={onSettings}
            className="p-2 rounded-lg bg-surface-700 hover:bg-surface-600 text-surface-300 transition-colors"
          >
            <Settings size={18} />
          </button>
        </div>
      </div>

      {/* Game Content Area */}
      <div className="flex-1 relative overflow-hidden">
        {children}

        {/* Pause Overlay */}
        {showPauseMenu && (
          <div className="absolute inset-0 bg-surface-900/90 backdrop-blur-sm flex items-center justify-center">
            <div className="glass rounded-2xl p-6 text-center space-y-4">
              <h3 className="text-xl font-bold">Đã tạm dừng</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    onResume?.()
                    setShowPauseMenu(false)
                  }}
                  className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors"
                >
                  Tiếp tục
                </button>
                <button
                  onClick={onSettings}
                  className="px-6 py-2 bg-surface-700 hover:bg-surface-600 text-white font-medium rounded-lg transition-colors"
                >
                  Cài đặt
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="grid grid-cols-3 gap-2 p-3 bg-surface-800 border-t border-surface-700">
        <button
          onClick={onBuy}
          disabled={disabled || isPaused}
          className="py-4 bg-emerald-500/20 hover:bg-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed text-emerald-400 font-bold rounded-xl transition-all active:scale-95"
        >
          <div className="text-lg">📈 BUY</div>
          <div className="text-xs font-normal opacity-70">Mua</div>
        </button>

        <button
          onClick={onHold}
          disabled={disabled || isPaused}
          className="py-4 bg-surface-700 hover:bg-surface-600 disabled:opacity-50 disabled:cursor-not-allowed text-surface-300 font-bold rounded-xl transition-all active:scale-95"
        >
          <div className="text-lg">⏸️ HOLD</div>
          <div className="text-xs font-normal opacity-70">Giữ</div>
        </button>

        <button
          onClick={onSell}
          disabled={disabled || isPaused}
          className="py-4 bg-red-500/20 hover:bg-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed text-red-400 font-bold rounded-xl transition-all active:scale-95"
        >
          <div className="text-lg">📉 SELL</div>
          <div className="text-xs font-normal opacity-70">Bán</div>
        </button>
      </div>
    </div>
  )
}
