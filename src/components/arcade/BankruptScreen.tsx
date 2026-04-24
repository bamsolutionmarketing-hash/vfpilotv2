'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Zap,
  ArrowRight,
  BookOpen,
  Calendar,
  GraduationCap,
  RefreshCw,
  TrendingDown,
  Coins
} from 'lucide-react'
import { convertXPtoVFC, getAvailableXP, formatVFC, XP_TO_VFC_RATE } from '@/lib/arcade/arcade-wallet'

interface BankruptScreenProps {
  userId: string
  currentBalance: number
  onConverted: (newBalance: number) => void
}

const XP_PACKAGES = [
  { xp: 25,  vfc: 500,   label: 'Quick Refuel',    hint: '≈ 1.5 journal logs' },
  { xp: 50,  vfc: 1_000, label: 'Daily Mission',   hint: '≈ Full day routine' },
  { xp: 100, vfc: 2_000, label: 'Elite Bundle',    hint: '≈ 2-day consistent streak' },
]

export default function BankruptScreen({ userId, currentBalance, onConverted }: BankruptScreenProps) {
  const [selectedPackage, setSelectedPackage] = useState(XP_PACKAGES[0])
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const availableXP = getAvailableXP()

  const handleConvert = async () => {
    setError(null)
    const result = await convertXPtoVFC(userId, selectedPackage.xp)
    if (result.success) {
      setSuccess(true)
      setTimeout(() => onConverted(result.newBalance), 1500)
    } else {
      setError(result.error || 'Conversion failed.')
    }
  }

  const canAfford = availableXP >= selectedPackage.xp

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 16 }}
        className="max-w-lg w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center space-y-4">
          <motion.div
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-7xl"
          >
            💸
          </motion.div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight uppercase italic">
              Bankrupt!
            </h1>
            <p className="text-slate-400 font-medium mt-2">
              Your virtual capital has been depleted. Top up VFC to continue playing.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-sm font-black">
            <TrendingDown size={14} /> Balance: {formatVFC(currentBalance)} VFC
          </div>
        </div>

        {/* Main Card */}
        {!success ? (
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl">
            {/* XP Balance Header */}
            <div className="bg-slate-900 p-8 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Current XP</div>
                <div className="text-3xl font-black text-yellow-400 flex items-center gap-2">
                  <Zap size={24} /> {availableXP} XP
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Rate</div>
                <div className="text-sm font-black text-slate-300">50 XP = 1,000 VFC</div>
              </div>
            </div>

            {/* Package Selector */}
            <div className="p-8 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Choose package</p>
              <div className="space-y-3">
                {XP_PACKAGES.map(pkg => (
                  <button
                    key={pkg.xp}
                    onClick={() => { setSelectedPackage(pkg); setError(null) }}
                    disabled={!userId.startsWith('admin-') && availableXP < pkg.xp}
                    className={`w-full flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${
                      selectedPackage.xp === pkg.xp
                        ? 'border-blue-600 bg-blue-50'
                        : (!userId.startsWith('admin-') && availableXP < pkg.xp)
                        ? 'border-slate-100 bg-slate-50 opacity-40 cursor-not-allowed'
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        selectedPackage.xp === pkg.xp ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
                      }`}>
                        <Coins size={18} />
                      </div>
                      <div className="text-left">
                        <div className="font-black text-slate-900">{pkg.label}</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          -{pkg.xp} XP &nbsp;·&nbsp; {pkg.hint}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-blue-600">+{formatVFC(pkg.vfc)} VFC</div>
                    </div>
                  </button>
                ))}
              </div>

              {error && (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold">
                  <AlertTriangle size={16} /> {error}
                </div>
              )}

              {userId.startsWith('admin-') && (
                <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 text-purple-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                  <Zap size={14} /> Admin Bypass Active
                </div>
              )}

              <button
                onClick={handleConvert}
                disabled={!userId.startsWith('admin-') && !canAfford}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all text-sm flex items-center justify-center gap-3 ${
                  (userId.startsWith('admin-') || canAfford)
                    ? 'bg-slate-900 text-white hover:scale-[1.02] shadow-xl shadow-slate-900/20 active:scale-95'
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                <RefreshCw size={18} />
                Convert {selectedPackage.xp} XP → {formatVFC(selectedPackage.vfc)} VFC
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[3rem] p-16 text-center space-y-4 shadow-2xl"
          >
            <div className="text-6xl">🎉</div>
            <h3 className="text-2xl font-black text-slate-900">Top-up Successful!</h3>
            <p className="text-blue-600 font-black">+{formatVFC(selectedPackage.vfc)} VFC added to wallet</p>
          </motion.div>
        )}

        {/* Go Earn XP Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-[2.5rem] p-8 space-y-4 border border-white/10">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">
            Or earn more XP here
          </p>
          <div className="grid grid-cols-3 gap-4">
            <Link
              href="/journal"
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all text-center group"
            >
              <BookOpen size={22} className="text-blue-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-xs font-black">Journal</div>
                <div className="text-[9px] text-slate-400 font-bold">+20 XP/entry</div>
              </div>
            </Link>
            <Link
              href="/journal/habits"
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all text-center group"
            >
              <Calendar size={22} className="text-blue-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-xs font-black">Habits</div>
                <div className="text-[9px] text-slate-400 font-bold">+5 XP/day</div>
              </div>
            </Link>
            <Link
              href="/journal/learn"
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all text-center group"
            >
              <GraduationCap size={22} className="text-purple-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-xs font-black">Learning</div>
                <div className="text-[9px] text-slate-400 font-bold">+15 XP/lesson</div>
              </div>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
