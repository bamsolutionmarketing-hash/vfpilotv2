'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Target, 
  X, 
  Coins, 
  AlertTriangle, 
  CheckCircle2, 
  Zap,
  Shield,
  Briefcase
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { getWallet, formatVFC, type ArcadeWallet } from '@/lib/arcade/arcade-wallet'

interface UserResult {
  id: string
  display_name: string
  avatar_url: string | null
}

interface DirectHireModalProps {
  userId: string
  isOpen: boolean
  onClose: () => void
  targetUser: UserResult | null
}

export default function DirectHireModal({ userId, isOpen, onClose, targetUser }: DirectHireModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState<string>('')
  
  const [myWallet, setMyWallet] = useState<ArcadeWallet | null>(null)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
      getWallet(userId).then(setMyWallet)
      setStep('form')
      setTitle('')
      setDesc('')
      setAmount('')
      setError(null)
    }
  }, [isOpen, userId])

  const handleHire = async () => {
    if (!targetUser || !amount || !title) return
    
    const sendAmount = parseInt(amount)
    if (sendAmount <= 0) return
    if (sendAmount > (myWallet?.balance ?? 0)) {
      setError('Số dư không đủ. Cần nạp thêm VFC.')
      return
    }

    setIsSending(true)
    setError(null)

    try {
      const fullDesc = `[DIRECT CONTRACT: @${targetUser.display_name}]\n\n${desc}`

      // Create a targeted bounty
      const { error: dbError } = await supabase
        .from('bazaar_bounties')
        .insert({
          creator_id: userId,
          title: `[HIRE] ${title}`,
          description: fullDesc,
          reward_vfc: sendAmount,
          status: 'open',
          job_type: 'request'
        })

      if (dbError) {
        setError('Lỗi tạo hợp đồng: ' + dbError.message)
      } else {
        setStep('success')
      }
    } catch (e: any) {
      setError(e.message)
    } finally {
      setIsSending(false)
    }
  }

  if (!isOpen || !targetUser) return null

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-lg bg-slate-900 border border-blue-500/20 rounded-[3.5rem] shadow-[0_0_100px_rgba(37,99,235,0.2)] overflow-hidden"
      >
        {/* Header */}
        <div className="p-10 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-500">
              <Target size={24} />
            </div>
            <div>
              <h3 className="font-black uppercase italic tracking-tight text-white text-xl">Hire Mercenary</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Direct Contract Issuance</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-10 space-y-6">
          <AnimatePresence mode="wait">
            {step === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {/* Selected User Badge */}
                <div className="flex items-center gap-4 p-4 rounded-3xl bg-blue-600/10 border border-blue-500/20">
                  <div className="w-14 h-14 rounded-2xl bg-slate-950 flex items-center justify-center font-black text-slate-500 shadow-inner">
                    {targetUser.avatar_url ? <img src={targetUser.avatar_url} className="w-full h-full rounded-2xl object-cover" /> : targetUser.display_name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="text-[9px] font-black uppercase tracking-widest text-blue-500">Targeting</div>
                    <div className="font-black text-white text-lg italic uppercase tracking-tighter">{targetUser.display_name}</div>
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-blue-400/70 ml-2">
                      Contract Objective
                    </label>
                    <input
                      type="text" placeholder="e.g. XAUUSD Liquidity Sweep Analysis"
                      value={title} onChange={e => setTitle(e.target.value)}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 font-bold text-white focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-blue-400/70 ml-2">
                      Task Details
                    </label>
                    <textarea
                      placeholder="Describe exactly what you need this mercenary to do..."
                      value={desc} onChange={e => setDesc(e.target.value)}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 font-bold text-white focus:ring-2 focus:ring-blue-500/20 h-24 resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-end px-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-blue-400">
                        Contract Reward (VFC)
                      </label>
                      <span className="text-[9px] font-black text-slate-500 uppercase">
                        Wallet: <span className="text-yellow-500">{formatVFC(myWallet?.balance ?? 0)}</span>
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="number" placeholder="e.g. 5000"
                        value={amount} onChange={e => setAmount(e.target.value)}
                        className="w-full bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 pl-12 font-black text-xl text-blue-400 focus:ring-2 focus:ring-blue-500/20"
                      />
                      <Coins className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={20} />
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold flex items-center gap-2">
                    <AlertTriangle size={14} /> {error}
                  </div>
                )}

                <button
                  onClick={handleHire}
                  disabled={isSending || !amount || !title || parseInt(amount) <= 0 || parseInt(amount) > (myWallet?.balance ?? 0)}
                  className="w-full py-5 rounded-[2rem] bg-blue-600 text-white font-black uppercase tracking-[0.2em] hover:bg-blue-500 shadow-[0_15px_30px_rgba(37,99,235,0.3)] transition-all disabled:opacity-50 flex items-center justify-center gap-3 mt-4"
                >
                  {isSending ? 'Transmitting...' : (
                    <>
                      <Zap size={18} /> Issue Contract
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="w-24 h-24 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/30">
                  <Shield size={48} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">Contract Issued</h3>
                  <p className="text-slate-400 font-medium px-8 leading-relaxed">
                    A bounty of <span className="text-blue-400 font-black">{formatVFC(parseInt(amount))} VFC</span> has been posted directly targeting <span className="text-white font-black">{targetUser?.display_name}</span>.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="mt-8 px-10 py-4 bg-white/5 border border-white/10 text-white font-black rounded-full hover:bg-white/10 transition-colors uppercase tracking-widest text-[10px]"
                >
                  Return to Board
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
