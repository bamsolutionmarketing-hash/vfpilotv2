'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, ChevronRight, Star } from 'lucide-react'

interface XPResultModalProps {
  isOpen: boolean
  onClose: () => void
  xpAwarded: number
  type: string
  newTotalXP: number
}

export default function XPResultModal({ isOpen, onClose, xpAwarded, type, newTotalXP }: XPResultModalProps) {
  const typeLabel = {
    pre_trade: 'Pre-Trade Log',
    post_trade: 'Post-Trade Analysis',
    daily: 'Daily Review'
  }[type] || 'Journal Entry'

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" 
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm bg-white rounded-[3rem] p-10 text-center shadow-2xl border border-slate-100 overflow-hidden"
          >
            {/* Background sparkle effect */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500" />
            
            <div className="mb-8 relative inline-block">
              <div className="w-24 h-24 bg-emerald-500 rounded-[2rem] flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 rotate-12">
                <Trophy size={48} />
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 -right-4 text-amber-400"
              >
                <Star size={32} fill="currentColor" />
              </motion.div>
            </div>

            <h2 className="text-3xl j-heading mb-2 text-slate-900">Mission Logged!</h2>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">{typeLabel}</p>

            <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
              <div className="text-5xl font-black text-emerald-500 mb-2">+{xpAwarded} XP</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Score: {newTotalXP}</div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-2xl transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 group"
            >
              <span>CONTINUE MISSION</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
