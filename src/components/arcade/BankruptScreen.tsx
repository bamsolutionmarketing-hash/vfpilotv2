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
  { xp: 30,  vfc: 1_000, label: '1 lần Nhật ký',     hint: '≈ viết 1 journal' },
  { xp: 60,  vfc: 2_000, label: '3 lần Nhật ký',     hint: '≈ 3 journal sessions' },
  { xp: 90,  vfc: 3_000, label: 'Streak 2 ngày',      hint: '≈ 4+ ngày ghi chép đều' },
]

export default function BankruptScreen({ userId, currentBalance, onConverted }: BankruptScreenProps) {
  const [selectedPackage, setSelectedPackage] = useState(XP_PACKAGES[0])
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const availableXP = getAvailableXP()

  const handleConvert = () => {
    setError(null)
    const result = convertXPtoVFC(userId, selectedPackage.xp)
    if (result.success) {
      setSuccess(true)
      setTimeout(() => onConverted(result.newBalance), 1500)
    } else {
      setError(result.error || 'Đổi thất bại.')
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
              Vốn ảo của bạn đã cạn kiệt. Cần nạp thêm VFC để tiếp tục chơi.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-sm font-black">
            <TrendingDown size={14} /> Số dư: {formatVFC(currentBalance)} VFC
          </div>
        </div>

        {/* Main Card */}
        {!success ? (
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl">
            {/* XP Balance Header */}
            <div className="bg-slate-900 p-8 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">XP Hiện có</div>
                <div className="text-3xl font-black text-yellow-400 flex items-center gap-2">
                  <Zap size={24} /> {availableXP} XP
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Tỉ lệ</div>
                <div className="text-sm font-black text-slate-300">50 XP = 1,000 VFC</div>
              </div>
            </div>

            {/* Package Selector */}
            <div className="p-8 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chọn gói đổi</p>
              <div className="space-y-3">
                {XP_PACKAGES.map(pkg => (
                  <button
                    key={pkg.xp}
                    onClick={() => { setSelectedPackage(pkg); setError(null) }}
                    disabled={availableXP < pkg.xp}
                    className={`w-full flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${
                      selectedPackage.xp === pkg.xp
                        ? 'border-emerald-500 bg-emerald-50'
                        : availableXP < pkg.xp
                        ? 'border-slate-100 bg-slate-50 opacity-40 cursor-not-allowed'
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        selectedPackage.xp === pkg.xp ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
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
                      <div className="text-lg font-black text-emerald-600">+{formatVFC(pkg.vfc)} VFC</div>
                    </div>
                  </button>
                ))}
              </div>

              {error && (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold">
                  <AlertTriangle size={16} /> {error}
                </div>
              )}

              <button
                onClick={handleConvert}
                disabled={!canAfford}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all text-sm flex items-center justify-center gap-3 ${
                  canAfford
                    ? 'bg-slate-900 text-white hover:scale-[1.02] shadow-xl shadow-slate-900/20 active:scale-95'
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                <RefreshCw size={18} />
                Đổi {selectedPackage.xp} XP → {formatVFC(selectedPackage.vfc)} VFC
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
            <h3 className="text-2xl font-black text-slate-900">Nạp tiền thành công!</h3>
            <p className="text-emerald-600 font-black">+{formatVFC(selectedPackage.vfc)} VFC đã vào ví</p>
          </motion.div>
        )}

        {/* Go Earn XP Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-[2.5rem] p-8 space-y-4 border border-white/10">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">
            Hoặc kiếm thêm XP tại đây
          </p>
          <div className="grid grid-cols-3 gap-4">
            <Link
              href="/journal"
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all text-center group"
            >
              <BookOpen size={22} className="text-blue-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-xs font-black">Nhật ký</div>
                <div className="text-[9px] text-slate-400 font-bold">+20 XP/lần</div>
              </div>
            </Link>
            <Link
              href="/journal/habits"
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all text-center group"
            >
              <Calendar size={22} className="text-emerald-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-xs font-black">Thói quen</div>
                <div className="text-[9px] text-slate-400 font-bold">+5 XP/ngày</div>
              </div>
            </Link>
            <Link
              href="/journal/learn"
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all text-center group"
            >
              <GraduationCap size={22} className="text-purple-400 group-hover:scale-110 transition-transform" />
              <div>
                <div className="text-xs font-black">Học tập</div>
                <div className="text-[9px] text-slate-400 font-bold">+15 XP/bài</div>
              </div>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
