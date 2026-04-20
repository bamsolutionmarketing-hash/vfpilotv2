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
    <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Xin chào, <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">{user.name}</span> 👋
          </h1>
          <p className="text-surface-400 mt-1">
            Hôm nay là ngày thứ <span className="text-orange-400 font-bold">{user.streak}</span> của streak. Tiếp tục phát huy!
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${roleColors[user.role]} flex items-center justify-center text-lg font-bold text-white shadow-lg`}>
            {user.avatar}
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-white">{user.role.toUpperCase()}</div>
            <div className="text-xs text-surface-400">{user.email}</div>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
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

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - XP & Progress */}
        <div className="space-y-6">
          {/* XP Progress Card */}
          <section className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-surface-200 flex items-center gap-2">
                <Zap size={20} className="text-yellow-400" />
                Level {user.level}
              </h2>
              <span className="text-xs text-surface-400">
                {progress.toNextLevel.toLocaleString()} XP để lên cấp
              </span>
            </div>
            <div className="h-3 bg-surface-800 rounded-full overflow-hidden mb-3">
              <div 
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-500"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-yellow-400 font-bold">
                ⭐ {user.xp.toLocaleString()} XP
              </span>
              <span className="text-surface-400">
                Tiếp theo: {progress.nextLevelXP.toLocaleString()}
              </span>
            </div>
          </section>

          {/* Streak Card */}
          <section className="glass rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Flame size={28} className="text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-400">{user.streak}</div>
                <div className="text-sm text-surface-400">ngày streak</div>
                <div className="text-xs text-surface-500 mt-1">
                  Tốt nhất: {user.longestStreak} ngày
                </div>
              </div>
            </div>
          </section>

          {/* Personality Card */}
          <section className="glass rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-surface-200 mb-3 flex items-center gap-2">
              <BarChart3 size={18} className="text-pink-400" />
              Tính cách
            </h2>
            <div className="p-3 rounded-xl bg-surface-800/50 mb-3">
              <div className="text-sm text-pink-400 font-bold">{user.personality.archetype}</div>
            </div>
            <div className="space-y-2">
              <PersonalityMini label="Phân tích" value={user.personality.analytical} color="bg-blue-500" />
              <PersonalityMini label="Cảm xúc" value={user.personality.emotional} color="bg-pink-500" />
              <PersonalityMini label="Rủi ro" value={user.personality.riskTolerance} color="bg-amber-500" />
              <PersonalityMini label="Kỷ luật" value={user.personality.discipline} color="bg-emerald-500" />
            </div>
          </section>
        </div>

        {/* Middle Column - Recent Activity */}
        <div className="space-y-6">
          {/* Recent Journals */}
          <section className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-surface-200 flex items-center gap-2">
                <BookOpen size={20} className="text-blue-400" />
                Nhật ký gần đây
              </h2>
              <Link href="/journal" className="text-xs text-emerald-400 hover:underline">
                Xem tất cả →
              </Link>
            </div>
            <div className="space-y-3">
              {recentJournals.map((journal) => (
                <div key={journal.id} className="p-3 rounded-xl bg-surface-800/50 hover:bg-surface-800 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        journal.type === 'pre_trade' ? 'bg-amber-500/20 text-amber-400' :
                        journal.type === 'post_trade' ? 'bg-emerald-500/20 text-emerald-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {journal.type === 'pre_trade' ? 'PRE' :
                         journal.type === 'post_trade' ? 'POST' : 'DAILY'}
                      </span>
                      {journal.symbol && (
                        <span className="font-mono text-sm text-surface-300">{journal.symbol}</span>
                      )}
                    </div>
                    {journal.result && (
                      <span className={`text-xs font-bold ${
                        journal.result === 'win' ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                        {journal.result === 'win' ? '✓' : '✗'} {journal.actualRR}R
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-surface-500 mt-2">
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
          <section className="glass rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
              <TrendUp size={20} className="text-emerald-400" />
              Hiệu suất giao dịch
            </h2>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-3 rounded-xl bg-emerald-500/10">
                <div className="text-lg font-bold text-emerald-400">{winTrades}</div>
                <div className="text-xs text-surface-400">Thắng</div>
              </div>
              <div className="text-center p-3 rounded-xl bg-red-500/10">
                <div className="text-lg font-bold text-red-400">{lossTrades}</div>
                <div className="text-xs text-surface-400">Thua</div>
              </div>
              <div className="text-center p-3 rounded-xl bg-surface-800/50">
                <div className="text-lg font-bold text-cyan-400">{user.avgRR}</div>
                <div className="text-xs text-surface-400">TB RR</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-surface-400">Tỷ lệ thắng:</span>
              <div className="flex-1 h-2 bg-surface-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${winRate}%` }} />
              </div>
              <span className="text-emerald-400 font-bold">{winRate}%</span>
            </div>
          </section>
        </div>

        {/* Right Column - Habits & Gamification */}
        <div className="space-y-6">
          {/* Today's Habits */}
          <section className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-surface-200 flex items-center gap-2">
                <Calendar size={20} className="text-purple-400" />
                Thói quen hôm nay
              </h2>
              <span className="text-xs text-surface-400">
                {completedHabitsToday}/{MOCK_HABITS.length}
              </span>
            </div>
            <div className="space-y-2">
              {MOCK_HABITS.slice(0, 4).map((habit) => (
                <div key={habit.id} className="flex items-center gap-3 p-2 rounded-lg bg-surface-800/50">
                  <div className={`w-5 h-5 rounded flex items-center justify-center ${
                    habit.today ? 'bg-emerald-500' : 'bg-surface-600'
                  }`}>
                    {habit.today && <CheckCircle size={12} className="text-white" />}
                  </div>
                  <span className={`text-sm flex-1 ${habit.today ? 'text-surface-300' : 'text-surface-500'}`}>
                    {habit.name}
                  </span>
                  <span className="text-xs text-orange-400">🔥 {habit.streak}</span>
                </div>
              ))}
            </div>
            <Link href="/journal/habits" className="mt-3 block text-center text-xs text-emerald-400 hover:underline">
              Xem tất cả thói quen →
            </Link>
          </section>

          {/* Recent Badges */}
          <section className="glass rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
              <Award size={20} className="text-amber-400" />
              Huy hiệu mới nhất
            </h2>
            <div className="flex flex-wrap gap-2">
              {user.badges.slice(0, 6).map((badgeId) => {
                const badge = MOCK_BADGES.find(b => b.id === badgeId)
                return badge ? (
                  <div key={badge.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 text-amber-300">
                    <span>{badge.icon}</span>
                    <span className="text-xs">{badge.name}</span>
                  </div>
                ) : null
              })}
            </div>
            <div className="mt-3 text-xs text-surface-500">
              {user.badges.length} huy hiệu đã mở khóa
            </div>
          </section>

          {/* Quick Predictions */}
          <section className="glass rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
              <TargetIcon size={20} className="text-cyan-400" />
              Dự đoán đang hoạt động
            </h2>
            <div className="space-y-2">
              {MOCK_PREDICTIONS.slice(0, 3).map((pred, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-surface-800/50">
                  <span className="font-mono text-sm text-surface-300">{pred.symbol}</span>
                  <div className="text-right">
                    <div className="text-xs text-cyan-400">Dự đoán: {pred.prediction.toLocaleString()}</div>
                    <div className="text-[10px] text-surface-500">Hạng #{pred.rank}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/arcade/predict" className="mt-3 block text-center text-xs text-emerald-400 hover:underline">
              Tạo dự đoán →
            </Link>
          </section>

          {/* AI Coach Status */}
          {canAccessFeature(user, 'ai_coach') && (
            <section className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-surface-200 mb-3 flex items-center gap-2">
                <MessageCircle size={20} className="text-pink-400" />
                Huấn luyện viên AI
              </h2>
              <div className="p-3 rounded-xl bg-surface-800/50">
                <div className="text-sm text-surface-300">
                  {user.aiChats} cuộc trò chuyện • {user.aiReviews} đánh giá
                </div>
                <div className="text-xs text-surface-500 mt-1">
                  Đánh giá cuối: {user.lastAiReview || 'Chưa có'}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Board Selection */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link 
          href="/journal"
          className="group relative rounded-2xl overflow-hidden gradient-emerald p-6 card-hover border border-emerald-500/20"
        >
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-emerald-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-1">📓 Journal Board</h2>
              <p className="text-surface-300 text-sm">
                Nhật ký · Coach · Habits · Learning
              </p>
            </div>
            <ChevronRight className="text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link 
          href="/arcade"
          className="group relative rounded-2xl overflow-hidden gradient-purple p-6 card-hover border border-purple-500/20"
        >
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center">
              <Gamepad2 className="w-7 h-7 text-purple-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-1">🎮 Trade Arcade</h2>
              <p className="text-surface-300 text-sm">
                20 Games · Predictions · Leaderboard
              </p>
            </div>
            <ChevronRight className="text-purple-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <QuickAction href="/journal/write" icon={BookOpen} label="Viết nhật ký" />
        <QuickAction href="/journal/habits" icon={Calendar} label="Thói quen" />
        <QuickAction href="/arcade/predict" icon={TargetIcon} label="Dự đoán giá" />
        <QuickAction href="/arcade/board" icon={Trophy} label="Bảng xếp hạng" />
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
