'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  Medal, 
  Award, 
  Zap, 
  ArrowLeft, 
  Gift, 
  ChevronRight,
  TrendingUp,
  Target,
  Sparkles,
  Clock
} from 'lucide-react'
import Link from 'next/link'
import { useMockUser } from '@/components/dev-mode'
import GiftModal from '@/components/arcade/GiftModal'
import DirectHireModal from '@/components/arcade/DirectHireModal'
import { formatVFC } from '@/lib/arcade/arcade-wallet'
import { Shield, Target as TargetIcon, Crown, User as UserIcon, Send } from 'lucide-react'

export default function LeaderboardPage() {
  const user = useMockUser()
  const userId = user.id
  
  const [selectedUser, setSelectedUser] = useState<{ id: string; display_name: string; avatar_url: string | null } | null>(null)
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false)
  const [isHireModalOpen, setIsHireModalOpen] = useState(false)

  // Mock leaderboard data with realistic UUIDs
  const leaderboard = useMemo(() => {
    return [
      { id: 'u1', rank: 1, name: 'ShadowAlpha', score: 1250000, games: 42, accuracy: 94, title: 'Grand Master' },
      { id: 'u2', rank: 2, name: 'NeonWraith', score: 840000, games: 38, accuracy: 91, title: 'Elite Hunter' },
      { id: 'u3', rank: 3, name: 'GhostTrader', score: 620000, games: 35, accuracy: 89, title: 'Elite Hunter' },
      { id: 'u4', rank: 4, name: 'PhantomX', score: 450000, games: 28, accuracy: 85, title: 'Veteran Merc' },
      { id: 'u5', rank: 5, name: 'Vortex_01', score: 320000, games: 25, accuracy: 82, title: 'Veteran Merc' },
      { id: 'u6', rank: 6, name: 'ZeroLimit', score: 280000, games: 22, accuracy: 80, title: 'Mercenary' },
      { id: 'u7', rank: 7, name: 'BladeRunner', score: 210000, games: 19, accuracy: 78, title: 'Mercenary' },
      { id: 'u8', rank: 8, name: 'OnyxEdge', score: 150000, games: 15, accuracy: 75, title: 'Junior Hunter' },
      { id: 'u9', rank: 9, name: 'Specter', score: 95000, games: 12, accuracy: 72, title: 'Junior Hunter' },
      { id: userId, rank: 142, name: 'Anonymous_User', score: 15000, games: 5, accuracy: 65, title: 'New Recruit', isMe: true },
    ]
  }, [userId])

  const handleTip = (player: any) => {
    setSelectedUser({
      id: player.id,
      display_name: player.name,
      avatar_url: null
    })
    setIsGiftModalOpen(true)
  }

  const handleHire = (player: any) => {
    setSelectedUser({
      id: player.id,
      display_name: player.name,
      avatar_url: null
    })
    setIsHireModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 lg:p-12 relative overflow-hidden">
      {/* Neural Background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-600/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/3" />

      <GiftModal 
        userId={userId}
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
        initialRecipient={selectedUser || undefined}
      />
      <DirectHireModal
        userId={userId}
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
        targetUser={selectedUser || null}
      />

      <div className="max-w-5xl mx-auto space-y-16 relative z-10 pb-20">
        {/* Header HUD */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-6">
            <Link href="/arcade" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-blue-500/70 hover:text-blue-400 transition-colors">
              <ArrowLeft size={14} /> Syndicate Terminal
            </Link>
            <div className="space-y-2">
              <h1 className="text-6xl font-black text-white tracking-tighter italic uppercase flex items-center gap-4">
                Syndicate <span className="text-blue-600">Hall of Fame</span>
              </h1>
              <p className="text-slate-500 font-medium max-w-lg tracking-wide">
                Elite Intelligence Mercenaries ranked by total VFC Conquest earned from high-stakes market contracts.
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                <Sparkles size={12} className="text-blue-400" />
                Snapshot: <span className="text-white">Live Sync</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Real-time Conquest Data
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="bg-slate-900/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5 shadow-2xl text-center min-w-[140px]">
              <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2">Global Rank</div>
              <div className="text-3xl font-black text-white italic">#142</div>
            </div>
            <div className="bg-blue-600 p-6 rounded-[2.5rem] text-white shadow-[0_20px_40px_rgba(37,99,235,0.3)] text-center min-w-[140px]">
              <div className="text-[9px] font-black uppercase tracking-[0.3em] opacity-60 mb-2">Total Conquest</div>
              <div className="text-2xl font-black italic">15k <span className="text-xs">VFC</span></div>
            </div>
          </div>
        </div>

        {/* Podium */}
        <div className="grid grid-cols-3 gap-6 items-end max-w-3xl mx-auto pt-10">
          {[leaderboard[1], leaderboard[0], leaderboard[2]].map((player, idx) => {
            const isFirst = player.rank === 1
            return (
              <motion.div 
                key={player.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className={`relative mb-8 ${isFirst ? 'scale-125 z-20' : 'scale-100'}`}>
                  <div className={`w-24 h-24 lg:w-32 lg:h-32 rounded-[2.5rem] bg-slate-900 border-4 ${isFirst ? 'border-amber-400 shadow-[0_0_50px_rgba(251,191,36,0.3)]' : 'border-white/5'} flex items-center justify-center font-black text-4xl overflow-hidden relative group/avatar`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-50" />
                    <span className="relative z-10 text-white">{player.name.charAt(0)}</span>
                    {isFirst && <div className="absolute -top-1 -right-1 bg-amber-400 text-slate-950 p-2 rounded-xl shadow-lg z-20"><Trophy size={20} /></div>}
                  </div>
                </div>
                <div className={`w-full ${isFirst ? 'h-48 bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-400/30' : 'h-36 bg-slate-900/50 border border-white/5'} rounded-[2.5rem] p-6 text-center flex flex-col justify-center space-y-2 backdrop-blur-xl shadow-2xl`}>
                  <div className="space-y-1">
                    <div className={`font-black text-xs uppercase tracking-widest truncate ${isFirst ? 'text-amber-400' : 'text-slate-400'}`}>{player.title}</div>
                    <div className="font-black text-lg uppercase italic truncate text-white">{player.name}</div>
                  </div>
                  <div className={`text-sm font-black italic ${isFirst ? 'text-blue-400' : 'text-blue-500'}`}>{player.score.toLocaleString()} VFC</div>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <button 
                      onClick={() => handleHire(player)}
                      className={`flex-1 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] py-2.5 rounded-xl ${isFirst ? 'bg-amber-400 text-slate-950 hover:bg-amber-300' : 'bg-blue-600 text-white hover:bg-blue-500'} transition-all`}
                    >
                      <Target size={12} /> Hire
                    </button>
                    <button 
                      onClick={() => handleTip(player)}
                      className={`px-3 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] py-2.5 rounded-xl ${isFirst ? 'bg-white/10 text-amber-400 hover:bg-white/20' : 'bg-white/5 text-slate-400 border border-slate-500/20 hover:bg-white/10'} transition-all`}
                    >
                      <Send size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Rankings List */}
        <div className="bg-slate-900/50 backdrop-blur-2xl rounded-[3.5rem] border border-white/5 shadow-2xl overflow-hidden">
          <div className="p-8 border-b border-white/5 bg-white/5 flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 ml-12">Intelligence Mercenary</span>
            <div className="flex gap-16 text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 mr-32">
              <span>Missions</span>
              <span>Total Conquest</span>
            </div>
          </div>
          <div className="divide-y divide-white/5">
            {leaderboard.map((player) => (
              <motion.div 
                key={player.id}
                whileHover={{ x: 10, backgroundColor: 'rgba(255,255,255,0.02)' }}
                className={`flex items-center justify-between p-8 transition-all ${player.isMe ? 'bg-blue-600/10' : ''}`}
              >
                <div className="flex items-center gap-8">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black italic border ${
                    player.rank === 1 ? 'bg-amber-400/20 border-amber-400 text-amber-400' :
                    player.rank === 2 ? 'bg-slate-400/20 border-slate-400 text-slate-400' :
                    player.rank === 3 ? 'bg-orange-400/20 border-orange-400 text-orange-400' :
                    'bg-white/5 border-white/10 text-slate-500'
                  }`}>
                    #{player.rank}
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-white/10 flex items-center justify-center font-black text-slate-500 shadow-inner overflow-hidden relative">
                      <div className="absolute inset-0 bg-blue-600/5" />
                      <span className="relative z-10">{player.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-black text-white flex items-center gap-3 uppercase italic tracking-tight">
                        {player.name}
                        {player.isMe && <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[8px] uppercase tracking-[0.2em] font-black shadow-lg shadow-blue-900/50">You</span>}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">{player.title}</span>
                        <span className="text-slate-700 text-[10px]">•</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{player.accuracy}% Strategic Accuracy</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-16">
                  <div className="text-right min-w-[80px]">
                    <div className="font-black text-white text-lg">{player.games}</div>
                    <div className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Deployments</div>
                  </div>
                  <div className="text-right min-w-[120px]">
                    <div className="text-2xl font-black text-blue-500 italic tracking-tighter">{player.score.toLocaleString()} <span className="text-xs">VFC</span></div>
                    <div className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Conquest Value</div>
                  </div>
                  {!player.isMe && (
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleHire(player)}
                        title="Hire Mercenary"
                        className="p-3.5 rounded-[1.2rem] bg-white/5 border border-white/10 text-blue-400 hover:bg-blue-600 hover:text-white hover:border-blue-400 transition-all shadow-xl group"
                      >
                        <Target size={18} className="group-hover:scale-110 transition-transform" />
                      </button>
                      <button 
                        onClick={() => handleTip(player)}
                        title="Send Gift"
                        className="p-3.5 rounded-[1.2rem] bg-white/5 border border-white/10 text-slate-400 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all shadow-xl group"
                      >
                        <Send size={18} className="group-hover:scale-110 transition-transform" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Global Operational Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatBox label="Total Payouts Issued" value="45.8M" icon={Gift} color="text-emerald-500" />
          <StatBox label="Active Mercenaries" value="2,840" icon={Shield} color="text-blue-500" />
          <StatBox label="Bounty Success Rate" value="78%" icon={Zap} color="text-amber-500" />
        </div>
      </div>
    </div>
  )
}

function StatBox({ label, value, icon: Icon, color }: { label: string; value: string; icon: any; color: string }) {
  return (
    <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-[3rem] border border-white/5 shadow-2xl flex items-center justify-between group hover:border-blue-500/30 transition-all">
      <div>
        <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2">{label}</div>
        <div className="text-3xl font-black text-white tracking-tighter italic">{value}</div>
      </div>
      <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${color} border border-white/5 group-hover:scale-110 transition-transform`}>
        <Icon size={28} />
      </div>
    </div>
  )
}
