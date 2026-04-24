'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Gamepad2, 
  TrendingUp, 
  Trophy, 
  Flame, 
  Zap, 
  Target, 
  Calendar, 
  ChevronRight,
  Sparkles,
  Sword,
  Dices,
  Crown,
  Coins,
  AlertTriangle,
  Clock,
  History as LucideHistory,
  BarChart3,
  ShoppingBag,
  Gift,
  RefreshCw
} from 'lucide-react'
import { getWallet, formatVFC, isBankrupt, VFC_STARTING_BALANCE, type ArcadeWallet } from '@/lib/arcade/arcade-wallet'
import BankruptScreen from '@/components/arcade/BankruptScreen'
import XPExchangeModal from '@/components/arcade/XPExchangeModal'
import { useMockUser } from '@/components/dev-mode'
import AdPlacement from '@/components/AdPlacement'

export default function ArcadePage() {
  const user = useMockUser()
  const userId = user.id
  const [wallet, setWallet] = useState<ArcadeWallet | null>(null)
  const [showBankrupt, setShowBankrupt] = useState(false)
  const [showExchange, setShowExchange] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const init = async () => {
      const w = await getWallet(userId)
      setWallet(w)
      const bankrupt = await isBankrupt(userId)
      if (bankrupt) setShowBankrupt(true)
    }
    init()
  }, [userId])

  const missions = [
    { id: 1, title: 'Viết nhật ký', xp: 20, icon: '📝', completed: user.journalsWritten > 0 },
    { id: 2, title: 'Check thói quen', xp: 5, icon: '✅', completed: user.habitsCompleted > 0 },
    { id: 3, title: 'Chơi 1 game', xp: 10, icon: '🎮', completed: user.gamesPlayed > 0 },
  ]

  const categories = [
    {
      id: 'games',
      title: '20+ Games',
      subtitle: 'Platformers, Rhythm, Tycoon, RPG',
      icon: Gamepad2,
      href: '/arcade/games',
      color: 'from-purple-500 to-indigo-600',
      badge: 'HOT',
      bgIcon: Sword
    },
    {
      id: 'leaderboard',
      title: 'Global Rankings',
      subtitle: 'Top Predictors & Game Masters',
      icon: Trophy,
      href: '/arcade/board',
      color: 'from-orange-400 to-red-500',
      bgIcon: Crown
    },
    {
      id: 'challenge',
      title: 'Champion League',
      subtitle: 'Predict BTC & Gold Daily Close',
      icon: Target,
      href: '/arcade/challenge',
      color: 'from-blue-500 to-cyan-600',
      badge: 'LIVE',
      bgIcon: BarChart3
    },
    {
      id: 'bazaar',
      title: 'VF Bazaar',
      subtitle: 'Bounty Board & Booster Shop',
      icon: ShoppingBag,
      href: '/arcade/bazaar',
      color: 'from-emerald-500 to-teal-600',
      badge: 'NEW',
      bgIcon: Gift
    }
  ]

  return (
    <div className="min-h-screen bg-[#fafafa] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/3" />

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20 relative z-10 space-y-16">

        {/* Bankrupt Overlay */}
        {showBankrupt && mounted && !userId.startsWith('admin-') && (
          <BankruptScreen
            userId={userId}
            currentBalance={wallet?.balance ?? 0}
            onConverted={(newBalance) => {
              setWallet(prev => prev ? { ...prev, balance: newBalance } : null)
              setShowBankrupt(false)
            }}
          />
        )}

        {/* XP Exchange Modal */}
        <XPExchangeModal
          userId={userId}
          isOpen={showExchange}
          onClose={() => setShowExchange(false)}
          onSuccess={async () => {
            const w = await getWallet(userId)
            setWallet(w)
          }}
        />

        {/* Live Economy Ticker */}
        <div className="absolute top-0 left-0 w-full h-8 bg-slate-900 overflow-hidden flex items-center border-b border-white/10 z-50">
          <div className="flex items-center gap-8 animate-marquee whitespace-nowrap text-[9px] font-black uppercase tracking-widest text-slate-400">
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-emerald-500" /> User_X42 just converted 500 XP to VFC</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-blue-500" /> New Challenge: BTC Price Prediction Live</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-purple-500" /> Bazaar Update: Double XP Boosters available</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-emerald-500" /> Trader_Zero won 250 VFC in Trend Rider</span>
            {/* Repeat for loop effect */}
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-emerald-500" /> User_X42 just converted 500 XP to VFC</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-blue-500" /> New Challenge: BTC Price Prediction Live</span>
          </div>
        </div>
        
        {/* Top HUD */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest border border-white/10">
              <Zap size={12} className="text-yellow-400" /> Zone: Training Ground 01
            </div>
            <h1 className="text-6xl lg:text-8xl font-black text-slate-900 tracking-tighter italic uppercase leading-none">
              Trade <span className="text-blue-600">Arcade</span>
            </h1>
            <p className="text-slate-500 font-medium text-lg max-w-xl border-l-4 border-blue-600 pl-6">
              Turn your discipline into capital. Sharpen your pattern recognition and emotional control.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <StatHUD label="Level" value={String(user.level)} icon={Sparkles} color="text-purple-500" bg="bg-purple-50" />
            <StatHUD label="Streak" value={`${user.streak}D`} icon={Flame} color="text-orange-500" bg="bg-orange-50" />
            <StatHUD label="XP Points" value={user.xp.toLocaleString()} icon={Zap} color="text-yellow-500" bg="bg-yellow-50" />
            {/* VFC Wallet Card */}
            {mounted && wallet && (
              <div className={`flex items-center gap-4 px-6 py-4 rounded-[2rem] border shadow-sm ${
                userId.startsWith('admin-') 
                  ? 'bg-purple-50 border-purple-100'
                  : wallet.balance < 100 
                  ? 'bg-red-50 border-red-200' 
                  : wallet.balance < 500 
                  ? 'bg-amber-50 border-amber-200' 
                  : 'bg-blue-50 border-blue-100'
              }`}>
                <div className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm ${
                  userId.startsWith('admin-') ? 'text-purple-600' : wallet.balance < 100 ? 'text-red-500' : 'text-blue-600'
                }`}>
                  <Coins size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Ví VFC</div>
                  <div className={`text-xl font-black tracking-tight ${
                    userId.startsWith('admin-') ? 'text-purple-700' : wallet.balance < 100 ? 'text-red-600' : wallet.balance < 500 ? 'text-amber-600' : 'text-blue-700'
                  }`}>
                    {userId.startsWith('admin-') ? '∞ VFC' : `${formatVFC(wallet.balance)} VFC`}
                  </div>
                </div>
                {(!userId.startsWith('admin-') && wallet.balance < 500) && (
                  <button
                    onClick={() => setShowBankrupt(true)}
                    className="ml-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-[9px] font-black uppercase tracking-widest hover:bg-amber-600 transition-colors flex items-center gap-1"
                  >
                    <AlertTriangle size={12} /> Nạp VFC
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Ad Placement: Arcade Header */}
        <AdPlacement position="arcade_header" />

        {/* Category Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link 
                href={cat.href}
                className="group relative block aspect-[4/5] md:aspect-auto md:h-[450px] overflow-hidden rounded-[3rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
              >
                {/* Gradient Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Background Large Icon */}
                <cat.bgIcon className="absolute -right-8 -bottom-8 w-64 h-64 text-slate-50 group-hover:text-slate-100/50 group-hover:scale-110 transition-all duration-700" />

                <div className="relative h-full p-10 flex flex-col justify-between z-10">
                  <div className="flex items-start justify-between">
                    <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg`}>
                      <cat.icon size={32} />
                    </div>
                    {cat.badge && (
                      <span className="px-4 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-black tracking-widest uppercase">
                        {cat.badge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none uppercase italic">
                      {cat.title}
                    </h3>
                    <p className="text-slate-500 font-medium text-sm">
                      {cat.subtitle}
                    </p>
                    <div className="pt-4 flex items-center gap-2 text-slate-900 font-black text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all">
                      Enter Zone <ChevronRight size={14} className="text-blue-500" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Strategic Liquidity - XP Conversion Hub */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[4rem] p-8 lg:p-12 text-white relative overflow-hidden shadow-2xl shadow-blue-200"
        >
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <RefreshCw size={180} />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 max-w-xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-widest">
                <Coins size={14} className="text-yellow-400" /> Economic Bridge
              </div>
              <h2 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter leading-none">
                Strategic <span className="text-blue-200">Liquidity Hub</span>
              </h2>
              <p className="text-blue-100 font-medium text-lg leading-relaxed">
                Convert your professional discipline (XP) into virtual operational capital (VFC). 
                Keep your syndicate account funded through consistent market activity.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-black italic">1:20</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-blue-300">Conversion<br/>Ratio</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-black italic">50 <span className="text-sm">XP</span></div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-blue-300">Daily Cap<br/>Snapshot</div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[3rem] border border-white/20 space-y-6 min-w-[320px]">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-black uppercase tracking-widest text-blue-200">Your Reserve</div>
                <div className="text-2xl font-black flex items-center gap-2 text-yellow-400">
                  <Zap size={20} /> {user.xp.toLocaleString()} XP
                </div>
              </div>
              <button 
                onClick={() => setShowExchange(true)}
                className="w-full py-5 rounded-2xl bg-white text-blue-600 font-black uppercase tracking-[0.2em] text-xs hover:scale-[1.05] active:scale-95 transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-3"
              >
                <RefreshCw size={18} /> Convert XP to VFC
              </button>
              <p className="text-[9px] text-center font-bold text-blue-200/60 uppercase tracking-widest">
                Automated Transaction via Syndicate Bank
              </p>
            </div>
          </div>
        </motion.section>

        {/* Missions Section */}
        <section className="bg-white rounded-[4rem] border border-slate-100 shadow-sm overflow-hidden lg:grid lg:grid-cols-12">
          <div className="lg:col-span-4 bg-slate-900 p-12 lg:p-16 text-white space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Dices size={120} />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center">
                <Target size={24} />
              </div>
              <h2 className="text-4xl font-black tracking-tight leading-none uppercase italic">
                Daily <span className="text-blue-400">Quests</span>
              </h2>
              <p className="text-slate-400 font-medium">
                Complete daily operations to earn XP and maintain your psychological streak.
              </p>
              <div className="pt-8">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Total Progress</div>
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '25%' }}
                    className="h-full bg-blue-500"
                  />
                </div>
                <div className="mt-3 text-xs font-bold text-slate-400">1 of 4 Objectives Cleared</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 p-12 lg:p-16 space-y-4">
            {missions.map((mission) => (
              <motion.div 
                key={mission.id}
                whileHover={{ x: 10 }}
                className={`group flex items-center justify-between p-6 rounded-[2rem] border transition-all ${
                  mission.completed 
                  ? 'bg-blue-50/50 border-blue-100' 
                  : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                    mission.completed ? 'bg-white text-blue-600' : 'bg-slate-50 text-slate-400'
                  }`}>
                    {mission.icon}
                  </div>
                  <div>
                    <h4 className={`font-black text-lg ${mission.completed ? 'text-blue-900' : 'text-slate-900'}`}>
                      {mission.title}
                    </h4>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Reward: <span className="text-yellow-500">+{mission.xp} XP</span>
                    </p>
                  </div>
                </div>
                
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  mission.completed 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : 'border-slate-100 text-transparent group-hover:border-slate-200'
                }`}>
                  <CheckCircle size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}

function StatHUD({ label, value, icon: Icon, color, bg }: { label: string, value: string, icon: any, color: string, bg: string }) {
  return (
    <div className={`flex items-center gap-4 px-6 py-4 rounded-[2rem] ${bg} border border-white shadow-sm`}>
      <div className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm ${color}`}>
        <Icon size={20} />
      </div>
      <div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</div>
        <div className={`text-xl font-black ${color} tracking-tight`}>{value}</div>
      </div>
    </div>
  )
}

function CheckCircle({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
