'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Search, 
  X, 
  Coins, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight,
  MessageSquare,
  RefreshCw
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { getWallet, formatVFC, type ArcadeWallet } from '@/lib/arcade/arcade-wallet'

interface UserResult {
  id: string
  display_name: string
  avatar_url: string | null
}

interface GiftModalProps {
  userId: string
  isOpen: boolean
  onClose: () => void
  initialRecipient?: UserResult
}

export default function GiftModal({ userId, isOpen, onClose, initialRecipient }: GiftModalProps) {
  const [step, setStep] = useState<'select' | 'amount' | 'success'>('select')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<UserResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserResult | null>(null)
  const [amount, setAmount] = useState<string>('')
  const [note, setNote] = useState('')
  const [myWallet, setMyWallet] = useState<ArcadeWallet | null>(null)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (initialRecipient) {
      setSelectedUser(initialRecipient)
      setStep('amount')
    }
  }, [initialRecipient])

  useEffect(() => {
    if (isOpen) {
      getWallet(userId).then(setMyWallet)
    } else {
      // Reset
      setStep('select')
      setSearchQuery('')
      setSearchResults([])
      setSelectedUser(null)
      setAmount('')
      setNote('')
      setError(null)
    }
  }, [isOpen, userId])

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    const { data } = await supabase
      .from('user_profiles')
      .select('id, display_name, avatar_url')
      .ilike('display_name', `%${query}%`)
      .neq('id', userId)
      .limit(5)
    
    if (data) setSearchResults(data as UserResult[])
    setIsSearching(false)
  }

  const handleSend = async () => {
    if (!selectedUser || !amount || isNaN(parseInt(amount))) return
    
    const sendAmount = parseInt(amount)
    if (sendAmount <= 0) return
    if (sendAmount > (myWallet?.balance ?? 0)) {
      setError('Số dư không đủ.')
      return
    }

    setIsSending(true)
    setError(null)

    const fee = Math.ceil(sendAmount * 0.02) // 2% social tax

    const { error: txError } = await supabase.rpc('vfc_transfer_atomic', {
      p_from_user_id: userId,
      p_to_user_id: selectedUser.id,
      p_amount: sendAmount,
      p_fee: fee,
      p_type: 'transfer',
      p_note: note || `Gift from ${userId.slice(0, 5)}`
    })

    if (txError) {
      setError('Lỗi giao dịch: ' + txError.message)
    } else {
      setStep('success')
    }
    setIsSending(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Send size={20} />
            </div>
            <div>
              <h3 className="font-black uppercase italic tracking-tight text-slate-900">VF Bazaar</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Send VFC Gift</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-300 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <AnimatePresence mode="wait">
            {step === 'select' && (
              <motion.div
                key="select"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Find Recipient</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text"
                      placeholder="Search by name..."
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 font-bold text-slate-900 focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {isSearching ? (
                    <div className="py-10 text-center text-slate-400 font-bold text-sm">Searching...</div>
                  ) : searchResults.length > 0 ? (
                    searchResults.map(user => (
                      <button
                        key={user.id}
                        onClick={() => { setSelectedUser(user); setStep('amount') }}
                        className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-blue-50 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-500">
                            {user.avatar_url ? <img src={user.avatar_url} className="w-full h-full rounded-xl object-cover" /> : user.display_name.charAt(0)}
                          </div>
                          <span className="font-black text-slate-900">{user.display_name}</span>
                        </div>
                        <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                      </button>
                    ))
                  ) : searchQuery.length >= 2 ? (
                    <div className="py-10 text-center text-slate-400 font-bold text-sm">No users found.</div>
                  ) : (
                    <div className="py-10 text-center text-slate-300 font-bold text-sm italic">Type to search the bazaar...</div>
                  )}
                </div>
              </motion.div>
            )}

            {step === 'amount' && selectedUser && (
              <motion.div
                key="amount"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Selected User Header */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50 border border-blue-100">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center font-black text-blue-600 shadow-sm">
                    {selectedUser.avatar_url ? <img src={selectedUser.avatar_url} className="w-full h-full rounded-2xl object-cover" /> : selectedUser.display_name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="text-[9px] font-black uppercase tracking-widest text-blue-400">Recipient</div>
                    <div className="font-black text-slate-900">{selectedUser.display_name}</div>
                  </div>
                  <button onClick={() => setStep('select')} className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">Change</button>
                </div>

                {/* Wallet Info */}
                <div className="flex items-center justify-between px-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Your Balance</span>
                  <span className="text-sm font-black text-slate-900 flex items-center gap-2">
                    <Coins size={14} className="text-yellow-500" /> {formatVFC(myWallet?.balance ?? 0)} VFC
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <input 
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-slate-50 border-none rounded-3xl py-8 px-8 text-4xl font-black text-slate-900 focus:ring-4 focus:ring-blue-600/10 placeholder:text-slate-200"
                    />
                    <div className="absolute right-8 top-1/2 -translate-y-1/2 font-black text-slate-300">VFC</div>
                  </div>

                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 text-slate-300" size={18} />
                    <textarea 
                      placeholder="Add a note..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 pl-12 font-bold text-slate-600 focus:ring-2 focus:ring-blue-600/10 resize-none h-24 text-sm"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold flex items-center gap-2">
                    <AlertTriangle size={14} /> {error}
                  </div>
                )}

                <div className="space-y-4">
                  <button
                    onClick={handleSend}
                    disabled={isSending || !amount || parseInt(amount) <= 0 || parseInt(amount) > (myWallet?.balance ?? 0)}
                    className="w-full py-5 rounded-2xl bg-slate-900 text-white font-black uppercase tracking-widest text-sm hover:scale-[1.02] shadow-xl shadow-slate-900/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 transition-all"
                  >
                    {isSending ? <RefreshCw className="animate-spin" size={18} /> : <Send size={18} />}
                    Send VFC Gift
                  </button>
                  <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 text-center">
                    A 2% bazaar fee applies to all P2P gifts.
                  </p>
                </div>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900 uppercase italic">Sent!</h3>
                  <p className="text-slate-500 font-medium px-8">
                    Your gift of <span className="text-blue-600 font-black">{formatVFC(parseInt(amount))} VFC</span> has been sent to <span className="text-slate-900 font-black">{selectedUser?.display_name}</span>.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-8 py-3 bg-slate-100 text-slate-600 font-black rounded-full hover:bg-slate-200 transition-colors uppercase tracking-widest text-[10px]"
                >
                  Close Bazaar
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
