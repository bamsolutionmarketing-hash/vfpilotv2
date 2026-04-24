'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  Users, 
  Clock, 
  TrendingUp, 
  Zap, 
  ChevronRight,
  Sparkles,
  ExternalLink,
  Crown
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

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
  sponsor_name: string | null
  sponsor_logo_url: string | null
  sponsor_url: string | null
  organizer: string
  prizes: Array<{ rank: number; reward: string }>
  participant_count?: number
}

function getTimeRemaining(settleAt: string) {
  const diff = new Date(settleAt).getTime() - Date.now()
  if (diff <= 0) return 'Ended'
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  if (days > 0) return `${days}d ${hours}h`
  if (hours > 0) return `${hours}h ${mins}m`
  return `${mins}m`
}

function getStatusColor(status: string) {
  switch (status) {
    case 'open': return 'bg-emerald-100 text-emerald-700'
    case 'live': return 'bg-blue-100 text-blue-700'
    case 'settled': return 'bg-slate-100 text-slate-500'
    case 'cancelled': return 'bg-red-100 text-red-500'
    default: return 'bg-slate-100 text-slate-400'
  }
}

function getAssetEmoji(asset: string) {
  if (asset.includes('BTC')) return '₿'
  if (asset.includes('XAU') || asset.includes('PAXG')) return '🥇'
  if (asset.includes('ETH')) return 'Ξ'
  return '📊'
}

export default function CompetitionHub() {
  const [competitions, setCompetitions] = useState<Competition[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'open' | 'live' | 'settled'>('all')

  useEffect(() => {
    loadCompetitions()
  }, [])

  const loadCompetitions = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('trading_competitions')
      .select('*')
      .in('status', ['open', 'live', 'settled'])
      .order('start_at', { ascending: false })

    if (error) {
      console.error('Error loading competitions:', error)
    }

    if (data) {
      // Get participant counts
      const compsWithCounts = await Promise.all(
        (data as Competition[]).map(async (comp) => {
          const { count, error: countError } = await supabase
            .from('competition_entries')
            .select('*', { count: 'exact', head: true })
            .eq('competition_id', comp.id)
          
          if (countError) console.error(`Error counting participants for ${comp.id}:`, countError)
          return { ...comp, participant_count: count || 0 }
        })
      )
      setCompetitions(compsWithCounts)
    }
    setLoading(false)
  }

  const filtered = filter === 'all' 
    ? competitions 
    : competitions.filter(c => c.status === filter)

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-12 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-400">
              <Zap size={14} /> Trading Arena
            </div>
            <h1 className="text-5xl font-black tracking-tight uppercase italic leading-[1.1]">
              VF Arena
            </h1>
            <p className="text-slate-400 font-medium leading-relaxed">
              Tham gia các cuộc thi dự đoán giá, cạnh tranh với cộng đồng trader, và giành phần thưởng hấp dẫn từ các nhà tài trợ.
            </p>
          </div>
          <div className="hidden lg:flex flex-col items-center gap-3 opacity-20">
            <Trophy size={120} />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(['all', 'open', 'live', 'settled'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
              filter === f 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'bg-white text-slate-400 border border-slate-100 hover:border-slate-200'
            }`}
          >
            {f === 'all' ? 'All' : f === 'open' ? '🟢 Open' : f === 'live' ? '🔵 Live' : '⚪ Settled'}
          </button>
        ))}
      </div>

      {/* Competition Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 animate-pulse h-64" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-slate-50 mx-auto flex items-center justify-center text-slate-300">
            <Trophy size={40} />
          </div>
          <h3 className="text-xl font-black text-slate-400 uppercase">No Competitions Yet</h3>
          <p className="text-sm text-slate-400">Các cuộc thi mới sẽ được tổ chức sớm. Hãy quay lại sau!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((comp, idx) => (
            <motion.div
              key={comp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
            >
              <Link href={`/arcade/challenge/${comp.id}`}>
                <div className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden">
                  {/* Sponsor Banner */}
                  {comp.sponsor_name && (
                    <div className="absolute top-0 right-0 px-4 py-2 bg-gradient-to-l from-amber-50 to-transparent rounded-bl-2xl">
                      <div className="flex items-center gap-2 text-[9px] font-black text-amber-600 uppercase tracking-widest">
                        <Crown size={10} /> Sponsored by {comp.sponsor_name}
                      </div>
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-start justify-between pt-2">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{getAssetEmoji(comp.asset)}</span>
                          <div>
                            <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{comp.name}</h3>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{comp.asset}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${getStatusColor(comp.status)}`}>
                        {comp.status}
                      </span>
                    </div>

                    {/* Description */}
                    {comp.description && (
                      <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed">{comp.description}</p>
                    )}

                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-slate-50 p-4 rounded-2xl text-center">
                        <div className="text-lg font-black text-slate-900">{comp.entry_capital}U</div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Capital</div>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-2xl text-center">
                        <div className="text-lg font-black text-slate-900">{comp.max_leverage}x</div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Max Lev</div>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-2xl text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Users size={14} className="text-slate-400" />
                          <span className="text-lg font-black text-slate-900">
                            {comp.participant_count || 0}
                            {comp.max_participants && <span className="text-slate-400 font-medium text-xs">/{comp.max_participants}</span>}
                          </span>
                        </div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Players</div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                        <Clock size={14} />
                        {comp.status === 'settled' ? 'Finished' : getTimeRemaining(comp.settle_at)}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                        {comp.status === 'settled' ? 'View Results' : 'Enter Competition'}
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Prizes Preview */}
                    {comp.prizes && comp.prizes.length > 0 && (
                      <div className="flex items-center gap-2 text-[10px] font-black text-amber-600">
                        <Sparkles size={12} />
                        🏆 {comp.prizes[0]?.reward}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
