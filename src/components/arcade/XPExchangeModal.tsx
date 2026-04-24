'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Zap, 
  Coins, 
  X, 
  RefreshCw, 
  AlertTriangle,
  CheckCircle,
  TrendingUp
} from 'lucide-react'
import { 
  getAvailableXP, 
  convertXPtoVFC, 
  formatVFC, 
  XP_TO_VFC_RATE
} from '@/lib/arcade/arcade-wallet'

interface XPExchangeModalProps {
  userId: string
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

export default function XPExchangeModal({ userId, isOpen, onClose, onSuccess }: XPExchangeModalProps) {
  const [xpToExchange, setXpToExchange] = useState(30)
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'success'>('idle')
  const availableXP = getAvailableXP()
  const vfcResult = Math.floor(xpToExchange * XP_TO_VFC_RATE)

  const handleExchange = async () => {
    setError(null)
    const result = await convertXPtoVFC(userId, xpToExchange)
    if (result.success) {
      setStatus('success')
      if (onSuccess) onSuccess()
      setTimeout(() => {
        setStatus('idle')
        onClose()
      }, 2000)
    } else {
      setError(result.error || 'Exchange failed.')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        {status === 'idle' ? (
          <>
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <RefreshCw size={20} />
                </div>
                <div>
                  <h3 className="font-black uppercase italic tracking-tight text-slate-900">Arcade Bank</h3>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Convert XP to VFC</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-300 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Available XP</div>
                  <div className="text-xl font-black text-amber-500 flex items-center gap-2">
                    <Zap size={16} /> {availableXP}
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-right">
                  <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Exchange Rate</div>
                  <div className="text-sm font-black text-slate-600">30 XP = 1K VFC</div>
                </div>
              </div>

              {/* Slider / Amount Selector */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Exchange Amount</label>
                  <div className="text-xl font-black text-slate-900">{xpToExchange} XP</div>
                </div>
                <input 
                  type="range"
                  min="30"
                  max={userId.startsWith('admin-') ? Math.max(1000, availableXP) : Math.max(30, Math.floor(availableXP / 10) * 10)}
                  step="10"
                  value={xpToExchange}
                  onChange={(e) => setXpToExchange(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[9px] font-bold text-slate-300 uppercase">
                  <span>Min: 30 XP</span>
                  <span>Max: {userId.startsWith('admin-') ? '∞ (Admin)' : `${availableXP} XP`}</span>
                </div>
              </div>

              {/* Result Preview */}
              <div className="p-6 rounded-[2rem] bg-blue-600 text-white flex items-center justify-between shadow-xl shadow-blue-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Coins size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60">You Receive</div>
                    <div className="text-2xl font-black">{formatVFC(vfcResult)} VFC</div>
                  </div>
                </div>
                <TrendingUp size={30} className="opacity-20" />
              </div>

              {error && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold flex items-center gap-2">
                  <AlertTriangle size={14} /> {error}
                </div>
              )}

              {userId.startsWith('admin-') && (
                <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 text-purple-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp size={14} /> Admin Bypass Active
                </div>
              )}

              <button
                onClick={handleExchange}
                disabled={!userId.startsWith('admin-') && availableXP < xpToExchange}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3 ${
                  (userId.startsWith('admin-') || availableXP >= xpToExchange)
                    ? 'bg-slate-900 text-white hover:scale-[1.02] shadow-xl shadow-slate-900/20 active:scale-95'
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                <RefreshCw size={18} /> Confirm Exchange
              </button>
            </div>
          </>
        ) : (
          <div className="p-16 text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto"
            >
              <CheckCircle size={40} />
            </motion.div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900 uppercase italic">Refueled!</h3>
              <p className="text-emerald-600 font-bold">+{formatVFC(vfcResult)} VFC added to wallet.</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
