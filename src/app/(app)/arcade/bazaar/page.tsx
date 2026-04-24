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
  Flame,
  CheckCircle2,
  AlertTriangle,
  Gift,
  X,
  RefreshCw,
} from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'
import { useMockUser } from '@/components/dev-mode'
import { getWallet, formatVFC, type ArcadeWallet } from '@/lib/arcade/arcade-wallet'
import { getInventory, addItemToInventory, type InventoryItem, fetchBTCVolatility, getDynamicPrice } from '@/lib/arcade/inventory'

interface Bounty {
  id: string
  creator_id: string
  title: string
  description: string
  reward_vfc: number
  status: 'open' | 'claimed' | 'closed'
  created_at: string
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

  const handleAccept = (id: string) => {
    setAcceptedBounties(prev => [...prev, id])
  }

  const handleSubmitProof = (bounty: Bounty) => {
    setSelectedBounty(bounty)
    setIsSubmitModalOpen(true)
  }

  const DEFAULT_BOUNTIES: Bounty[] = [
    {
      id: 'd1',
      creator_id: 'admin',
      title: 'Phân tích kỹ thuật XAU/USD (Vàng)',
      description: 'Dành cho các bậc thầy Price Action. Hãy thực hiện một bài phân tích biểu đồ Vàng khung H4 và dự đoán xu hướng tiếp theo. Yêu cầu đính kèm link TradingView hoặc ảnh chụp phân tích.',
      reward_vfc: 5000,
      status: 'open',
      created_at: new Date().toISOString(),
      creator_name: 'VFPilot Analyst'
    },
    {
      id: 'd2',
      creator_id: 'admin',
      title: 'Chiến thuật Scalping BTC/USDT',
      description: 'Chia sẻ một thiết lập (setup) giao dịch ngắn hạn cho BTC. Giải thích lý do vào lệnh dựa trên Volume, RSI hoặc MACD. Người có phân tích logic nhất sẽ nhận thưởng.',
      reward_vfc: 3000,
      status: 'open',
      created_at: new Date().toISOString(),
      creator_name: 'VFPilot Analyst'
    },
    {
      id: 'd3',
      creator_id: 'admin',
      title: 'Truy tìm Hidden Gem (Altcoins)',
      description: 'Phân tích một đồng coin Layer 2 tiềm năng trong tuần này. Tại sao bạn nghĩ nó sẽ tăng trưởng? Trình bày lập luận cơ bản hoặc kỹ thuật của bạn.',
      reward_vfc: 2500,
      status: 'open',
      created_at: new Date().toISOString(),
      creator_name: 'VFPilot Analyst'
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
      
      let combinedBounties = [...DEFAULT_BOUNTIES]

      if (data && data.length > 0) {
        const dbBounties = data.map((b: any) => ({
          ...b,
          creator_name: b.creator?.display_name || 'Anonymous'
        }))
        combinedBounties = [...dbBounties, ...DEFAULT_BOUNTIES]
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

  const boosters = [
    { id: 'bounty-pin', name: 'Bounty Spotlight', price: 500, icon: Target, color: 'text-red-500', bg: 'bg-red-50', desc: 'Ghim thử thách của bạn lên đầu bảng trong 24h.' },
    { id: 'neon-hud', name: 'Arcade Pro HUD', price: 1000, icon: Zap, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Mở khóa giao diện Neon Pro chuyên nghiệp cho Arcade.' },
    { id: 'xp-pack', name: 'Instant XP Pack', price: 2000, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50', desc: 'Đổi 2000 VFC lấy 50 XP để duy trì cấp độ.' },
  ]

  return (
    <div className="min-h-screen bg-[#fafafa] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20 relative z-10 space-y-16">

        {/* Header HUD */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <Link href="/arcade" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft size={14} /> Back to Arcade
            </Link>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter italic uppercase">
              VF <span className="text-blue-600">Bazaar</span>
            </h1>
            <p className="text-slate-500 font-medium text-lg max-w-xl">
              The social economy of VFPilot. Trade items, create bounties, and fuel the arena.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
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
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-3 px-8 py-6 rounded-[2.5rem] bg-blue-600 text-white font-black uppercase tracking-widest hover:scale-[1.05] transition-all shadow-xl shadow-blue-200 active:scale-95"
            >
              <Plus size={24} /> New Bounty
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left: Bounty Board Section */}
          <div className="lg:col-span-8 space-y-12 bg-white/40 p-8 lg:p-12 rounded-[4rem] border border-white shadow-sm">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600/50 ml-1">Community Challenges</span>
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-slate-900 uppercase italic flex items-center gap-3">
                  <Target size={28} className="text-red-500" /> Bounty Board
                </h2>
                <div className="relative w-64">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search challenges..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-slate-100 rounded-full py-2 pl-10 pr-4 text-xs font-bold focus:ring-2 focus:ring-blue-600/10"
                  />
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => <div key={i} className="h-48 bg-white rounded-[2.5rem] animate-pulse" />)}
              </div>
            ) : bounties.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {bounties.map(bounty => (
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
                <h3 className="text-xl font-black text-slate-400 uppercase italic">No active bounties</h3>
                <p className="text-slate-400 font-medium">Be the first to create a challenge for the community!</p>
              </div>
            )}

            <div className="pt-16 border-t border-slate-100/50">
              <ItemMarketplace userId={userId} />
            </div>
          </div>

          {/* Right: Booster Shop Section */}
          <div className="lg:col-span-4 space-y-12">
            <div className="bg-blue-600/5 p-8 lg:p-10 rounded-[4rem] border border-blue-100/50 space-y-10">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600/50 ml-1">Premium Upgrades</span>
                <h2 className="text-3xl font-black text-slate-900 uppercase italic flex items-center gap-3">
                  <ShoppingBag size={28} className="text-blue-600" /> Shop
                </h2>
              </div>

            <div className="space-y-4">
              {boosters.map(item => (
                <div key={item.id} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all space-y-4 relative">
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[8px] font-black uppercase tracking-widest animate-pulse">Sẵn sàng</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center`}>
                      <item.icon size={24} />
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Price</div>
                      <div className="text-xl font-black text-slate-900">{formatVFC(item.price)} VFC</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 uppercase italic">{item.name}</h4>
                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed mt-1">{item.desc}</p>
                  </div>
                  <button className="w-full py-3 rounded-2xl bg-blue-600 text-white font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] active:scale-95 shadow-lg shadow-blue-200 transition-all">
                    Purchase Now
                  </button>
                </div>
              ))}
            </div>
          </div>

            {/* Social Tip Promo */}
            <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-[3rem] p-8 text-white space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-20">
                <Gift size={80} />
              </div>
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl font-black uppercase italic italic">Social Tipping</h3>
                <p className="text-purple-100 text-sm font-medium leading-relaxed">
                  Supporting other traders fuels the economy. Send a gift today.
                </p>
                <Link
                  href="/arcade/board"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.05] transition-all"
                >
                  View Rankings <ChevronRight size={14} />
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
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity">
        <Target size={120} />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-400">
            {bounty.creator_name?.charAt(0)}
          </div>
          <div>
            <div className="text-[9px] font-black uppercase tracking-widest text-slate-400">Posted by</div>
            <div className="text-xs font-black text-slate-900">{bounty.creator_name}</div>
          </div>
        </div>
        <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full text-lg font-black italic">
          +{formatVFC(bounty.reward_vfc)} VFC
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-black text-slate-900 uppercase italic group-hover:text-blue-600 transition-colors">{bounty.title}</h3>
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
              className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all flex items-center gap-2 group border border-emerald-100"
            >
              Submit Proof <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          ) : (
            <button 
              onClick={onAccept}
              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 group border border-blue-100 shadow-sm"
            >
              Accept Challenge <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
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

  const marketItems = [
    { id: 'i1', name: 'Rare Candle Fragment', rarity: 'Rare' as const, price: 4500, icon: '🔥', color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'i2', name: 'Psychology Crystal', rarity: 'Epic' as const, price: 12000, icon: '💎', color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'i3', name: 'Neural Link Chip', rarity: 'Legendary' as const, price: 50000, icon: '💾', color: 'text-amber-500', bg: 'bg-amber-50' },
  ]

  useEffect(() => {
    const initPrices = async () => {
      await fetchBTCVolatility()
      const newPrices: Record<string, number> = {}
      marketItems.forEach(item => {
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
      {inventory.length > 0 && (
        <div className="space-y-8">
          <h2 className="text-3xl font-black text-slate-900 uppercase italic flex items-center gap-3">
            <Shield size={28} className="text-blue-600" /> Your Inventory
          </h2>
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

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black text-slate-900 uppercase italic flex items-center gap-3">
            <ShoppingBag size={28} className="text-emerald-500" /> Item Marketplace
          </h2>
          <div className="px-4 py-1.5 rounded-full bg-emerald-500 text-white text-[10px] font-black tracking-widest uppercase flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live Trades
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {marketItems.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex items-center justify-between group">
              <div className="flex items-center gap-6">
                <div className={`w-20 h-20 rounded-[2rem] ${item.bg} flex items-center justify-center text-4xl group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <div>
                  <div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${item.color}`}>{item.rarity} Item</div>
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
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CreateBountyModal({ isOpen, onClose, userId, onSuccess }: { isOpen: boolean, onClose: () => void, userId: string, onSuccess: () => void }) {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [reward, setReward] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!title || !reward) return
    setIsSubmitting(true)
    setError(null)

    try {
      const rewardNum = parseInt(reward)
      const { error: dbError } = await supabase
        .from('bazaar_bounties')
        .insert({
          creator_id: userId,
          title,
          description: desc,
          reward_vfc: rewardNum,
          status: 'open'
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
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl overflow-hidden p-10 space-y-8"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-black uppercase italic text-slate-900">Post New Bounty</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-300"><X size={24} /></button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Challenge Title</label>
            <input
              type="text" placeholder="e.g. BTC Moonshot Prediction"
              value={title} onChange={e => setTitle(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-2xl p-4 font-bold text-slate-900 focus:ring-2 focus:ring-blue-600/10"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Description / Rules</label>
            <textarea
              placeholder="Detail your challenge rules here..."
              value={desc} onChange={e => setDesc(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-2xl p-4 font-bold text-slate-900 focus:ring-2 focus:ring-blue-600/10 h-32 resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">VFC Reward (Escrow)</label>
            <div className="relative">
              <input
                type="number" placeholder="500"
                value={reward} onChange={e => setReward(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 font-bold text-slate-900 focus:ring-2 focus:ring-blue-600/10"
              />
              <Coins className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-500" size={18} />
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold flex items-center gap-2">
              <AlertTriangle size={14} /> {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !title || !reward}
            className="w-full py-5 rounded-[2rem] bg-slate-900 text-white font-black uppercase tracking-widest hover:scale-[1.02] shadow-xl transition-all disabled:opacity-50"
          >
            Post Challenge
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function SubmitProofModal({ isOpen, onClose, bounty }: { isOpen: boolean; onClose: () => void; bounty: Bounty }) {
  const [proof, setProof] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    setSubmitting(false)
    onClose()
    alert('Proof submitted successfully! The creator will review it soon.')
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
                <h2 className="text-2xl font-black text-slate-900 uppercase italic">Submit Proof</h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Nộp bằng chứng hoàn thành</p>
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
