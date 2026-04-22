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
  CheckCircle,
  Activity,
  ArrowUpRight
} from 'lucide-react'
import { useMockUser } from '@/components/dev-mode'
import { calculateProgress, canAccessFeature, MockUser } from '@/lib/mock-users'
import { 
  MOCK_JOURNALS, 
  MOCK_HABITS, 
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

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header Summary */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-[#059669] text-[10px] font-bold uppercase tracking-widest border border-emerald-100">
              Live Feed Active
            </span>
            <div className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl j-heading">
            Portfolio <span className="text-[#059669]">Overview</span>
          </h1>
          <p className="text-slate-700 text-lg font-medium max-w-xl">
            Welcome back, {user.name}. Your performance metrics are currently <span className="text-slate-900 font-bold underline decoration-emerald-500 decoration-2">Optimal</span>.
          </p>
        </div>

        {/* User Card - Light Style */}
        <div className="j-card flex items-center gap-6 bg-white border-slate-200">
          <div className="w-16 h-16 rounded-2xl bg-[#059669] flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/20 text-white">
            {user.avatar}
          </div>
          <div>
            <div className="text-sm j-heading uppercase tracking-widest text-slate-900">{user.role}</div>
            <div className="text-xs text-slate-700 font-medium">{user.email}</div>
          </div>
        </div>
      </div>

      {/* Primary KPI Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        <StatCard icon={Activity} label="Trades" value={user.totalTrades} />
        <StatCard icon={Target} label="Win Rate" value={`${winRate}%`} color="emerald" />
        <StatCard icon={TrendingUp} label="Net PnL" value={user.totalPnL} />
        <StatCard icon={BookOpen} label="Logs" value={user.journalsWritten} />
        <StatCard icon={CheckCircle} label="Habits" value={`${completedHabitsToday}/${MOCK_HABITS.length}`} />
        <StatCard icon={Award} label="Badges" value={user.badges.length} />
        <StatCard icon={Gamepad2} label="Games" value={user.gamesPlayed} />
        <StatCard icon={Star} label="Intel" value={`${user.predictionsWon}/${user.predictionsMade}`} />
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Progress & Personality */}
        <div className="space-y-10">
          <section className="j-card space-y-8 bg-white">
            <div className="flex items-center justify-between">
              <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600">Level Progression</h3>
              <div className="text-xs font-bold text-[#059669]">Lv.{user.level}</div>
            </div>
            
            <div className="space-y-4">
              <div className="j-progress-bg bg-slate-50 border border-slate-100 p-0.5">
                <div className="j-progress-fill" style={{ width: `${xpPercent}%` }} />
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                <span className="text-slate-600">Accumulated {user.xp.toLocaleString()} XP</span>
                <span className="text-slate-900">Next: {progress.nextLevelXP.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-900">
                <Flame size={16} className="text-orange-500" />
                <span className="text-sm font-bold">{user.streak} Day Streak</span>
              </div>
              <Link href="/journal/habits" className="text-[10px] j-heading text-[#059669] hover:underline uppercase tracking-widest">Manage Protocols</Link>
            </div>
          </section>

          <section className="j-card space-y-8 bg-white">
            <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600">Psychology Matrix</h3>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center shadow-inner">
              <div className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.2em] mb-1">Archetype</div>
              <div className="text-xl j-heading text-emerald-600">{user.personality.archetype}</div>
            </div>
            <div className="space-y-6">
              <PersonalityBar label="Analytical" value={user.personality.analytical} />
              <PersonalityBar label="Emotional" value={user.personality.emotional} />
              <PersonalityBar label="Risk Tolerance" value={user.personality.riskTolerance} />
              <PersonalityBar label="Discipline" value={user.personality.discipline} />
            </div>
          </section>
        </div>

        {/* Intelligence Feed */}
        <div className="lg:col-span-2 space-y-10">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Recent Mission Logs */}
            <section className="j-card space-y-8 bg-white">
              <div className="flex items-center justify-between">
                <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600">Mission Logs</h3>
                <Link href="/journal" className="text-[10px] font-bold text-[#059669] hover:underline uppercase tracking-widest">View All</Link>
              </div>
              <div className="space-y-4">
                {recentJournals.map((journal) => (
                  <div key={journal.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#059669]/30 hover:bg-white transition-all group flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className={`w-2.5 h-2.5 rounded-full ${
                        journal.type === 'pre_trade' ? 'bg-amber-500' :
                        journal.type === 'post_trade' ? 'bg-[#059669]' : 'bg-blue-500'
                      }`} />
                      <div>
                        <div className="text-sm font-bold text-slate-900 uppercase tracking-tight">{journal.symbol || journal.type.replace('_', ' ')}</div>
                        <div className="text-[10px] text-slate-600 font-medium uppercase">{new Date(journal.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                    {journal.result && (
                      <div className={`text-sm font-bold ${journal.result === 'win' ? 'text-[#059669]' : 'text-red-500'}`}>
                        {journal.result === 'win' ? '+' : '-'}{journal.actualRR}R
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Performance Analytics */}
            <section className="j-card space-y-10 bg-white">
              <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600">Risk Management</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center shadow-sm">
                  <div className="text-2xl j-heading text-slate-900">{winTrades}</div>
                  <div className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.2em] mt-1">Wins</div>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center shadow-sm">
                  <div className="text-2xl j-heading text-slate-900">{lossTrades}</div>
                  <div className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.2em] mt-1">Losses</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
                  <span className="text-slate-700">Win Probability</span>
                  <span className="text-[#059669]">{winRate}%</span>
                </div>
                <div className="j-progress-bg bg-slate-100">
                  <div className="j-progress-fill" style={{ width: `${winRate}%` }} />
                </div>
              </div>
            </section>
          </div>

          {/* Core Navigation Boards */}
          <div className="grid md:grid-cols-2 gap-8">
            <BoardLink 
              href="/journal"
              title="Journal Board"
              desc="Daily logs, AI insights, and behavioral tracking."
              icon={BookOpen}
            />
            <BoardLink 
              href="/arcade"
              title="Trade Arcade"
              desc="Mini-games and pattern recognition drills."
              icon={Gamepad2}
            />
          </div>
        </div>
      </div>

      {/* Quick Actions Footer */}
      <div className="flex flex-wrap items-center justify-center gap-6 py-12 border-t border-slate-200">
        <QuickAction href="/journal/write" icon={BookOpen} label="New Log" />
        <QuickAction href="/journal/habits" icon={Calendar} label="Protocols" />
        <QuickAction href="/arcade/predict" icon={Target} label="Market Intel" />
        <QuickAction href="/arcade/board" icon={Trophy} label="Rankings" />
      </div>
    </main>
  )
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string | number; color?: string }) {
  return (
    <div className="j-card j-card-hover text-center p-6 flex flex-col items-center justify-center bg-white">
      <Icon size={20} className={color === 'emerald' ? 'text-[#059669]' : 'text-slate-300'} />
      <div className="text-xl j-heading mt-3 uppercase text-slate-900">{value}</div>
      <div className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.1em] mt-1">{label}</div>
    </div>
  )
}

function PersonalityBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
        <span className="text-slate-700">{label}</span>
        <span className="text-slate-900">{value}%</span>
      </div>
      <div className="j-progress-bg h-1.5 bg-slate-100">
        <div className="j-progress-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function BoardLink({ href, title, desc, icon: Icon }: { href: string; title: string; desc: string; icon: any }) {
  return (
    <Link href={href} className="j-card j-card-hover flex items-center gap-8 group bg-white">
      <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-[#059669]/10 group-hover:text-[#059669] transition-all">
        <Icon size={32} />
      </div>
      <div className="flex-1">
        <h4 className="text-lg j-heading group-hover:text-[#059669] transition-colors">{title}</h4>
        <p className="text-xs text-slate-700 font-medium">{desc}</p>
      </div>
      <ChevronRight size={20} className="text-slate-300 group-hover:translate-x-2 group-hover:text-[#059669] transition-all" />
    </Link>
  )
}

function QuickAction({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  return (
    <Link href={href} className="j-btn-outline flex items-center gap-3 hover:border-emerald-500 hover:text-emerald-700">
      <Icon size={16} />
      <span className="text-[10px] uppercase tracking-widest">{label}</span>
    </Link>
  )
}
