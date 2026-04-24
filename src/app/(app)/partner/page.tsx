'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useMockUser } from '@/components/dev-mode'
import { 
  TrendingUp, 
  Lock, 
  ShieldCheck, 
  Award, 
  ChevronRight, 
  Copy, 
  CheckCircle2,
  Zap,
  Globe,
  ExternalLink
} from 'lucide-react'
import Link from 'next/link'

interface Broker {
  id: string
  name: string
  logo_url: string
  commission_type: string
  referral_url: string
}

interface Tier {
  id: string
  tier_name: string
  min_xp: number
  required_badge: string | null
  commission_rate: number
  program_tier: string
  broker_id: string
  referral_url: string | null
}

interface BrokerWithTiers extends Broker {
  tiers: Tier[]
  highestUnlockedTier: Tier | null
}

export default function PartnerHubPage() {
  const user = useMockUser()
  const [loading, setLoading] = useState(true)
  
  const [globalMinXp, setGlobalMinXp] = useState(0)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [brokersWithTiers, setBrokersWithTiers] = useState<BrokerWithTiers[]>([])
  
  const [copiedLink, setCopiedLink] = useState<string | null>(null)

  useEffect(() => {
    loadPartnerData()
  }, [user.xp]) // Re-run if mock user XP changes

  const loadPartnerData = async () => {
    setLoading(true)
    
    // Fetch all active brokers
    const { data: brokersData } = await supabase
      .from('broker_partners')
      .select('*')
      .eq('is_active', true)
      .order('priority', { ascending: false })
      
    // Fetch all tiers
    const { data: tiersData } = await supabase
      .from('broker_policies_view')
      .select('*')
      .order('min_xp', { ascending: true })

    let lowestXp = 5000 // Fallback minimum XP

    if (tiersData && tiersData.length > 0) {
      const sortedTiers = tiersData as Tier[]
      lowestXp = sortedTiers[0].min_xp || 0
    }
    
    setGlobalMinXp(lowestXp)
    
    // Determine absolute unlock status (can they access the hub at all?)
    const unlocked = user.xp >= lowestXp
    setIsUnlocked(unlocked)

    // Group Tiers by Broker
    if (brokersData) {
      const processedBrokers: BrokerWithTiers[] = brokersData.map((broker: Broker) => {
        const brokerTiers = (tiersData as Tier[] || []).filter(t => t.broker_id === broker.id)
        
        // Find highest unlocked tier for THIS specific broker
        const eligibleTiers = brokerTiers.filter(t => user.xp >= (t.min_xp || 0))
        const highestUnlockedTier = eligibleTiers.length > 0 ? eligibleTiers[eligibleTiers.length - 1] : null

        return {
          ...broker,
          tiers: brokerTiers,
          highestUnlockedTier
        }
      })
      
      setBrokersWithTiers(processedBrokers)
    }
    
    setLoading(false)
  }

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url)
    setCopiedLink(url)
    setTimeout(() => setCopiedLink(null), 2000)
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6 md:p-10 min-h-[80vh] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl" />
          <div className="h-4 w-32 bg-slate-200 rounded-full" />
        </div>
      </div>
    )
  }

  // Calculate Progress for Locked State
  const progressPercent = Math.min(100, Math.max(0, (user.xp / globalMinXp) * 100))

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
              <TrendingUp size={24} />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Partner <span className="text-blue-600">Hub</span></h1>
          </div>
          <p className="text-slate-500 font-medium tracking-wide">Monetize your trading influence through institutional broker partnerships.</p>
        </div>
      </div>

      {/* GATEKEEPER UI: LOCKED */}
      {!isUnlocked && (
        <div className="bg-white rounded-[2rem] border border-slate-200 p-10 md:p-16 text-center relative overflow-hidden shadow-sm">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-slate-50 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-50 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto space-y-8">
            <div className="w-24 h-24 bg-slate-100 text-slate-400 rounded-3xl flex items-center justify-center border border-slate-200 shadow-inner">
              <Lock size={40} />
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl font-black text-slate-900">Partner Program Locked</h2>
              <p className="text-slate-500 leading-relaxed">
                Affiliate partnerships are reserved for proven traders. You must demonstrate consistency and reach a minimum of <strong className="text-blue-600">{globalMinXp.toLocaleString()} XP</strong> to unlock institutional broker links and earn commissions.
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-6">
              <div className="flex items-center justify-between text-sm font-bold">
                <div className="text-slate-600 flex items-center gap-2">
                  <Zap size={16} className="text-amber-500" />
                  Current: {user.xp.toLocaleString()} XP
                </div>
                <div className="text-slate-400">
                  Target: {globalMinXp.toLocaleString()} XP
                </div>
              </div>
              
              <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-1000 relative"
                  style={{ width: `${progressPercent}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>

              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">
                {Math.ceil(globalMinXp - user.xp).toLocaleString()} XP Remaining to Unlock
              </div>
            </div>

            <Link href="/arcade" className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg hover:-translate-y-1">
              Earn XP in Arcade <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      )}

      {/* UNLOCKED UI: BROKER LIST WITH INLINE TIERS */}
      {isUnlocked && (
        <div className="space-y-10">
          <div className="flex items-center gap-4 border-b border-slate-200 pb-4">
            <ShieldCheck size={24} className="text-blue-600" />
            <h2 className="text-2xl font-black text-slate-900">Approved Broker Programs</h2>
          </div>

          <div className="grid grid-cols-1 gap-10">
            {brokersWithTiers.length === 0 ? (
              <div className="p-12 text-center text-slate-400 bg-white border border-slate-200 border-dashed rounded-[2rem] font-medium">
                No active broker partners available at the moment.
              </div>
            ) : (
              brokersWithTiers.map(broker => {
                // The active link falls back to the broker's default link if the highest tier doesn't have a specific one
                const activeLink = broker.highestUnlockedTier?.referral_url || broker.referral_url
                
                return (
                  <div key={broker.id} className="bg-white border border-slate-200 rounded-[2.5rem] p-8 hover:shadow-xl hover:border-blue-200 transition-all group flex flex-col md:flex-row gap-8 overflow-hidden relative">
                    
                    {/* Left Column: Broker Identity */}
                    <div className="w-full md:w-1/3 space-y-6 shrink-0 border-b md:border-b-0 md:border-r border-slate-100 pb-8 md:pb-0 md:pr-8">
                      <div className="flex items-start justify-between">
                        <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden p-3 shadow-inner">
                          {broker.logo_url ? (
                            <img src={broker.logo_url} alt={broker.name} className="w-full h-full object-contain" />
                          ) : (
                            <Globe size={32} className="text-slate-300" />
                          )}
                        </div>
                        <div className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-black uppercase tracking-widest">
                          {broker.commission_type?.replace('_', ' ')}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-2xl font-black text-slate-900">{broker.name}</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1 leading-relaxed">Official Institutional Partner. Advance through the tiers to unlock higher commissions.</p>
                      </div>

                      {/* Display Highest Unlocked Tier Summary */}
                      {broker.highestUnlockedTier && (
                        <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl">
                          <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Your Active Policy</div>
                          <div className="text-lg font-black text-blue-700 flex items-center gap-2">
                            <Award size={18} />
                            {broker.highestUnlockedTier.tier_name} 
                            <span className="text-sm text-blue-500">(${broker.highestUnlockedTier.commission_rate}/Lot)</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Column: Tiers and Link */}
                    <div className="w-full md:w-2/3 flex flex-col justify-between space-y-8">
                      
                      {/* Tier Progression List */}
                      <div className="space-y-3">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Policy Progression Path</div>
                        {broker.tiers.length === 0 ? (
                          <div className="text-sm text-slate-400 italic">No specific tiers defined for this broker.</div>
                        ) : (
                          <div className="grid gap-3">
                            {broker.tiers.map(tier => {
                              const isUnlocked = user.xp >= tier.min_xp
                              const isCurrent = broker.highestUnlockedTier?.id === tier.id

                              return (
                                <div key={tier.id} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${isCurrent ? 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/20' : isUnlocked ? 'bg-white border-emerald-200' : 'bg-slate-50 border-slate-100 opacity-70'}`}>
                                  <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCurrent ? 'bg-white/20' : isUnlocked ? 'bg-emerald-50' : 'bg-slate-100'}`}>
                                      {isUnlocked ? (
                                        <Award size={18} className={isCurrent ? 'text-white' : 'text-emerald-500'} />
                                      ) : (
                                        <Lock size={16} className="text-slate-400" />
                                      )}
                                    </div>
                                    <div>
                                      <div className={`font-bold ${isCurrent ? 'text-white' : isUnlocked ? 'text-slate-900' : 'text-slate-500'}`}>
                                        {tier.tier_name}
                                      </div>
                                      <div className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 ${isCurrent ? 'text-blue-200' : 'text-slate-400'}`}>
                                        <Zap size={10} /> {tier.min_xp.toLocaleString()} XP
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className={`text-xl font-black ${isCurrent ? 'text-white' : isUnlocked ? 'text-emerald-600' : 'text-slate-400'}`}>
                                    ${tier.commission_rate}/Lot
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </div>

                      {/* Active Affiliate Link */}
                      <div className="pt-6 border-t border-slate-100">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Your Affiliate Link</div>
                        <div className="flex items-center gap-2">
                          <input 
                            type="text" 
                            readOnly 
                            value={activeLink || 'No link configured'}
                            className={`flex-1 border rounded-xl px-4 py-3 text-sm font-medium outline-none ${activeLink ? 'bg-blue-50/30 border-blue-100 text-blue-700' : 'bg-slate-50 border-slate-200 text-slate-400'}`}
                          />
                          <button 
                            onClick={() => activeLink && handleCopy(activeLink)}
                            disabled={!activeLink}
                            className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:bg-slate-200 disabled:text-slate-400 shadow-lg"
                            title="Copy to clipboard"
                          >
                            {copiedLink === activeLink ? <CheckCircle2 size={20} className="text-emerald-400" /> : <Copy size={20} />}
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}

    </div>
  )
}
