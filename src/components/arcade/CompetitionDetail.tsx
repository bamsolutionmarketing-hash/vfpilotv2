'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  ChevronRight,
  Trophy,
  AlertTriangle,
  RefreshCw,
  Info,
  Users,
  Crown,
  ExternalLink,
  ArrowLeft,
  Target,
  Zap,
  CheckCircle2,
  XCircle
} from 'lucide-react'
import Link from 'next/link'
import { useMockUser } from '@/components/dev-mode'
import { supabase } from '@/lib/supabase/client'
import { spendVFC, awardXPToPool, getWallet, formatVFC } from '@/lib/arcade/arcade-wallet'

interface Competition {
  id: string
  name: string
  description: string | null
  asset: string
  status: string
  max_participants: number | null
  entry_capital: number
  entry_fee_vfc: number
  max_leverage: number
  start_at: string
  settle_at: string
  settlement_price: number | null
  sponsor_name: string | null
  sponsor_logo_url: string | null
  sponsor_url: string | null
  organizer: string
  prizes: Array<{ rank: number; reward: string }>
  rules: string | null
}

interface Entry {
  id: string
  user_id: string
  side: 'BUY' | 'SELL'
  leverage: number
  entry_price: number
  close_price: number | null
  pnl: number
  pnl_percent: number
  rank: number | null
  status: string
}

interface LeaderboardRow {
  user_id: string
  display_name: string | null
  side: string
  leverage: number
  entry_price: number
  pnl: number
  pnl_percent: number
  rank: number | null
  status: string
}

interface PriceData {
  symbol: string
  price: string
}

function getTimeRemaining(settleAt: string) {
  const diff = new Date(settleAt).getTime() - Date.now()
  if (diff <= 0) return 'Ended'
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  if (days > 0) return `${days}d ${hours}h ${mins}m`
  if (hours > 0) return `${hours}h ${mins}m`
  return `${mins}m`
}

export default function CompetitionDetail({ competitionId }: { competitionId: string }) {
  const user = useMockUser()
  const userId = user.id

  const [comp, setComp] = useState<Competition | null>(null)
  const [myEntry, setMyEntry] = useState<Entry | null>(null)
  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([])
  const [participantCount, setParticipantCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [walletBalance, setWalletBalance] = useState<number>(0)

  const [currentPrice, setCurrentPrice] = useState<number | null>(null)
  const [isLoadingPrice, setIsLoadingPrice] = useState(false)
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY')
  const [leverage, setLeverage] = useState(10)
  const [error, setError] = useState<string | null>(null)

  const fetchPrice = async (asset: string) => {
    setIsLoadingPrice(true)
    try {
      const symbol = asset.includes('XAU') ? 'PAXGUSDT' : asset
      const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`)
      const data: PriceData = await res.json()
      setCurrentPrice(parseFloat(data.price))
    } catch (err) {
      console.error('Price fetch failed', err)
    } finally {
      setIsLoadingPrice(false)
    }
  }

  const loadData = async () => {
    setLoading(true)

    // Load wallet
    const wallet = await getWallet(userId)
    setWalletBalance(wallet.balance)

    // Load competition
    const { data: compData } = await supabase
      .from('trading_competitions')
      .select('*')
      .eq('id', competitionId)
      .single()
    
    if (compData) {
      setComp(compData as Competition)
      fetchPrice(compData.asset)
    }

    // Load my entry
    const { data: entryData } = await supabase
      .from('competition_entries')
      .select('*')
      .eq('competition_id', competitionId)
      .eq('user_id', userId)
      .single()
    
    if (entryData) setMyEntry(entryData as Entry)

    // Load leaderboard
    const { data: lbData } = await supabase
      .from('competition_leaderboard')
      .select('*')
      .eq('competition_id', competitionId)
      .order('pnl', { ascending: false })
      .limit(20)
    
    if (lbData) setLeaderboard(lbData as LeaderboardRow[])

    // Count participants
    const { count } = await supabase
      .from('competition_entries')
      .select('*', { count: 'exact', head: true })
      .eq('competition_id', competitionId)
    setParticipantCount(count || 0)

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [competitionId, userId])

  const handlePlaceTrade = async () => {
    if (!currentPrice || !comp) return
    if (leverage > comp.max_leverage) return
    setError(null)

    // 1. Check & Deduct VFC Fee
    if (comp.entry_fee_vfc > 0) {
      const { success, newBalance } = await spendVFC(userId, comp.entry_fee_vfc)
      if (!success) {
        setError(`Bạn không đủ VFC để tham gia. Cần ${comp.entry_fee_vfc} VFC.`)
        return
      }
      setWalletBalance(newBalance)
    }

    // 2. Insert Entry
    const { error: dbError } = await supabase
      .from('competition_entries')
      .insert({
        competition_id: competitionId,
        user_id: userId,
        side,
        leverage,
        entry_price: currentPrice,
        status: 'active'
      })

    if (dbError) {
      setError('Lỗi khi tham gia: ' + dbError.message)
      return
    }

    // 3. Award Participation XP
    awardXPToPool(5)
    
    loadData()
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="h-64 bg-white rounded-[3rem] animate-pulse" />
        <div className="h-96 bg-white rounded-[3rem] animate-pulse" />
      </div>
    )
  }

  if (!comp) {
    return (
      <div className="max-w-6xl mx-auto p-6 text-center py-20">
        <h2 className="text-2xl font-black text-slate-400">Competition not found</h2>
        <Link href="/arcade/challenge" className="text-blue-500 font-bold mt-4 inline-block">← Back to Arena</Link>
      </div>
    )
  }

  const isFull = comp.max_participants ? participantCount >= comp.max_participants : false
  const canTrade = (comp.status === 'open' || comp.status === 'live') && !myEntry && !isFull

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Back nav */}
      <Link href="/arcade/challenge" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
        <ArrowLeft size={14} /> Back to Arena
      </Link>

      {/* Competition Hero */}
      <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-12 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full" />
        
        {/* Sponsor Badge */}
        {comp.sponsor_name && (
          <div className="absolute top-6 right-6 flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            {comp.sponsor_logo_url && (
              <img src={comp.sponsor_logo_url} alt={comp.sponsor_name} className="h-6 object-contain" />
            )}
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
              Powered by {comp.sponsor_name}
            </span>
            {comp.sponsor_url && (
              <a href={comp.sponsor_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={12} className="text-slate-400" />
              </a>
            )}
          </div>
        )}

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-400">
            <Zap size={14} /> {comp.organizer}
          </div>
          <h1 className="text-4xl font-black tracking-tight uppercase italic">{comp.name}</h1>
          {comp.description && <p className="text-slate-400 font-medium max-w-xl">{comp.description}</p>}
          
          {/* Stats */}
          <div className="flex items-center gap-6 pt-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-300">
              <Clock size={16} />
              {comp.status === 'settled' ? 'Settled' : getTimeRemaining(comp.settle_at)}
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-300">
              <Users size={16} />
              {participantCount}{comp.max_participants ? `/${comp.max_participants}` : ''} traders
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-300">
              <Target size={16} />
              {comp.asset}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Trade Form or Status */}
          {canTrade ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl space-y-10"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
                  <TrendingUp size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 uppercase italic">Enter Position</h2>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-slate-400 font-medium text-sm">
                      Capital: {comp.entry_capital}U • Max Leverage: {comp.max_leverage}x
                    </p>
                    {comp.entry_fee_vfc > 0 && (
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-tight">
                        Entry Fee: {comp.entry_fee_vfc} VFC
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Wallet Info */}
              <div className="flex items-center justify-between px-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Zap size={14} className="text-amber-500" />
                  Arcade Wallet: <span className="text-slate-900">{formatVFC(walletBalance)} VFC</span>
                </div>
                {comp.entry_fee_vfc > walletBalance && !userId.startsWith('admin-') && (
                  <span className="text-[10px] font-bold text-red-500 uppercase">Insufficient Funds</span>
                )}
              </div>

              {/* Current Price */}
              <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Current {comp.asset} Price</div>
                  <div className="text-3xl font-black text-slate-900 tracking-tighter">
                    ${currentPrice?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || '---'}
                  </div>
                </div>
                <button onClick={() => fetchPrice(comp.asset)} className="p-3 hover:bg-white rounded-full transition-colors">
                  <RefreshCw size={20} className={`${isLoadingPrice ? 'animate-spin' : ''} text-slate-400`} />
                </button>
              </div>

              {/* Side Selection */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setSide('BUY')}
                  className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] border-2 transition-all ${
                    side === 'BUY' ? 'bg-emerald-50 border-emerald-500 text-emerald-600 shadow-lg' : 'bg-white border-slate-100 text-slate-400 opacity-60'
                  }`}
                >
                  <TrendingUp size={28} />
                  <span className="font-black uppercase tracking-widest text-sm">BUY / LONG</span>
                </button>
                <button
                  onClick={() => setSide('SELL')}
                  className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] border-2 transition-all ${
                    side === 'SELL' ? 'bg-red-50 border-red-500 text-red-600 shadow-lg' : 'bg-white border-slate-100 text-slate-400 opacity-60'
                  }`}
                >
                  <TrendingDown size={28} />
                  <span className="font-black uppercase tracking-widest text-sm">SELL / SHORT</span>
                </button>
              </div>

              {/* Leverage */}
              <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-3xl font-black text-slate-900 tracking-tighter">{leverage}x</span>
                  <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${leverage > comp.max_leverage * 0.5 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                    {leverage > comp.max_leverage * 0.5 ? 'HIGH RISK' : 'MODERATE'}
                  </span>
                </div>
                <input 
                  type="range" min="1" max={comp.max_leverage} step="1" 
                  value={leverage} onChange={(e) => setLeverage(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] font-black text-slate-400">
                  <span>1X</span>
                  <span>{Math.floor(comp.max_leverage / 2)}X</span>
                  <span>{comp.max_leverage}X</span>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-medium">
                  <AlertTriangle size={18} />
                  {error}
                </div>
              )}

              <button
                onClick={handlePlaceTrade}
                disabled={!currentPrice || (comp.entry_fee_vfc > walletBalance && !userId.startsWith('admin-'))}
                className="w-full py-5 rounded-[2rem] bg-slate-900 text-white font-black text-lg uppercase tracking-widest hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-4 group disabled:opacity-50"
              >
                Submit Position <ChevronRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          ) : myEntry ? (
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                {myEntry.status === 'settled' ? (
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${myEntry.pnl >= 0 ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'}`}>
                    {myEntry.pnl >= 0 ? <CheckCircle2 size={28} /> : <XCircle size={28} />}
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 animate-pulse">
                    <Clock size={28} />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-black text-slate-900 uppercase italic">
                    {myEntry.status === 'settled' ? 'Position Settled' : 'Position Active'}
                  </h3>
                  <p className="text-sm text-slate-400 font-medium">
                    {myEntry.side} @ {myEntry.leverage}x leverage
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-5 rounded-2xl">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Entry Price</div>
                  <div className="text-xl font-black text-slate-900">${myEntry.entry_price.toLocaleString()}</div>
                </div>
                {myEntry.close_price && (
                  <div className="bg-slate-50 p-5 rounded-2xl">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Close Price</div>
                    <div className="text-xl font-black text-slate-900">${myEntry.close_price.toLocaleString()}</div>
                  </div>
                )}
                {myEntry.status === 'settled' && (
                  <div className={`p-5 rounded-2xl col-span-2 ${myEntry.pnl >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                    <div className="text-[10px] font-black uppercase tracking-widest mb-1 text-slate-400">P&L</div>
                    <div className={`text-3xl font-black ${myEntry.pnl >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {myEntry.pnl >= 0 ? '+' : ''}${myEntry.pnl.toFixed(2)} ({myEntry.pnl_percent?.toFixed(1)}%)
                    </div>
                  </div>
                )}
              </div>

              {currentPrice && myEntry.status === 'active' && (
                <div className="bg-blue-50 p-4 rounded-2xl flex items-center gap-3">
                  <Info size={16} className="text-blue-500" />
                  <span className="text-sm text-blue-800 font-medium">Current price: ${currentPrice.toLocaleString()} — awaiting settlement.</span>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-center py-16 space-y-4">
              {isFull ? (
                <>
                  <AlertTriangle size={40} className="mx-auto text-amber-500" />
                  <h3 className="text-xl font-black text-slate-900">Competition Full</h3>
                  <p className="text-sm text-slate-400">Maximum participants reached.</p>
                </>
              ) : (
                <>
                  <Clock size={40} className="mx-auto text-slate-300" />
                  <h3 className="text-xl font-black text-slate-900">Competition Closed</h3>
                  <p className="text-sm text-slate-400">This competition is no longer accepting entries.</p>
                </>
              )}
            </div>
          )}

          {/* Rules */}
          {comp.rules && (
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-4">
              <h3 className="text-lg font-black uppercase italic text-slate-900">Rules</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed whitespace-pre-wrap">{comp.rules}</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Leaderboard */}
          <div className="bg-slate-900 rounded-[3rem] p-8 text-white space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Trophy size={60} />
            </div>
            <div className="relative z-10 space-y-6">
              <h3 className="text-xl font-black italic uppercase">Leaderboard</h3>
              {leaderboard.length > 0 ? (
                <div className="space-y-3">
                  {leaderboard.map((item, idx) => (
                    <div key={idx} className={`flex items-center justify-between p-3 rounded-2xl border ${item.user_id === userId ? 'bg-blue-500/10 border-blue-500/30' : 'bg-white/5 border-white/5'}`}>
                      <div className="flex items-center gap-3">
                        <span className="w-6 text-xs font-black text-slate-500">#{idx + 1}</span>
                        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-black text-[10px]">
                          {item.display_name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <span className="text-xs font-bold truncate block max-w-[80px]">{item.display_name || 'Anonymous'}</span>
                          <span className="text-[9px] text-slate-500">{item.side} {item.leverage}x</span>
                        </div>
                      </div>
                      <span className={`text-xs font-black ${(item.pnl || 0) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {(item.pnl || 0) >= 0 ? '+' : ''}${(item.pnl || 0).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 text-sm font-bold">
                  No entries yet. Be the first!
                </div>
              )}
            </div>
          </div>

          {/* Prizes */}
          {comp.prizes && comp.prizes.length > 0 && (
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-[3rem] p-8 border border-amber-100 space-y-4">
              <h3 className="text-lg font-black uppercase italic text-amber-900 flex items-center gap-2">
                <Crown size={18} /> Prizes
              </h3>
              <div className="space-y-3">
                {comp.prizes.map((prize, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-2xl border border-amber-100">
                    <span className="font-black text-amber-700">#{prize.rank}</span>
                    <span className="font-bold text-amber-900 text-sm">{prize.reward}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Info */}
          <div className="bg-white rounded-[3rem] p-8 border border-slate-100 space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Competition Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Organizer</span>
                <span className="font-bold text-slate-900">{comp.organizer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Start</span>
                <span className="font-bold text-slate-900">{new Date(comp.start_at).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Settlement</span>
                <span className="font-bold text-slate-900">{new Date(comp.settle_at).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Capital</span>
                <span className="font-bold text-slate-900">{comp.entry_capital}U</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
