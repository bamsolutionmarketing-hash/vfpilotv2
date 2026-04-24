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
import { formatVFC } from '@/lib/arcade/arcade-wallet'

export default function LeaderboardPage() {
  const user = useMockUser()
  const userId = user.id
  
  const [selectedUser, setSelectedUser] = useState<{ id: string; display_name: string; avatar_url: string | null } | null>(null)
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false)

  // Mock leaderboard data with realistic UUIDs
  const leaderboard = useMemo(() => {
    return [
      { id: 'u1', rank: 1, name: 'DiamondHand', score: 5250, games: 142, accuracy: 89 },
      { id: 'u2', rank: 2, name: 'CryptoWhale', score: 4890, games: 128, accuracy: 87 },
      { id: 'u3', rank: 3, name: 'TradingNinja', score: 4560, games: 115, accuracy: 85 },
      { id: 'u4', rank: 4, name: 'MoonShot', score: 4230, games: 98, accuracy: 82 },
      { id: 'u5', rank: 5, name: 'ChartMaster', score: 3890, games: 95, accuracy: 80 },
      { id: 'u6', rank: 6, name: 'PipHunter', score: 3540, games: 88, accuracy: 78 },
      { id: 'u7', rank: 7, name: 'RiskManager', score: 3210, games: 76, accuracy: 76 },
      { id: 'u8', rank: 8, name: 'TrendRider', score: 2980, games: 72, accuracy: 74 },
      { id: 'u9', rank: 9, name: 'FibKing', score: 2750, games: 68, accuracy: 72 },
      { id: userId, rank: 10, name: 'You', score: 1250, games: 45, accuracy: 68, isMe: true },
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

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 lg:p-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />

      <GiftModal 
        userId={userId}
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
        initialRecipient={selectedUser || undefined}
      />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <Link href="/arcade" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft size={14} /> Trở về Arcade
            </Link>
            <div className="flex items-center gap-3">
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter italic uppercase">
                Global <span className="text-blue-600">Rankings</span>
              </h1>
              <div className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 self-start mt-2">
                <Clock size={10} /> Daily Snapshot
              </div>
            </div>
            <p className="text-slate-500 font-medium max-w-sm">
              Bảng xếp hạng được cập nhật vào lúc 00:00 mỗi ngày để đảm bảo tính công bằng và ổn định hệ thống.
            </p>
            <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">
              <Sparkles size={12} className="text-blue-400" />
              Cập nhật lần cuối: <span className="text-slate-900">Hôm nay, 00:00</span>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm text-center min-w-[100px]">
              <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Rank</div>
              <div className="text-2xl font-black text-slate-900">#10</div>
            </div>
            <div className="bg-blue-600 p-4 rounded-3xl text-white shadow-xl shadow-blue-100 text-center min-w-[100px]">
              <div className="text-[9px] font-black uppercase tracking-widest opacity-60 mb-1">Your XP</div>
              <div className="text-2xl font-black italic">1,250</div>
            </div>
          </div>
        </div>

        {/* Podium */}
        <div className="grid grid-cols-3 gap-4 items-end max-w-2xl mx-auto pt-10">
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
                <div className={`relative mb-6 ${isFirst ? 'scale-110' : 'scale-100'}`}>
                  <div className={`w-20 h-20 lg:w-24 lg:h-24 rounded-[2rem] bg-white border-4 ${isFirst ? 'border-amber-400 shadow-xl shadow-amber-100' : 'border-slate-100'} flex items-center justify-center font-black text-3xl overflow-hidden`}>
                    {player.name.charAt(0)}
                    {isFirst && <div className="absolute -top-3 -right-3 bg-amber-400 text-white p-1.5 rounded-xl shadow-lg"><Trophy size={16} /></div>}
                  </div>
                </div>
                <div className={`w-full ${isFirst ? 'h-40 bg-slate-900' : 'h-28 bg-white border border-slate-100'} rounded-t-[2rem] p-4 text-center flex flex-col justify-center space-y-1`}>
                  <div className={`font-black text-sm uppercase italic truncate ${isFirst ? 'text-white' : 'text-slate-900'}`}>{player.name}</div>
                  <div className={`text-[10px] font-black ${isFirst ? 'text-blue-400' : 'text-blue-600'}`}>{player.score} XP</div>
                  <button 
                    onClick={() => handleTip(player)}
                    className={`mt-2 flex items-center justify-center gap-1 text-[8px] font-black uppercase tracking-widest py-1.5 rounded-full ${isFirst ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'} transition-all`}
                  >
                    <Gift size={10} /> Tip VFC
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* List */}
        <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-12">Trader</span>
            <div className="flex gap-12 text-[10px] font-black uppercase tracking-widest text-slate-400 mr-24">
              <span>Games</span>
              <span>XP Score</span>
            </div>
          </div>
          <div className="divide-y divide-slate-50">
            {leaderboard.map((player) => (
              <motion.div 
                key={player.id}
                whileHover={{ x: 10 }}
                className={`flex items-center justify-between p-6 transition-all ${player.isMe ? 'bg-blue-50/50' : 'hover:bg-slate-50/50'}`}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black italic ${
                    player.rank === 1 ? 'bg-amber-100 text-amber-600' :
                    player.rank === 2 ? 'bg-slate-100 text-slate-500' :
                    player.rank === 3 ? 'bg-orange-100 text-orange-600' :
                    'bg-slate-50 text-slate-300'
                  }`}>
                    #{player.rank}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-400 shadow-sm">
                      {player.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-black text-slate-900 flex items-center gap-2">
                        {player.name}
                        {player.isMe && <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[8px] uppercase tracking-widest">You</span>}
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {player.accuracy}% accuracy
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-12">
                  <div className="text-right min-w-[60px]">
                    <div className="font-black text-slate-900">{player.games}</div>
                    <div className="text-[9px] font-black uppercase text-slate-300 tracking-widest">Plays</div>
                  </div>
                  <div className="text-right min-w-[80px]">
                    <div className="text-lg font-black text-blue-600 italic">{player.score.toLocaleString()}</div>
                    <div className="text-[9px] font-black uppercase text-slate-300 tracking-widest">XP</div>
                  </div>
                  {!player.isMe && (
                    <button 
                      onClick={() => handleTip(player)}
                      className="p-3 rounded-2xl bg-white border border-slate-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm group"
                    >
                      <Gift size={18} className="group-hover:scale-110 transition-transform" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatBox label="Total VFC Gifted" value="2.5M" icon={Gift} color="text-emerald-500" />
          <StatBox label="Active Challengers" value="1,240" icon={Target} color="text-blue-500" />
          <StatBox label="Daily XP Avg" value="450" icon={Zap} color="text-yellow-500" />
        </div>
      </div>
    </div>
  )
}

function StatBox({ label, value, icon: Icon, color }: { label: string; value: string; icon: any; color: string }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between">
      <div>
        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{label}</div>
        <div className="text-3xl font-black text-slate-900 tracking-tighter">{value}</div>
      </div>
      <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center ${color}`}>
        <Icon size={24} />
      </div>
    </div>
  )
}
