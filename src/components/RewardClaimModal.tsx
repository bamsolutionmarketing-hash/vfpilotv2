'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Gift, 
  Zap, 
  Star, 
  X, 
  CheckCircle2, 
  Award,
  Sparkles,
  ArrowRight
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { addVFC } from '@/lib/arcade/arcade-wallet'

interface RewardClaimModalProps {
  userId: string
}

export default function RewardClaimModal({ userId }: RewardClaimModalProps) {
  const [pendingRewards, setPendingRewards] = useState<any[]>([])
  const [currentReward, setCurrentReward] = useState<any>(null)
  const [claiming, setClaiming] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    fetchPendingRewards()
  }, [userId])

  const fetchPendingRewards = async () => {
    if (!userId) return
    
    const { data, error } = await supabase
      .from('user_rewards')
      .select(`
        *,
        reward:rewards(*)
      `)
      .eq('user_id', userId)
      .is('claimed_at', null)
    
    if (data && data.length > 0) {
      setPendingRewards(data)
      setCurrentReward(data[0])
    }
  }

  const handleClaim = async () => {
    if (!currentReward) return
    setClaiming(true)
    
    try {
      const rewardData = currentReward.reward
      const vfcAmount = rewardData.value?.vfc || 0
      const xpAmount = rewardData.value?.xp || 0

      // 1. Update balances
      if (vfcAmount > 0) {
        await addVFC(userId, vfcAmount)
      }
      
      if (xpAmount > 0) {
        // Update gamification_state
        const { data: state } = await supabase
          .from('gamification_state')
          .select('xp')
          .eq('user_id', userId)
          .single()
        
        await supabase
          .from('gamification_state')
          .update({ xp: (state?.xp || 0) + xpAmount })
          .eq('user_id', userId)
      }

      // 2. Mark as claimed
      await supabase
        .from('user_rewards')
        .update({ claimed_at: new Date().toISOString() })
        .eq('id', currentReward.id)

      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setPendingRewards(prev => prev.filter(r => r.id !== currentReward.id))
        setCurrentReward(null)
        setClaiming(false)
      }, 3000)

    } catch (err) {
      console.error('Error claiming reward:', err)
      setClaiming(false)
    }
  }

  if (pendingRewards.length === 0 && !currentReward) return null

  return (
    <AnimatePresence>
      {currentReward && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-[0_0_100px_rgba(37,99,235,0.3)] overflow-hidden"
          >
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600 via-transparent to-transparent animate-pulse" />
            </div>

            {!showSuccess ? (
              <div className="relative z-10 p-12 text-center space-y-8">
                <div className="relative mx-auto w-24 h-24">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-[-10px] border-2 border-dashed border-blue-200 rounded-full"
                  />
                  <div className="w-24 h-24 rounded-3xl bg-blue-600 text-white flex items-center justify-center shadow-2xl shadow-blue-500/40 relative z-10">
                    <Gift size={48} className="animate-bounce" />
                  </div>
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-blue-400 rounded-3xl blur-2xl -z-10"
                  />
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none uppercase italic">Reward Received!</h2>
                  <p className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em]">Syndicate Transmission</p>
                </div>

                <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-4">
                  <h3 className="text-xl font-black text-slate-900 leading-tight">{currentReward.reward?.name}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    {currentReward.reward?.description || 'You have earned a new asset from the VFPilot ecosystem.'}
                  </p>
                  
                  <div className="flex items-center justify-center gap-6 pt-4">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center border border-amber-100">
                        <Zap size={24} />
                      </div>
                      <span className="text-lg font-black text-slate-900">+{currentReward.reward?.value?.vfc || 0}</span>
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">VFC Currency</span>
                    </div>
                    <div className="w-px h-12 bg-slate-200" />
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100">
                        <Star size={24} />
                      </div>
                      <span className="text-lg font-black text-slate-900">+{currentReward.reward?.value?.xp || 0}</span>
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">XP Points</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleClaim}
                  disabled={claiming}
                  className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-sm shadow-2xl shadow-slate-900/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  {claiming ? (
                    <RefreshCw size={20} className="animate-spin" />
                  ) : (
                    <>Initialize Claim <ArrowRight size={20} /></>
                  )}
                </button>
              </div>
            ) : (
              <div className="relative z-10 p-20 text-center space-y-8 animate-in zoom-in-95 duration-500">
                <div className="w-24 h-24 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 size={48} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic">Success!</h2>
                  <p className="text-emerald-600 font-black text-[10px] uppercase tracking-[0.4em]">Assets Transferred to Wallet</p>
                </div>
                <div className="flex justify-center gap-4">
                  <Sparkles className="text-amber-400 animate-pulse" />
                  <Sparkles className="text-blue-400 animate-bounce" />
                  <Sparkles className="text-emerald-400 animate-pulse" />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

function RefreshCw(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  )
}
