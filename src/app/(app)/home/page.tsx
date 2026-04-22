'use client'

import Link from 'next/link'
import { 
  BookOpen, 
  Gamepad2, 
  TrendingUp, 
  Trophy,
  Target,
  Flame,
  Star,
  Award,
  Zap,
  BarChart3,
  Target as TargetIcon,
  Calendar,
  MessageCircle,
  ChevronRight,
  TrendingUp as TrendUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  Users
} from 'lucide-react'
import { useMockUser } from '@/components/dev-mode'
import { calculateProgress, canAccessFeature, MockUser } from '@/lib/mock-users'
import { 
  MOCK_JOURNALS, 
  MOCK_HABITS, 
  MOCK_PREDICTIONS,
  MOCK_LEADERBOARD,
  MOCK_BADGES 
} from '@/lib/mock-data'

export default function HomePage() {
  const user = useMockUser()
  const progress = calculateProgress(user)
  
  // Calculate stats
  const recentJournals = MOCK_JOURNALS.slice(0, 5)
  const completedHabitsToday = MOCK_HABITS.filter(h => h.today).length
  const winTrades = MOCK_JOURNALS.filter(j => j.result === 'win').length
  const lossTrades = MOCK_JOURNALS.filter(j => j.result === 'loss').length
  const totalTrades = winTrades + lossTrades
  const winRate = totalTrades > 0 ? Math.round((winTrades / totalTrades) * 100) : 0
  
  // XP progress
  const xpPercent = Math.min(progress.overallProgress, 100)

  const roleColors: Record<string, string> = {
    admin: 'from-purple-500 to-pink-500',
    pro: 'from-amber-500 to-orange-500',
    customer: 'from-emerald-500 to-teal-500',
    newbie: 'from-blue-500 to-cyan-500',
  }

  return (
    <main className="p-4 md:p-12 max-w-7xl mx-auto space-y-10 relative">
      <div className="bg-aura" />
      
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Xin chào, <span className="text-gradient">{user.name}</span> 👋
          </h1>
          <p className="text-surface-400 text-lg">
            Hôm nay là ngày thứ <span className="text-orange-500 font-black">{user.streak}</span> của chuỗi kỷ luật.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-surface-900/50 p-2 pr-6 rounded-full border border-white/5 backdrop-blur-md">
          <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${roleColors[user.role]} flex items-center justify-center text-xl font-black text-white shadow-xl shadow-emerald-500/10`}>
            {user.avatar}
          </div>
          <div>
            <div className="text-sm font-black text-white tracking-widest">{user.role.toUpperCase()}</div>
            <div className="text-xs text-surface-500 font-medium">{user.email}</div>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        <StatCard 
          icon={BarChart3} 
          label="Giao dịch" 
          value={user.totalTrades} 
          color="emerald"
          trend={winRate > 50 ? 'up' : 'neutral'}
        />
        <StatCard 
          icon={TargetIcon} 
          label="Tỷ lệ thắng" 
          value={`${winRate}%`} 
          color="cyan"
        />
        <StatCard 
          icon={TrendingUp} 
          label="Lời/Lỗ" 
          value={user.totalPnL} 
          color={user.totalPnL.startsWith('+') ? 'emerald' : 'red'}
        />
        <StatCard 
          icon={BookOpen} 
          label="Nhật ký" 
          value={user.journalsWritten} 
          color="blue"
        />
        <StatCard 
          icon={CheckCircle} 
          label="Thói quen" 
          value={`${completedHabitsToday}/${MOCK_HABITS.length}`} 
          color="purple"
        />
        <StatCard 
          icon={Award} 
          label="Huy hiệu" 
          value={user.badges.length} 
          color="yellow"
        />
        <StatCard 
          icon={Gamepad2} 
          label="Trò chơi" 
          value={user.gamesPlayed} 
          color="pink"
        />
        <StatCard 
          icon={Star} 
          label="Dự đoán" 
          value={`${user.predictionsWon}/${user.predictionsMade}`} 
          color="amber"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - XP & Progress */}
        <div className="space-y-8">
          {/* XP Progress Card */}
          <section className="glass-card p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-white flex items-center gap-3">
                <Zap size={22} className="text-yellow-400 fill-yellow-400" />
                Level {user.level}
              </h2>
              <span className="text-xs font-bold text-surface-500 tracking-wider">
                {progress.toNextLevel.toLocaleString()} XP LEFT
              </span>
            </div>
            <div className="h-4 bg-surface-950 rounded-full overflow-hidden mb-4 border border-white/5 p-1">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-blue-500 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] text-surface-500 font-black uppercase tracking-widest mb-1">Kinh nghiệm hiện tại</p>
                <span className="text-2xl font-black text-emerald-400">
                  {user.xp.toLocaleString()} <span className="text-sm font-medium text-surface-600">XP</span>
                </span>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-surface-500 font-black uppercase tracking-widest mb-1">Mục tiêu</p>
                <span className="text-sm font-bold text-surface-400">{progress.nextLevelXP.toLocaleString()}</span>
              </div>
            </div>
          </section>

          {/* Streak Card */}
          <section className="glass-card p-8 group overflow-hidden relative">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-125 transition-transform duration-1000">
              <Flame size={120} />
            </div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Flame size={36} className="text-white fill-white" />
              </div>
              <div>
                <div className="text-5xl font-black text-orange-500 tracking-tighter">{user.streak}</div>
                <div className="text-sm font-black text-surface-400 uppercase tracking-widest">Ngày Streak</div>
                <div className="text-xs text-surface-600 mt-1 font-bold">
                  Kỷ lục: {user.longestStreak} ngày
                </div>
              </div>
            </div>
          </section>

          {/* Personality Card */}
          <section className="glass-card p-8">
            <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
              <BarChart3 size={22} className="text-pink-400" />
              Trader Profile
            </h2>
            <div className="p-4 rounded-2xl bg-surface-950/50 border border-white/5 mb-6 text-center">
              <div className="text-[10px] text-surface-600 font-black uppercase tracking-widest mb-1">Phong cách chủ đạo</div>
              <div className="text-lg text-pink-400 font-black italic tracking-tight">{user.personality.archetype}</div>
            </div>
            <div className="space-y-4">
              <PersonalityMini label="PHÂN TÍCH" value={user.personality.analytical} color="bg-blue-500" />
              <PersonalityMini label="CẢM XÚC" value={user.personality.emotional} color="bg-pink-500" />
              <PersonalityMini label="RỦI RO" value={user.personality.riskTolerance} color="bg-amber-500" />
              <PersonalityMini label="KỶ LUẬT" value={user.personality.discipline} color="bg-emerald-500" />
            </div>
          </section>
        </div>

        {/* Middle Column - Recent Activity */}
        <div className="space-y-8">
          {/* Recent Journals */}
          <section className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black text-white flex items-center gap-3">
                <BookOpen size={22} className="text-blue-400" />
                Nhật Ký Gần Đây
              </h2>
              <Link href="/journal" className="text-xs font-black text-emerald-400 hover:text-emerald-300 tracking-widest uppercase">
                Tất cả →
              </Link>
            </div>
            <div className="space-y-4">
              {recentJournals.map((journal) => (
                <div key={journal.id} className="p-4 rounded-2xl bg-surface-950/30 border border-white/5 hover:bg-surface-900/50 hover:border-blue-500/30 transition-all group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded-lg text-[9px] font-black tracking-widest uppercase ${
                        journal.type === 'pre_trade' ? 'bg-amber-500/10 text-amber-500' :
                        journal.type === 'post_trade' ? 'bg-emerald-500/10 text-emerald-500' :
                        'bg-blue-500/10 text-blue-500'
                      }`}>
                        {journal.type === 'pre_trade' ? 'PRE' :
                         journal.type === 'post_trade' ? 'POST' : 'DAILY'}
                      </span>
                      {journal.symbol && (
                        <span className="font-mono text-sm font-bold text-white tracking-wider">{journal.symbol}</span>
                      )}
                    </div>
                    {journal.result && (
                      <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${
                        journal.result === 'win' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        <span className="text-xs font-black tracking-tighter">{journal.actualRR}R</span>
                        <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    )}
                  </div>
                  <div className="text-[10px] text-surface-600 mt-3 font-bold uppercase tracking-widest">
                    {new Date(journal.createdAt).toLocaleDateString('vi-VN', { 
                      day: 'numeric', 
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Trade Performance */}
          <section className="glass-card p-8">
            <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
              <TrendUp size={22} className="text-emerald-400" />
              Hiệu Suất Giao Dịch
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                <div className="text-2xl font-black text-emerald-400">{winTrades}</div>
                <div className="text-[9px] font-black text-surface-600 uppercase tracking-widest mt-1">Thắng</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-red-500/5 border border-red-500/10">
                <div className="text-2xl font-black text-red-400">{lossTrades}</div>
                <div className="text-[9px] font-black text-surface-600 uppercase tracking-widest mt-1">Thua</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-surface-950/50 border border-white/5">
                <div className="text-2xl font-black text-cyan-400">{user.avgRR}</div>
                <div className="text-[9px] font-black text-surface-600 uppercase tracking-widest mt-1">Avg RR</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-surface-500 uppercase tracking-widest">Win Rate</span>
                <span className="text-sm font-black text-emerald-400">{winRate}%</span>
              </div>
              <div className="h-3 bg-surface-950 rounded-full overflow-hidden border border-white/5 p-0.5">
                <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full" style={{ width: `${winRate}%` }} />
              </div>
            </div>
          </section>
        </div>

        {/* Right Column - Habits & Gamification */}
        <div className="space-y-8">
          {/* Today's Habits */}
          <section className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black text-white flex items-center gap-3">
                <Calendar size={22} className="text-purple-400" />
                Kỷ Luật Ngày
              </h2>
              <div className="px-2 py-1 bg-surface-950 rounded-lg text-[10px] font-black text-purple-400 border border-purple-500/20">
                {completedHabitsToday}/{MOCK_HABITS.length}
              </div>
            </div>
            <div className="space-y-3">
              {MOCK_HABITS.slice(0, 4).map((habit) => (
                <div key={habit.id} className="flex items-center gap-4 p-3 rounded-2xl bg-surface-950/30 border border-white/5">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                    habit.today ? 'bg-purple-500 border-purple-400 shadow-lg shadow-purple-500/20' : 'bg-surface-800 border-surface-700'
                  }`}>
                    {habit.today && <CheckCircle size={14} className="text-white" />}
                  </div>
                  <span className={`text-sm font-bold flex-1 tracking-tight ${habit.today ? 'text-white' : 'text-surface-600'}`}>
                    {habit.name}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-orange-500 font-black">🔥 {habit.streak}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/journal/habits" className="mt-6 block text-center text-[10px] font-black text-emerald-400 hover:text-emerald-300 uppercase tracking-widest">
              Quản lý thói quen →
            </Link>
          </section>

          {/* Recent Badges */}
          <section className="glass-card p-8">
            <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
              <Award size={22} className="text-amber-400" />
              Thành Tựu Mới
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {user.badges.slice(0, 4).map((badgeId) => {
                const badge = MOCK_BADGES.find(b => b.id === badgeId)
                return badge ? (
                  <div key={badge.id} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 hover:border-amber-500/30 transition-all text-center group">
                    <span className="text-3xl group-hover:scale-110 transition-transform">{badge.icon}</span>
                    <span className="text-[9px] font-black text-amber-400 uppercase tracking-widest">{badge.name}</span>
                  </div>
                ) : null
              })}
            </div>
          </section>

          {/* AI Coach Status */}
          {canAccessFeature(user, 'ai_coach') && (
            <section className="glass-card p-8 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent">
              <h2 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                <MessageCircle size={22} className="text-pink-400" />
                AI Coach
              </h2>
              <div className="p-4 rounded-2xl bg-surface-950/50 border border-white/5 space-y-3">
                <p className="text-xs text-surface-400 leading-relaxed font-medium">
                  "{user.name}, kỹ năng kỷ luật của bạn đang đạt mức <span className="text-emerald-400 font-black">XUẤT SẮC</span>. Hãy tập trung cải thiện Avg RR."
                </p>
                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <span className="text-[10px] font-black text-surface-600 uppercase tracking-widest">{user.aiChats} Tin nhắn</span>
                  <button className="text-[9px] font-black text-pink-400 hover:text-pink-300 uppercase tracking-widest">Chat ngay</button>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Board Selection */}
      <div className="grid md:grid-cols-2 gap-8">
        <Link 
          href="/journal"
          className="group relative rounded-[2.5rem] overflow-hidden p-10 transition-all duration-500 border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
            <BookOpen size={100} />
          </div>
          <div className="relative z-10 flex items-center gap-8">
            <div className="w-20 h-20 rounded-3xl bg-emerald-500/20 flex items-center justify-center shadow-2xl shadow-emerald-500/20">
              <BookOpen className="w-10 h-10 text-emerald-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-black mb-2 text-white italic tracking-tighter">Journal Board</h2>
              <p className="text-surface-400 font-medium">
                Nhật ký · AI Coach · Thói quen · Trading Diary
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
              <ChevronRight className="w-6 h-6" />
            </div>
          </div>
        </Link>

        <Link 
          href="/arcade"
          className="group relative rounded-[2.5rem] overflow-hidden p-10 transition-all duration-500 border border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/10"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
            <Gamepad2 size={100} />
          </div>
          <div className="relative z-10 flex items-center gap-8">
            <div className="w-20 h-20 rounded-3xl bg-purple-500/20 flex items-center justify-center shadow-2xl shadow-purple-500/20">
              <Gamepad2 className="w-10 h-10 text-purple-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-black mb-2 text-white italic tracking-tighter">Trade Arcade</h2>
              <p className="text-surface-400 font-medium">
                20 Games · Dự đoán giá · Bảng xếp hạng
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-slate-950 transition-all">
              <ChevronRight className="w-6 h-6" />
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-10">
        <QuickAction href="/journal/write" icon={BookOpen} label="VIẾT NHẬT KÝ" />
        <QuickAction href="/journal/habits" icon={Calendar} label="THÓI QUEN" />
        <QuickAction href="/arcade/predict" icon={TargetIcon} label="DỰ ĐOÁN GIÁ" />
        <QuickAction href="/arcade/board" icon={Trophy} label="BẢNG XẾP HẠNG" />
      </div>
    </main>
  )
}

// Helper Components
function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  color = 'surface',
  trend
}: { 
  icon: any, 
  label: string, 
  value: string | number, 
  color?: string,
  trend?: 'up' | 'down' | 'neutral'
}) {
  const colorClasses: Record<string, string> = {
    surface: 'text-surface-400',
    emerald: 'text-emerald-400',
    cyan: 'text-cyan-400',
    amber: 'text-amber-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    pink: 'text-pink-400',
    yellow: 'text-yellow-400',
    red: 'text-red-400',
  }
  
  return (
    <div className="glass rounded-xl p-3 text-center hover:bg-surface-800/50 transition-colors">
      <Icon size={18} className={`mx-auto mb-1 ${colorClasses[color] || 'text-surface-400'}`} />
      <div className={`text-lg font-bold ${colorClasses[color] || 'text-surface-300'}`}>
        {value}
      </div>
      <div className="flex items-center justify-center gap-1">
        <div className="text-[10px] text-surface-500">{label}</div>
        {trend === 'up' && <TrendUp size={10} className="text-emerald-400" />}
        {trend === 'down' && <TrendingDown size={10} className="text-red-400" />}
      </div>
    </div>
  )
}

function PersonalityMini({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-surface-500">{label}</span>
        <span className="text-surface-300">{value}%</span>
      </div>
      <div className="h-1.5 bg-surface-800 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function QuickAction({ href, icon: Icon, label }: { href: string, icon: any, label: string }) {
  return (
    <Link
      href={href}
      className="glass rounded-xl p-3 text-center hover:bg-surface-800 transition-colors group"
    >
      <Icon size={20} className="mx-auto mb-2 text-surface-400 group-hover:text-emerald-400 transition-colors" />
      <span className="text-xs text-surface-300">{label}</span>
    </Link>
  )
}
