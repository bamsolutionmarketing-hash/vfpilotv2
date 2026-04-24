'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { 
  BookOpen, 
  Gamepad2, 
  TrendingUp, 
  Trophy,
  Target,
  Flame,
  Star,
  Award,
  Zap,
  BarChart3,
  Calendar,
  ChevronRight,
  CheckCircle,
  Activity,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Target as TargetIcon,
  RefreshCw,
  TrendingDown,
  PenLine,
  Sparkles
} from 'lucide-react'
import { useMockUser } from '@/components/dev-mode'
import { calculateProgress } from '@/lib/mock-users'
import { MOCK_JOURNALS, MOCK_HABITS } from '@/lib/mock-data'
import { supabase } from '@/lib/supabase/client'
import XPExchangeModal from '@/components/arcade/XPExchangeModal'
import Image from 'next/image'
import AdPlacement from '@/components/AdPlacement'

interface MarketPrice {
  symbol: string
  price: number
  change: number
}

export default function HomePage() {
  const user = useMockUser()
  const progress = calculateProgress(user)
  const [prices, setPrices] = useState<MarketPrice[]>([
    { symbol: 'BTCUSDT', price: 0, change: 0 },
    { symbol: 'XAUUSDT', price: 0, change: 0 }
  ])
  const [activeCompetitions, setActiveCompetitions] = useState<any[]>([])
  const [loadingCompetitions, setLoadingCompetitions] = useState(true)
  const [isExchangeOpen, setIsExchangeOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Fetch prices
  const fetchPrices = async () => {
    try {
      const symbols = ['BTCUSDT', 'PAXGUSDT']
      const results = await Promise.all(symbols.map(async (s) => {
        const res = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${s}`)
        const data = await res.json()
        return {
          symbol: s === 'PAXGUSDT' ? 'XAUUSDT' : s,
          price: parseFloat(data.lastPrice),
          change: parseFloat(data.priceChangePercent)
        }
      }))
      setPrices(results)
    } catch (err) {
      console.error('Price fetch failed', err)
    }
  }

  // Fetch active competitions
  const fetchActiveComps = async () => {
    setLoadingCompetitions(true)
    try {
      const { data, error } = await supabase
        .from('trading_competitions')
        .select(`
          *,
          competition_entries!inner(*)
        `)
        .eq('competition_entries.user_id', user.id)
        .in('status', ['open', 'live'])
        .limit(2)
      
      if (data) setActiveCompetitions(data)
    } catch (err) {
      console.error('Failed to fetch active comps', err)
    } finally {
      setLoadingCompetitions(false)
    }
  }

  useEffect(() => {
    setMounted(true)
    fetchPrices()
    fetchActiveComps()
    const interval = setInterval(fetchPrices, 30000)
    return () => clearInterval(interval)
  }, [user.id])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const sentiment = useMemo(() => {
    const btcChange = prices.find(p => p.symbol === 'BTCUSDT')?.change || 0
    const base = 50 + btcChange * 5
    // Only apply random noise after mount to avoid hydration mismatch
    const noise = mounted ? (Math.random() * 10 - 5) : 0
    return Math.max(10, Math.min(90, base + noise))
  }, [prices, mounted])

  const recentJournal = MOCK_JOURNALS[0]
  const completedHabitsToday = MOCK_HABITS.filter(h => h.today).length

  // Dynamic AI Insight Generation
  const aiInsight = useMemo(() => {
    if (!mounted || prices[0].price === 0) return null
    
    const btc = prices.find(p => p.symbol === 'BTCUSDT')
    const xau = prices.find(p => p.symbol === 'XAUUSDT')
    
    const isBullish = (btc?.change || 0) > 0
    const priceStr = btc?.price.toLocaleString()
    
    const scenarios = [
      `BTC structure remains ${isBullish ? 'bullish' : 'neutral'} at $${priceStr}. Volume profile suggests ${isBullish ? 'absorption' : 'distribution'} near current levels.`,
      `Neural Scan: Detects ${isBullish ? 'long' : 'short'} liquidity cluster at $${priceStr}. High probability of mean reversion.`,
      `Market Fractals for ${btc?.symbol}: Current volatility is ${Math.abs(btc?.change || 0) > 2 ? 'elevated' : 'stable'}. Monitoring $${priceStr} pivot.`,
      `XAU/USD Correlator: Gold at $${xau?.price.toLocaleString()} shows ${isBullish ? 'inverse' : 'direct'} delta with BTC price action.`
    ]
    
    return scenarios[Math.floor(Date.now() / 60000) % scenarios.length]
  }, [prices, mounted])
  
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 max-w-6xl mx-auto px-6 py-8 space-y-12 pb-20 relative overflow-hidden">
      {/* AI Hex Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px), radial-gradient(#2563eb 0.5px, #f8fafc 0.5px)', backgroundSize: '20px 20px' }} />
      
      {/* Neural Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-400/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Neural Sync Bar */}
      <div className="bg-white/80 backdrop-blur-md overflow-hidden py-1.5 -mx-6 mb-8 border-y border-blue-100/50 shadow-sm">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1,2].map(i => (
            <div key={i} className="flex items-center gap-16 px-8">
              <span className="flex items-center gap-3 text-[9px] font-black text-blue-600 uppercase tracking-[0.4em]">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" /> NEURAL ENGINE STATUS: OPERATIONAL
              </span>
              <span className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">
                COGNITIVE LOAD: 14.2%
              </span>
              <span className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">
                SYNCING MARKET FRACTALS...
              </span>
              <span className="flex items-center gap-3 text-[9px] font-black text-blue-600 uppercase tracking-[0.4em]">
                AI CO-PILOT: ACTIVE
              </span>
            </div>
          ))}
        </div>
      </div>

      <XPExchangeModal 
        userId={user.id} 
        isOpen={isExchangeOpen} 
        onClose={() => setIsExchangeOpen(false)} 
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-12"
      >
        {/* Neural Hero Section */}
        <motion.div variants={itemVariants} className="flex flex-col lg:flex-row justify-between gap-12 items-center">
          <div className="space-y-6 flex-1">
            <div className="flex items-center gap-4">
              <div className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-[9px] font-black uppercase tracking-[0.3em] shadow-lg shadow-blue-200">
                AI CORE v4.0
              </div>
              <div className="flex items-center gap-2 text-[9px] font-black text-blue-600 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                NEURAL LINK ESTABLISHED
              </div>
            </div>
            <h1 className="text-7xl font-black tracking-tight text-slate-900 leading-[0.8]">
              VFPilot <span className="text-blue-600 block text-5xl mt-2">Intelligence</span>
            </h1>
            <div className="max-w-md p-4 bg-white/50 backdrop-blur-sm border-l-4 border-blue-600 rounded-r-2xl shadow-sm italic text-slate-500 font-medium">
              "Analyzing performance vectors for {mounted ? `user ${user.id.split('-')[0]}` : 'authorized user'}. Cognition synchronization at 98%."
            </div>
          </div>

          {/* The Neural Core Visualization */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Rotating Rings */}
            <div className="absolute inset-0 border-2 border-blue-100 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-4 border border-dashed border-blue-200 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-8 border-t-2 border-blue-400 rounded-full animate-[spin_5s_linear_infinite]" />
            
            {/* Inner Core */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 shadow-[0_0_50px_rgba(37,99,235,0.4)] flex flex-col items-center justify-center text-white relative z-10 animate-pulse-subtle">
              <div className="text-[10px] font-black tracking-widest mb-1">XP CORE</div>
              <div className="text-2xl font-black">{user.xp.toLocaleString()}</div>
            </div>

            {/* Floating Data Nodes */}
            <div className="absolute top-0 left-0 w-4 h-4 bg-blue-500 rounded-full blur-[2px] animate-bounce" />
            <div className="absolute bottom-10 right-0 w-3 h-3 bg-blue-300 rounded-full blur-[1px] animate-pulse" />
          </div>

          {/* Quick Metrics (Clean AI Style) */}
          <div className="grid grid-cols-1 gap-4 min-w-[200px]">
            {[
              { label: 'Cognitive Streak', value: `${user.streak}D`, color: 'text-orange-500' },
              { label: 'Neural Focus', value: '85.4%', color: 'text-blue-600' },
              { label: 'System Rank', value: '#1,402', color: 'text-slate-900' }
            ].map((m, i) => (
              <div key={i} className="bg-white/80 p-4 rounded-2xl border border-blue-50 shadow-sm flex flex-col group hover:border-blue-200 transition-all">
                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{m.label}</span>
                <span className={`text-xl font-black italic tracking-tighter ${m.color}`}>{m.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Ad Placement: Home Top */}
        <motion.div variants={itemVariants}>
          <AdPlacement position="home_top" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-8">
            <section className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-xl shadow-slate-200/50 overflow-hidden">
              <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Activity size={14} className="text-blue-600" /> Market Pulse
                </h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-[10px] font-bold text-slate-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
                  </div>
                  <button onClick={fetchPrices} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-300">
                    <RefreshCw size={14} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-slate-50">
                {prices.map((p) => (
                  <div key={p.symbol} className="p-8 space-y-3 group hover:bg-slate-50/50 transition-all">
                    <div className="flex justify-between items-center">
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">{p.symbol}</div>
                      <div className="w-12 h-6 overflow-hidden flex items-end">
                        <div className="flex items-end gap-[1px] h-full w-full opacity-30 group-hover:opacity-100 transition-opacity">
                          {[4,7,5,8,6,9,7,10,8,12].map((h, i) => (
                            <div key={i} className={`flex-1 rounded-t-sm ${p.change >= 0 ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ height: `${h * 4}%` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-3xl font-black text-slate-900 tracking-tighter group-hover:scale-105 origin-left transition-transform">
                      ${p.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </div>
                    <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${p.change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                      {p.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {p.change >= 0 ? '+' : ''}{p.change.toFixed(2)}%
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* AI Sentiment Analysis Engine */}
            <section className="bg-white/80 backdrop-blur-xl rounded-3xl p-10 border border-blue-50 shadow-xl shadow-blue-200/20 relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-50 rounded-full opacity-50 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Cognitive Bias Detection</h3>
                  </div>
                  <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden flex border border-slate-200/50">
                    <div className="h-full bg-gradient-to-r from-red-400 to-red-500 transition-all duration-1000" style={{ width: `${100 - sentiment}%` }} />
                    <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-1000" style={{ width: `${sentiment}%` }} />
                    <div className="absolute top-0 w-1 h-full bg-white shadow-2xl animate-pulse" style={{ left: `${sentiment}%` }} />
                  </div>
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <span>Bearish Vector</span>
                    <span>Bullish Vector</span>
                  </div>
                </div>
                <div className="text-center md:text-right min-w-[200px]">
                  <div className="text-5xl font-black text-blue-600 tracking-tighter italic leading-none">
                    {sentiment > 60 ? 'OPTIMISTIC' : sentiment < 40 ? 'CAUTIOUS' : 'NEUTRAL'}
                  </div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3">Neural Status</p>
                </div>
              </div>
            </section>

            <section className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Zap size={100} />
              </div>
              <div className="relative z-10 space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">Champion League</h3>
                    <p className="text-slate-400 text-sm font-medium">Your active trading competitions.</p>
                  </div>
                  <Link href="/arcade/challenge" className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    Browse All <ChevronRight size={14} />
                  </Link>
                </div>

                {loadingCompetitions ? (
                  <div className="h-32 bg-white/5 rounded-3xl animate-pulse" />
                ) : activeCompetitions.length > 0 ? (
                  <div className="space-y-4">
                    {activeCompetitions.map(comp => (
                      <Link key={comp.id} href={`/arcade/challenge/${comp.id}`} className="block p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/50 hover:bg-white/10 transition-all group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-xl">
                              {comp.asset.includes('BTC') ? '₿' : '🥇'}
                            </div>
                            <div>
                              <h4 className="font-black text-lg group-hover:text-blue-400 transition-colors">{comp.name}</h4>
                              <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                <Clock size={12} /> Ends in 3d 12h • {comp.asset}
                              </div>
                            </div>
                          </div>
                          <ArrowUpRight size={20} className="text-slate-600 group-hover:text-blue-400 transition-all" />
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white/5 rounded-3xl p-8 text-center space-y-4 border border-dashed border-white/10">
                    <Trophy size={40} className="mx-auto text-slate-700" />
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-300">No Active Entries</h4>
                      <p className="text-xs text-slate-500">Join a competition to start winning prizes.</p>
                    </div>
                    <Link href="/arcade/challenge" className="inline-block text-blue-400 font-black text-[10px] uppercase tracking-widest hover:underline">
                      Enter Arena Now
                    </Link>
                  </div>
                )}
              </div>
            </section>

            {/* Global Bounty Board - The Hunter Syndicate */}
            <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-2xl shadow-blue-900/20 border border-white/5">
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-blue-600/10 blur-3xl rounded-full animate-pulse" />
              
              <div className="flex items-center justify-between relative z-10 mb-8">
                <div className="space-y-1">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-400 flex items-center gap-2">
                    <Zap size={14} /> Global Bounty Board
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded border border-blue-500/30 uppercase">
                      Hunter Rank: {user.level > 10 ? 'Elite Mercenary' : 'Novice Hunter'}
                    </span>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                      Global Rank: #1,402
                    </span>
                  </div>
                </div>
                <button className="px-5 py-2 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40 border border-blue-400/50">
                  Post Contract
                </button>
              </div>
              
              <div className="space-y-6 relative z-10">
                {/* Single Prime Contract Focus */}
                <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600/20 to-slate-800 border border-blue-500/30 group/item hover:border-blue-400 hover:shadow-[0_0_50px_rgba(37,99,235,0.2)] transition-all cursor-pointer relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/10 blur-2xl rounded-full" />
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-blue-400 border border-white/5 shadow-inner">
                        <Zap size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest leading-none mb-1">Prime Contract</div>
                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">Requested by @ZenTrader</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 text-[8px] font-black uppercase tracking-[0.2em] animate-pulse">
                        High Priority
                      </div>
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-2 flex items-center gap-1">
                        <Clock size={10} /> 1h 45m Expiration
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-2xl font-black text-white leading-tight group-hover/item:text-blue-400 transition-colors tracking-tight">
                      Operation: XAU/USD Fractal Hunt
                    </h4>
                    
                    <p className="text-slate-400 text-[11px] font-medium leading-relaxed line-clamp-2">
                      Strategic analysis required for H4 Gold market structure. Detect hidden institutional fractals and provide a 48h projection.
                    </p>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                      <div className="space-y-1">
                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Syndicate Payout</div>
                        <div className="text-2xl font-black text-blue-400">15,000 VFC</div>
                      </div>
                      <Link href="/arcade/bazaar" className="px-8 py-4 rounded-2xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-500 transition-all shadow-[0_15px_30px_rgba(37,99,235,0.3)]">
                        Accept Contract
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Syndicate Leaderboard Preview */}
              <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">
                  <span>Top Bounty Hunters</span>
                  <Link href="/arcade/ranking" className="text-blue-400 hover:underline">Full Syndicate Rankings</Link>
                </div>
                <div className="flex gap-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="flex-1 bg-white/5 p-3 rounded-2xl border border-white/5 text-center group hover:bg-blue-600/20 transition-all">
                      <div className="w-8 h-8 rounded-full bg-slate-800 mx-auto mb-2 border border-white/10 group-hover:border-blue-400 transition-colors" />
                      <div className="text-[8px] font-black text-white truncate">HUNT_{i}02</div>
                      <div className="text-[7px] font-bold text-blue-400">12k VFC</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>

          {/* Right Column */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-8">
            <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Daily Protocols</h3>
                <div className="flex items-center gap-4">
                  <div className="flex gap-1">
                    {[1,2,3,4,5,6,7].map(i => (
                      <div key={i} className={`w-1.5 h-3 rounded-full ${i < 6 ? 'bg-emerald-400' : i === 6 ? 'bg-slate-200' : 'bg-slate-100'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {completedHabitsToday}/{MOCK_HABITS.length} DONE
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                {MOCK_HABITS.map(habit => (
                  <div key={habit.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-blue-500/30 transition-all">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${habit.today ? 'bg-emerald-100 text-emerald-600' : 'bg-white text-slate-300 border border-slate-100'}`}>
                        {habit.today ? <CheckCircle size={18} /> : <div className="w-3 h-3 rounded-full border-2 border-slate-200" />}
                      </div>
                      <span className={`text-sm font-bold ${habit.today ? 'text-slate-900' : 'text-slate-400'}`}>{habit.name}</span>
                    </div>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">+{habit.xp} XP</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Ad Placement: Home Sidebar */}
            <AdPlacement position="home_sidebar" />

            {/* AI Processing Feed */}
            <section className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-blue-50 shadow-lg space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-2xl rounded-full animate-pulse" />
              <div className="flex items-center justify-between relative z-10">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 flex items-center gap-2">
                  <Activity size={14} className="text-blue-600" /> LIVE COGNITIVE FEED
                </h3>
              </div>
              
              <div className="space-y-4 font-mono text-[10px] text-slate-400 overflow-hidden h-32 relative">
                <div className="space-y-2 animate-[marquee-v_10s_linear_infinite]">
                  <p className="flex items-center gap-2"><span className="text-blue-500">[OK]</span> Scanning RSI Divergence on {recentJournal?.symbol || 'XAUUSD'}...</p>
                  <p className="flex items-center gap-2"><span className="text-blue-500">[OK]</span> Sentiment Score: {mounted ? sentiment.toFixed(1) : '--.-'} calculated.</p>
                  <p className="flex items-center gap-2"><span className="text-emerald-500">[SYNC]</span> User streak verified: {user.streak} days.</p>
                  <p className="flex items-center gap-2"><span className="text-blue-500">[OK]</span> Analyzing Journal Entry ID: {mounted ? recentJournal?.id.slice(0,8) : '********'}...</p>
                  <p className="flex items-center gap-2"><span className="text-orange-500">[WARN]</span> Emotional bias detected in recent trades.</p>
                  <p className="flex items-center gap-2"><span className="text-blue-500">[OK]</span> Neural Core recalibrated.</p>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              </div>

              {aiInsight ? (
                <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4 relative overflow-hidden group border border-white/10 shadow-2xl">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-all">
                    <Sparkles size={60} />
                  </div>
                  <div className="space-y-1 relative z-10">
                    <div className="flex justify-between items-center">
                      <div className="text-[9px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
                        LIVE AGENT INSIGHT
                      </div>
                      <button 
                        onClick={() => fetchPrices()}
                        className="text-[8px] font-black text-slate-500 hover:text-blue-400 uppercase tracking-tighter flex items-center gap-1 transition-colors"
                      >
                        <RefreshCw size={8} className={prices[0].price === 0 ? 'animate-spin' : ''} /> Recalibrate
                      </button>
                    </div>
                    <h4 className="text-xl font-black tracking-tight text-white">Market Sync: {prices[0].symbol}</h4>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 relative group-hover:border-blue-500/30 transition-all">
                    <p className="text-slate-300 text-xs italic leading-relaxed relative z-10">
                      "{aiInsight}"
                    </p>
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-600/50" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-[8px] font-mono text-slate-500 uppercase">Confidence: 94.2% • Latency: 42ms</div>
                    <Link href="/journal/coach" className="inline-flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-white transition-colors">
                      Deep Analysis <ChevronRight size={12} />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="p-10 text-center bg-slate-50 rounded-3xl border border-slate-100 border-dashed">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <RefreshCw size={20} className="text-blue-600 animate-spin" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Neural Link Synchronizing...</p>
                </div>
              )}
            </section>
          </motion.div>
        </div>
      </motion.div>

      {/* Core Portals */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-8"
      >
        <Link href="/journal" className="group relative overflow-hidden rounded-[3rem] bg-white border border-slate-100 p-10 shadow-sm hover:shadow-2xl hover:border-blue-500/30 transition-all flex flex-col justify-between h-[280px]">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all text-blue-600">
            <BookOpen size={120} />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shadow-sm">
              <BookOpen size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 leading-none">Journal <span className="text-blue-600">Board</span></h2>
              <p className="text-slate-500 font-medium mt-2 max-w-[200px]">Review performance, habits, and AI intelligence.</p>
            </div>
          </div>
          <div className="relative z-10 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600">
            Open Intelligence Center <ChevronRight size={16} className="group-hover:translate-x-2 transition-all" />
          </div>
        </Link>

        <Link href="/arcade" className="group relative overflow-hidden rounded-[3rem] bg-slate-900 p-10 shadow-2xl hover:shadow-blue-900/20 transition-all flex flex-col justify-between h-[280px]">
          <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all text-white">
            <Gamepad2 size={120} />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/10 shadow-sm">
              <Gamepad2 size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white leading-none">Trade <span className="text-blue-500">Arcade</span></h2>
              <p className="text-slate-400 font-medium mt-2 max-w-[200px]">Train your skills with pattern recognition games.</p>
            </div>
          </div>
          <div className="relative z-10 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-500">
            Enter Training Ground <ChevronRight size={16} className="group-hover:translate-x-2 transition-all" />
          </div>
        </Link>
      </motion.div>

      {/* Philosophy Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <TargetIcon size={200} />
        </div>
        <div className="relative z-10 grid lg:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <Flame size={24} className="text-orange-400" />
            </div>
            <h3 className="text-xl font-black tracking-tight">01. Discipline</h3>
            <p className="text-blue-100 text-sm font-medium leading-relaxed">
              Trình tự giao dịch chuẩn mực. Xây dựng thói quen chuyên nghiệp qua hệ thống Daily Protocols.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <Zap size={24} className="text-yellow-400" />
            </div>
            <h3 className="text-xl font-black tracking-tight">02. Data Intelligence</h3>
            <p className="text-blue-100 text-sm font-medium leading-relaxed">
              Biến dữ liệu thành trí tuệ. AI Co-Pilot phân tích sâu tâm lý và hiệu suất để tối ưu hóa lệnh giao dịch.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <Trophy size={24} className="text-emerald-400" />
            </div>
            <h3 className="text-xl font-black tracking-tight">03. Skill Mastery</h3>
            <p className="text-blue-100 text-sm font-medium leading-relaxed">
              Luyện tập không rủi ro. Arcade Games được thiết kế để rèn luyện khả năng nhận diện mô hình và kiểm soát cảm xúc.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Quick Nav Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10">
        <NavCard href="/journal/write" icon={PenLine} title="New Log" desc="Quick Entry" />
        <NavCard href="/arcade/challenge" icon={Trophy} title="Arena" desc="Win Prizes" />
        <NavCard href="/journal/habits" icon={Calendar} title="Protocols" desc="Daily Habits" />
        <NavCard href="/settings" icon={Activity} title="Profile" desc="System Config" />
      </div>
      {/* Floating AI Assistant Avatar */}
      <motion.div 
        initial={{ opacity: 0, scale: 0, x: 50 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 2, type: 'spring' }}
        className="fixed bottom-8 right-8 z-[100] group"
      >
        <Link href="/journal/coach" className="relative block">
          {/* Status Bubble */}
          <div className="absolute -top-12 right-0 bg-white shadow-xl border border-blue-100 rounded-2xl px-4 py-2 text-[10px] font-black text-blue-600 uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all -translate-y-2 group-hover:translate-y-0">
            Debrief Required <span className="animate-pulse">_</span>
          </div>
          
          {/* Neural Ping Ring */}
          <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20 scale-150" />
          
          {/* Avatar Container */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 p-0.5 shadow-2xl shadow-blue-500/40 relative z-10 group-hover:scale-110 transition-transform cursor-pointer">
            <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden relative border border-white/20">
              <Image 
                src="/brain/54bfdcbf-193e-4aeb-ab80-12b5ae374d4b/ai_assistant_avatar_1776951412931.png" 
                alt="AI Assistant"
                fill
                className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </div>
            {/* Online Indicator */}
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-slate-50 rounded-full shadow-lg" />
          </div>
        </Link>
      </motion.div>
    </main>
  )
}

function NavCard({ href, icon: Icon, title, desc }: { href: string; icon: any; title: string; desc: string }) {
  return (
    <Link href={href} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:border-blue-500/30 hover:shadow-xl transition-all group">
      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors mb-4">
        <Icon size={20} />
      </div>
      <h4 className="font-black text-slate-900 uppercase tracking-tight">{title}</h4>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{desc}</p>
    </Link>
  )
}
