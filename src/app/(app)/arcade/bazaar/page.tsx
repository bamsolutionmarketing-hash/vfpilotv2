'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  Plus,
  Search,
  Target,
  Zap,
  Coins,
  Clock,
  ArrowLeft,
  ChevronRight,
  Shield,
  CheckCircle2,
  AlertTriangle,
  X,
  Trophy,
  Crown,
  RefreshCw,
  Briefcase,
  UserCheck
} from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'
import { useMockUser } from '@/components/dev-mode'
import { getWallet, formatVFC, type ArcadeWallet } from '@/lib/arcade/arcade-wallet'
import { getInventory, addItemToInventory, type InventoryItem, fetchBTCVolatility, getDynamicPrice } from '@/lib/arcade/inventory'

type JobType = 'request' | 'service'
type TabType = 'hiring' | 'offering' | 'marketplace'

interface Bounty {
  id: string
  creator_id: string
  title: string
  description: string
  reward_vfc: number
  status: 'open' | 'claimed' | 'closed'
  created_at: string
  job_type: JobType
  creator_name?: string
}

export default function BazaarPage() {
  const user = useMockUser()
  const userId = user.id

  const [wallet, setWallet] = useState<ArcadeWallet | null>(null)
  const [bounties, setBounties] = useState<Bounty[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [acceptedBounties, setAcceptedBounties] = useState<string[]>([])
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false)
  const [selectedBounty, setSelectedBounty] = useState<Bounty | null>(null)
  
  // New Tab State
  const [activeTab, setActiveTab] = useState<TabType>('hiring')

  const handleAccept = (id: string) => {
    setAcceptedBounties(prev => [...prev, id])
  }

  const handleSubmitProof = (bounty: Bounty) => {
    setSelectedBounty(bounty)
    setIsSubmitModalOpen(true)
  }

  const generateSystemBounties = useCallback((): Bounty[] => {
    const assets = ['BTCUSDT', 'ETHUSDT', 'XAUUSD', 'SOLUSDT', 'EURUSD', 'GBPUSD', 'NDX100']
    const actions = ['Volatility Scan', 'Resistance Probe', 'Liquidity Analysis', 'Order Flow Brief', 'Trend Mapping']
    const systemBounties: Bounty[] = []

    for (let i = 0; i < 20; i++) {
      const asset = assets[Math.floor(Math.random() * assets.length)]
      const action = actions[Math.floor(Math.random() * actions.length)]
      const reward = Math.floor(Math.random() * 301) + 400

      systemBounties.push({
        id: `sys-${i}`,
        creator_id: 'system',
        title: `Dispatch: ${asset} ${action}`,
        description: `Automated reconnaissance required for ${asset}. Perform a technical sweep of current ${action.toLowerCase()} and submit your thesis.`,
        reward_vfc: reward,
        status: 'open',
        created_at: new Date().toISOString(),
        job_type: 'request',
        creator_name: `Syndicate Dispatch #${1000 + i}`
      })
    }
    return systemBounties
  }, [])

  const DEFAULT_BOUNTIES: Bounty[] = [
    {
      id: 'd1',
      creator_id: 'admin',
      title: 'Operation: XAU/USD Fractal Hunt',
      description: 'Strategic analysis required for H4 Gold market structure. Detect hidden fractals and provide a 48h projection.\n\n[STRATEGIC DATA]\nTarget: XAUUSD\nTimeframe: H4\nRequired: Chart + Thesis',
      reward_vfc: 15000,
      status: 'open',
      created_at: new Date().toISOString(),
      job_type: 'request',
      creator_name: 'Syndicate Command'
    },
    {
      id: 'd2',
      creator_id: 'admin',
      title: 'Intel: BTC/USDT Liquidity Gap',
      description: 'Identify institutional liquidity traps near $68k. Map the order book imbalance and provide a tactical entry map.\n\n[STRATEGIC DATA]\nTarget: BTCUSDT\nTimeframe: M15\nRequired: Volume Profile Proof',
      reward_vfc: 25000,
      status: 'open',
      created_at: new Date().toISOString(),
      job_type: 'request',
      creator_name: 'Whale Dispatch'
    },
    // Add some default services
    {
      id: 's1',
      creator_id: 'merc-1',
      title: 'Pro Elliot Wave Mapping',
      description: 'I will provide a full 5-wave structural breakdown of any crypto asset on the Daily timeframe. High accuracy, annotated TradingView chart included.',
      reward_vfc: 5000,
      status: 'open',
      created_at: new Date().toISOString(),
      job_type: 'service',
      creator_name: 'WaveRider'
    },
    {
      id: 's2',
      creator_id: 'merc-2',
      title: 'Smart Money Concepts Audit',
      description: 'Send me your chart, and I will highlight all valid Order Blocks, Fair Value Gaps, and Liquidity Pools within 2 hours.',
      reward_vfc: 3500,
      status: 'open',
      created_at: new Date().toISOString(),
      job_type: 'service',
      creator_name: 'SMCHunter'
    }
  ]

  const fetchBounties = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('bazaar_bounties')
        .select('*, creator:user_profiles(display_name)')
        .eq('status', 'open')
        .order('created_at', { ascending: false })
      
      const systemBounties = generateSystemBounties()
      let combinedBounties = [...DEFAULT_BOUNTIES, ...systemBounties]

      if (data && data.length > 0) {
        const dbBounties = data.map((b: any) => ({
          ...b,
          job_type: b.job_type || 'request', // Default to request for old data
          creator_name: b.creator?.display_name || 'Anonymous'
        }))
        combinedBounties = [...dbBounties, ...DEFAULT_BOUNTIES, ...systemBounties]
      }
      
      setBounties(combinedBounties)
    } catch (e) {
      setBounties(DEFAULT_BOUNTIES)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getWallet(userId).then(setWallet)
    fetchBounties()
  }, [userId])

  const syndicate_perks = [
    { id: 'bounty-pin', name: 'Priority Dispatch', price: 3500, icon: Target, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Ghim hợp đồng của bạn lên đầu bảng tin Syndicate trong 24h.' },
    { id: 'escrow-insure', name: 'Escrow Insurance', price: 8000, icon: Shield, color: 'text-emerald-500', bg: 'bg-emerald-50', desc: 'Bảo hiểm ký quỹ: Hoàn 50% VFC nếu không có Mercenary nào nhận hợp đồng.' },
    { id: 'expert-verify', name: 'Elite Verification', price: 25000, icon: Crown, color: 'text-amber-500', bg: 'bg-amber-50', desc: 'Hợp đồng của bạn được gắn nhãn [VERIFIED], thu hút các Hunter trình độ cao nhất.' },
  ]

  const filteredBounties = bounties.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.description.toLowerCase().includes(searchQuery.toLowerCase())
    if (!matchesSearch) return false
    
    if (activeTab === 'hiring') return b.job_type === 'request'
    if (activeTab === 'offering') return b.job_type === 'service'
    return false // Marketplace handles its own display
  })

  return (
    <div className="min-h-screen bg-[#fafafa] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20 relative z-10 space-y-12">

        {/* Header HUD */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <Link href="/arcade" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft size={14} /> Back to Arcade
            </Link>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter italic uppercase">
              Mercenary <span className="text-blue-600">Bazaar</span>
            </h1>
            <p className="text-slate-500 font-medium text-lg max-w-xl">
              The social economy of VFPilot. Hire experts, offer your skills, and trade operational intel.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            {/* Wallet Card */}
            <div className="flex items-center gap-4 px-8 py-6 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl shadow-slate-900/20">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-yellow-400">
                <Coins size={24} />
              </div>
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Số dư Bazaar</div>
                <div className="text-3xl font-black text-white italic tracking-tight">
                  {wallet ? `${formatVFC(wallet.balance)} VFC` : '...'}
                </div>
              </div>
            </div>
            
            {/* Dynamic CTA Button */}
            {activeTab !== 'marketplace' && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className={`flex items-center gap-3 px-8 py-6 rounded-[2.5rem] text-white font-black uppercase tracking-widest hover:scale-[1.05] transition-all shadow-xl active:scale-95 ${
                  activeTab === 'hiring' ? 'bg-blue-600 shadow-blue-200' : 'bg-emerald-600 shadow-emerald-200'
                }`}
              >
                <Plus size={24} /> {activeTab === 'hiring' ? 'Post Bounty' : 'Offer Service'}
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-4 p-2 bg-slate-200/50 rounded-full w-fit">
          <button 
            onClick={() => setActiveTab('hiring')}
            className={`flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
              activeTab === 'hiring' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Target size={18} /> Thuê (Hiring)
          </button>
          <button 
            onClick={() => setActiveTab('offering')}
            className={`flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
              activeTab === 'offering' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Briefcase size={18} /> Nhận Việc (Offering)
          </button>
          <button 
            onClick={() => setActiveTab('marketplace')}
            className={`flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
              activeTab === 'marketplace' ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <ShoppingBag size={18} /> Chợ Đồ (Items)
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left: Main Content Section */}
          <div className="lg:col-span-8 space-y-12">
            
            {activeTab !== 'marketplace' && (
              <div className="bg-white/40 p-8 lg:p-12 rounded-[4rem] border border-white shadow-sm space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] ml-1 opacity-50 mb-1 block">
                      {activeTab === 'hiring' ? 'Bounty Requests' : 'Available Services'}
                    </span>
                    <h2 className="text-3xl font-black text-slate-900 uppercase italic flex items-center gap-3">
                      {activeTab === 'hiring' ? <Target size={28} className="text-red-500" /> : <UserCheck size={28} className="text-emerald-500" />} 
                      {activeTab === 'hiring' ? 'Bounty Board' : 'Mercenary Hub'}
                    </h2>
                  </div>
                  <div className="relative w-64">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white border border-slate-100 rounded-full py-3 pl-12 pr-4 text-xs font-bold focus:ring-2 focus:ring-blue-600/10 outline-none"
                    />
                  </div>
                </div>

                {loading ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-48 bg-white rounded-[2.5rem] animate-pulse" />)}
                  </div>
                ) : filteredBounties.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredBounties.map(bounty => (
                      <BountyCard 
                        key={bounty.id} 
                        bounty={bounty} 
                        userId={userId} 
                        isAccepted={acceptedBounties.includes(bounty.id)}
                        onAccept={() => handleAccept(bounty.id)}
                        onSubmit={() => handleSubmitProof(bounty)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-[3rem] p-20 text-center border border-slate-100 border-dashed space-y-4">
                    <div className="text-6xl grayscale opacity-50">🔭</div>
                    <h3 className="text-xl font-black text-slate-400 uppercase italic">
                      {activeTab === 'hiring' ? 'No active bounties' : 'No services offered'}
                    </h3>
                    <p className="text-slate-400 font-medium">Be the first to post here!</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'marketplace' && (
              <div className="bg-white/40 p-8 lg:p-12 rounded-[4rem] border border-white shadow-sm">
                <ItemMarketplace userId={userId} />
              </div>
            )}
          </div>

          {/* Right: Sidebar Sections */}
          <div className="lg:col-span-4 space-y-12">
            <div className="bg-blue-600/5 p-8 lg:p-10 rounded-[4rem] border border-blue-100/50 space-y-10">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600/50 ml-1">Operational Upgrades</span>
                <h2 className="text-3xl font-black text-slate-900 uppercase italic flex items-center gap-3">
                  <Shield size={28} className="text-blue-600" /> Syndicate Perks
                </h2>
              </div>

            <div className="space-y-4">
              {syndicate_perks.map(item => (
                <div key={item.id} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all space-y-4 relative">
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[8px] font-black uppercase tracking-widest animate-pulse">Operational</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center`}>
                      <item.icon size={24} />
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Fee</div>
                      <div className="text-xl font-black text-slate-900">{formatVFC(item.price)} VFC</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 uppercase italic">{item.name}</h4>
                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed mt-1">{item.desc}</p>
                  </div>
                  <button className="w-full py-3 rounded-2xl bg-blue-600 text-white font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] active:scale-95 shadow-lg shadow-blue-200 transition-all">
                    Activate Perk
                  </button>
                </div>
              ))}
            </div>
          </div>

            {/* Top Intelligence Mercenaries */}
            <div className="bg-slate-900 rounded-[3rem] p-8 text-white space-y-8 shadow-2xl relative overflow-hidden border border-white/5">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <Trophy size={80} />
              </div>
              <div className="relative z-10 space-y-6">
                <div>
                  <h3 className="text-xl font-black uppercase italic text-blue-400">Top Mercenaries</h3>
                  <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Ranked by Intel VFC Earned</p>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: 'GhostTrader', earned: '1.2M', rank: 1, color: 'text-amber-400' },
                    { name: 'NeonHunter', earned: '840k', rank: 2, color: 'text-slate-300' },
                    { name: 'SilentAlpha', earned: '620k', rank: 3, color: 'text-orange-400' }
                  ].map(m => (
                    <div key={m.rank} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-all">
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-black ${m.color}`}>#{m.rank}</span>
                        <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{m.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-black text-blue-400">{m.earned} VFC</div>
                        <div className="text-[7px] font-bold text-slate-500 uppercase">Total Conquest</div>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href="/arcade/board"
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40"
                >
                  Enter Global Hall of Fame <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <CreateBountyModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        userId={userId}
        jobType={activeTab === 'hiring' ? 'request' : 'service'}
        onSuccess={fetchBounties}
      />

      {selectedBounty && (
        <SubmitProofModal 
          isOpen={isSubmitModalOpen} 
          onClose={() => setIsSubmitModalOpen(false)} 
          bounty={selectedBounty} 
        />
      )}
    </div>
  )
}

function BountyCard({ 
  bounty, 
  userId, 
  isAccepted, 
  onAccept,
  onSubmit
}: { 
  bounty: Bounty; 
  userId: string; 
  isAccepted: boolean;
  onAccept: () => void;
  onSubmit: () => void;
}) {
  const isRequest = bounty.job_type === 'request'
  const accentColor = isRequest ? 'text-blue-600' : 'text-emerald-600'
  const bgBadge = isRequest ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-5 transition-opacity">
        {isRequest ? <Target size={120} /> : <Briefcase size={120} />}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-400">
            {bounty.creator_name?.charAt(0)}
          </div>
          <div>
            <div className="text-[9px] font-black uppercase tracking-widest text-slate-400">{isRequest ? 'Posted by' : 'Service by'}</div>
            <div className="text-xs font-black text-slate-900">{bounty.creator_name}</div>
          </div>
        </div>
        <div className={`px-4 py-2 rounded-full text-lg font-black italic ${bgBadge}`}>
          {isRequest ? '+' : '-'}{formatVFC(bounty.reward_vfc)} VFC
        </div>
      </div>

      <div className="space-y-2">
        <h3 className={`text-xl font-black text-slate-900 uppercase italic group-hover:${accentColor} transition-colors`}>{bounty.title}</h3>
        <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed">
          {bounty.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-300">
          <Clock size={12} /> {new Date(bounty.created_at).toLocaleDateString()}
        </div>
        
        <div className="flex gap-2">
          {bounty.creator_id === userId ? (
            <button className="px-4 py-2 rounded-xl bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center gap-2">
              Review (2) <ChevronRight size={12} />
            </button>
          ) : isAccepted ? (
            <button 
              onClick={onSubmit}
              className="px-4 py-2 rounded-xl bg-amber-50 text-amber-600 text-[9px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all flex items-center gap-2 group border border-amber-100"
            >
              {isRequest ? 'Submit Proof' : 'Verify Delivery'} <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          ) : (
            <button 
              onClick={onAccept}
              className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 group border shadow-sm ${
                isRequest 
                  ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-600 hover:text-white'
                  : 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-600 hover:text-white'
              }`}
            >
              {isRequest ? 'Accept Challenge' : 'Hire Mercenary'} <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

function ItemMarketplace({ userId }: { userId: string }) {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [pendingSales, setPendingSales] = useState<string[]>([])
  const [prices, setPrices] = useState<Record<string, number>>({})
  
  const refreshInventory = useCallback(() => {
    setInventory(getInventory(userId))
  }, [userId])

  const intel_files = [
    { id: 'i1', name: 'Whale Liquidity Map', rarity: 'Rare' as const, price: 15000, icon: '🗺️', color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'i2', name: 'Sentiment Alpha Report', rarity: 'Epic' as const, price: 45000, icon: '📊', color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'i3', name: 'Neural Signal Direct', rarity: 'Legendary' as const, price: 180000, icon: '🧠', color: 'text-amber-500', bg: 'bg-amber-50' },
  ]

  useEffect(() => {
    const initPrices = async () => {
      await fetchBTCVolatility()
      const newPrices: Record<string, number> = {}
      intel_files.forEach((item: any) => {
        newPrices[item.id] = getDynamicPrice(item.price, 'buy')
      })
      setPrices(newPrices)
    }

    refreshInventory()
    initPrices()
  }, [refreshInventory])

  const handleBuy = async (item: any) => {
    addItemToInventory(userId, {
      id: item.id,
      name: item.name,
      rarity: item.rarity,
      icon: item.icon,
      description: 'Hệ thống cung cấp',
      basePrice: prices[item.id] || item.price,
      color: item.color,
      bg: item.bg
    })
    alert(`Đã mua ${item.name} từ hệ thống với giá ${formatVFC(prices[item.id] || item.price)} VFC!`)
    refreshInventory()
  }

  const handleSell = (item: InventoryItem) => {
    if (pendingSales.includes(item.instanceId)) return

    const sellPrice = getDynamicPrice(item.basePrice, 'sell')
    setPendingSales(prev => [...prev, item.instanceId])
    
    const waitTime = Math.floor(Math.random() * 10000) + 5000

    setTimeout(() => {
      const all = JSON.parse(localStorage.getItem('vf_arcade_inventory') || '{}')
      if (all[userId]) {
        all[userId] = all[userId].filter((i: InventoryItem) => i.instanceId !== item.instanceId)
        localStorage.setItem('vf_arcade_inventory', JSON.stringify(all))
        setPendingSales(prev => prev.filter(id => id !== item.instanceId))
        alert(`Chúc mừng! Một nhà giao dịch đã mua ${item.name} của bạn. Bạn nhận được ${formatVFC(sellPrice)} VFC.`)
        refreshInventory()
      }
    }, waitTime)
  }

  return (
    <div className="space-y-12">
      <div className="space-y-2 mb-8">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-600/50 ml-1">Black Market</span>
        <h2 className="text-3xl font-black text-slate-900 uppercase italic flex items-center gap-3">
          <ShoppingBag size={28} className="text-purple-500" /> Item Marketplace
        </h2>
      </div>

      {inventory.length > 0 && (
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            {inventory.map(item => {
              const isPending = pendingSales.includes(item.instanceId)
              return (
                <div key={item.instanceId} className={`bg-slate-900 p-6 rounded-[3rem] text-white flex items-center justify-between group border-4 transition-all ${isPending ? 'border-amber-500/50 opacity-80' : 'border-white/5'} shadow-2xl`}>
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl ${item.bg} flex items-center justify-center text-3xl shadow-inner relative`}>
                      {item.icon}
                      {isPending && (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 rounded-2xl backdrop-blur-[1px]">
                          <RefreshCw size={24} className="text-amber-400 animate-spin" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className={`text-[8px] font-black uppercase tracking-widest mb-1 ${item.color}`}>{item.rarity} Item</div>
                      <h3 className="text-sm font-black uppercase italic">{item.name}</h3>
                      <div className="text-[9px] text-slate-400 font-medium">
                        {isPending ? 'Đang khớp lệnh...' : `Lượm được: ${new Date(item.acquiredAt).toLocaleDateString()}`}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleSell(item)}
                    disabled={isPending}
                    className={`px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                      isPending 
                        ? 'bg-amber-500 text-white cursor-wait' 
                        : 'bg-blue-600 text-white hover:bg-blue-500'
                    }`}
                  >
                    {isPending ? 'Pending...' : 'Đăng bán'}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="space-y-8 pt-8 border-t border-slate-100/50">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900 uppercase italic flex items-center gap-3">
            <Zap size={24} className="text-emerald-500" /> Intel Data Files
          </h2>
          <div className="px-4 py-1.5 rounded-full bg-emerald-500 text-white text-[10px] font-black tracking-widest uppercase flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live Data
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {intel_files.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex items-center justify-between group">
              <div className="flex items-center gap-6">
                <div className={`w-20 h-20 rounded-[2rem] ${item.bg} flex items-center justify-center text-4xl group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <div>
                  <div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${item.color}`}>{item.rarity} Data</div>
                  <h3 className="text-lg font-black text-slate-900 uppercase italic">{item.name}</h3>
                  <div className="flex items-center gap-1 text-slate-400 font-bold text-xs">
                    <span className="text-slate-900">{formatVFC(prices[item.id] || item.price)}</span> VFC
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleBuy(item)}
                className="px-6 py-3 rounded-2xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-colors"
              >
                Buy Intel
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CreateBountyModal({ 
  isOpen, 
  onClose, 
  userId, 
  jobType,
  onSuccess 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  userId: string; 
  jobType: JobType;
  onSuccess: () => void;
}) {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [reward, setReward] = useState('')
  const [asset, setAsset] = useState('XAUUSD')
  const [timeframe, setTimeframe] = useState('H1')
  const [deliverables, setDeliverables] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isRequest = jobType === 'request'
  const primaryColor = isRequest ? 'blue' : 'emerald'

  const handleSubmit = async () => {
    if (!title || !reward) return
    setIsSubmitting(true)
    setError(null)

    try {
      const rewardNum = parseInt(reward)
      const fullDesc = `${desc}\n\n[STRATEGIC DATA]\nTarget: ${asset}\nTimeframe: ${timeframe}\n${isRequest ? 'Required' : 'Providing'}: ${deliverables}`
      
      const { error: dbError } = await supabase
        .from('bazaar_bounties')
        .insert({
          creator_id: userId,
          title,
          description: fullDesc,
          reward_vfc: rewardNum,
          status: 'open',
          job_type: jobType
        })

      if (dbError) {
        setError(dbError.message)
      } else {
        onSuccess()
        onClose()
      }
    } catch (e: any) {
      setError(e.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className={`relative w-full max-w-xl bg-slate-900 border border-${primaryColor}-500/20 rounded-[3.5rem] shadow-[0_0_100px_rgba(37,99,235,0.2)] overflow-hidden`}
      >
        <div className="p-10 space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-2xl font-black uppercase italic text-white flex items-center gap-3">
                {isRequest ? (
                  <><Shield className={`text-${primaryColor}-500`} /> Issue Intel Contract</>
                ) : (
                  <><Briefcase className={`text-${primaryColor}-500`} /> List Your Service</>
                )}
              </h3>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
                {isRequest ? 'Commission Professional Market Intelligence' : 'Offer your expertise to the community'}
              </p>
            </div>
            <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className={`text-[10px] font-black uppercase tracking-widest text-${primaryColor}-400/70 ml-2`}>
                {isRequest ? 'Target Asset' : 'Specialized Asset'}
              </label>
              <input
                type="text" placeholder="e.g. XAUUSD"
                value={asset} onChange={e => setAsset(e.target.value)}
                className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 font-bold text-white focus:ring-2 focus:ring-${primaryColor}-500/20`}
              />
            </div>
            <div className="space-y-2">
              <label className={`text-[10px] font-black uppercase tracking-widest text-${primaryColor}-400/70 ml-2`}>Timeframe</label>
              <select
                value={timeframe} onChange={e => setTimeframe(e.target.value)}
                className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 font-bold text-white focus:ring-2 focus:ring-${primaryColor}-500/20 appearance-none`}
              >
                {['M5', 'M15', 'H1', 'H4', 'D1', 'Any'].map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className={`text-[10px] font-black uppercase tracking-widest text-${primaryColor}-400/70 ml-2`}>
              {isRequest ? 'Contract Objective' : 'Service Title'}
            </label>
            <input
              type="text" placeholder={isRequest ? "e.g. Bullish Liquidity Trap Analysis" : "e.g. Pro Elliot Wave Mapping"}
              value={title} onChange={e => setTitle(e.target.value)}
              className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 font-bold text-white focus:ring-2 focus:ring-${primaryColor}-500/20`}
            />
          </div>

          <div className="space-y-2">
            <label className={`text-[10px] font-black uppercase tracking-widest text-${primaryColor}-400/70 ml-2`}>
              {isRequest ? 'Strategic Details' : 'What you will do'}
            </label>
            <textarea
              placeholder={isRequest ? "Detail the specific market structure..." : "Describe exactly what analysis you will provide..."}
              value={desc} onChange={e => setDesc(e.target.value)}
              className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 font-bold text-white focus:ring-2 focus:ring-${primaryColor}-500/20 h-28 resize-none`}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className={`text-[10px] font-black uppercase tracking-widest text-${primaryColor}-400/70 ml-2`}>
                {isRequest ? 'Required Deliverables' : 'You Will Deliver'}
              </label>
              <input
                type="text" placeholder="e.g. TV Chart + Voice Logic"
                value={deliverables} onChange={e => setDeliverables(e.target.value)}
                className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 font-bold text-white focus:ring-2 focus:ring-${primaryColor}-500/20`}
              />
            </div>
            <div className="space-y-2">
              <label className={`text-[10px] font-black uppercase tracking-widest text-${primaryColor}-400 ml-2`}>
                {isRequest ? 'Contract Payout (VFC)' : 'Your Price (VFC)'}
              </label>
              <div className="relative">
                <input
                  type="number" placeholder="5000"
                  value={reward} onChange={e => setReward(e.target.value)}
                  className={`w-full bg-${primaryColor}-500/10 border border-${primaryColor}-500/20 rounded-2xl p-4 pl-12 font-bold text-${primaryColor}-400 focus:ring-2 focus:ring-${primaryColor}-500/20`}
                />
                <Coins className={`absolute left-4 top-1/2 -translate-y-1/2 text-${primaryColor}-500`} size={18} />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold flex items-center gap-2">
              <AlertTriangle size={14} /> {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !title || !reward}
            className={`w-full py-6 rounded-3xl bg-${primaryColor}-600 text-white font-black uppercase tracking-[0.2em] hover:bg-${primaryColor}-500 shadow-[0_20px_40px_rgba(16,185,129,0.3)] transition-all disabled:opacity-50 flex items-center justify-center gap-3`}
          >
            {isSubmitting ? 'Processing...' : (
              <>
                {isRequest ? <Zap size={18} /> : <UserCheck size={18} />} 
                {isRequest ? 'Issue Intelligence Contract' : 'List Service & Find Clients'}
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function SubmitProofModal({ isOpen, onClose, bounty }: { isOpen: boolean; onClose: () => void; bounty: Bounty }) {
  const [proof, setProof] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const isRequest = bounty.job_type === 'request'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    setSubmitting(false)
    onClose()
    alert(isRequest ? 'Proof submitted successfully! The creator will review it soon.' : 'Verification sent! Wait for the client to confirm.')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[3rem] p-10 shadow-2xl space-y-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-900 uppercase italic">
                  {isRequest ? 'Submit Proof' : 'Verify Delivery'}
                </h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                  {isRequest ? 'Nộp bằng chứng hoàn thành' : 'Gửi kết quả dịch vụ'}
                </p>
              </div>
              <button onClick={onClose} className="p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            <div className="p-6 rounded-3xl bg-blue-50 border border-blue-100">
              <h4 className="font-black text-blue-900 uppercase italic text-sm">{bounty.title}</h4>
              <p className="text-blue-700/70 text-xs font-medium mt-1">Thưởng: {formatVFC(bounty.reward_vfc)} VFC</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Link bằng chứng hoặc mô tả</label>
                <textarea
                  required
                  value={proof}
                  onChange={(e) => setProof(e.target.value)}
                  placeholder="Dán link bài viết Nhật ký hoặc mô tả kết quả tại đây..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] p-6 text-sm font-medium focus:ring-4 focus:ring-blue-600/10 min-h-[150px] resize-none"
                />
              </div>

              <button
                disabled={submitting}
                className="w-full py-5 rounded-[2rem] bg-slate-900 text-white font-black uppercase tracking-widest hover:bg-blue-600 disabled:opacity-50 transition-all shadow-xl shadow-slate-900/20"
              >
                {submitting ? 'Sending...' : 'Confirm Submission'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
