'use client'

import { useState } from 'react'
import { 
  MOCK_USER, 
  MOCK_JOURNALS, 
  MOCK_HABITS, 
  MOCK_STATS, 
  MOCK_BADGES,
  MOCK_PREDICTIONS,
  MOCK_LEADERBOARD,
  MOCK_AI_CHAT,
  MOCK_LESSONS 
} from '@/lib/mock-data'
import { 
  getAllMockUsers,
  getMockUser,
  MockUser,
  UserRole,
  calculateProgress,
  canAccessFeature,
  FEATURE_REQUIREMENTS
} from '@/lib/mock-users'
import { 
  BookOpen, 
  TrendingUp, 
  Target, 
  Award, 
  Zap, 
  Calendar,
  CheckCircle,
  XCircle,
  MessageCircle,
  Trophy,
  Flame,
  Lock,
  Unlock,
  ChevronDown,
  ChevronUp,
  Brain,
  BarChart3,
  Users,
  GraduationCap,
  Star,
  Clock,
  DollarSign,
  Shield,
  ChevronRight
} from 'lucide-react'

export default function DemoPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer')
  const [expandedJournal, setExpandedJournal] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'pre' | 'post' | 'daily'>('all')
  
  const currentUser = getMockUser(selectedRole)
  const allUsers = getAllMockUsers()
  const progress = calculateProgress(currentUser)
  
  // Filter journals
  const filteredJournals = MOCK_JOURNALS.filter(j => {
    if (activeTab === 'all') return true
    if (activeTab === 'pre') return j.type === 'pre_trade'
    if (activeTab === 'post') return j.type === 'post_trade'
    if (activeTab === 'daily') return j.type === 'daily_review'
    return true
  })

  const roleColors: Record<UserRole, string> = {
    admin: 'from-purple-500 to-pink-500',
    pro: 'from-amber-500 to-orange-500',
    customer: 'from-emerald-500 to-teal-500',
    newbie: 'from-blue-500 to-cyan-500',
  }

  return (
    <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Mock Data Showcase
          </h1>
          <p className="text-surface-400 text-sm mt-1">
            Đầy đủ dữ liệu mẫu cho development và testing
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-surface-500">Chọn tài khoản:</span>
          <div className="flex gap-1">
            {(['admin', 'pro', 'customer', 'newbie'] as UserRole[]).map(role => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedRole === role
                    ? `bg-gradient-to-r ${roleColors[role]} text-white`
                    : 'bg-surface-800 text-surface-400 hover:bg-surface-700'
                }`}
              >
                {role.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full User Profile Card */}
      <section className="glass rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Avatar & Basic Info */}
          <div className="flex items-center gap-4">
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${roleColors[currentUser.role]} flex items-center justify-center text-3xl font-bold text-white shadow-lg`}>
              {currentUser.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{currentUser.name}</h2>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  currentUser.role === 'admin' ? 'bg-purple-500/20 text-purple-400' :
                  currentUser.role === 'pro' ? 'bg-amber-500/20 text-amber-400' :
                  currentUser.role === 'newbie' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-emerald-500/20 text-emerald-400'
                }`}>
                  {currentUser.role.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-surface-400">{currentUser.email}</p>
              <p className="text-xs text-surface-500 mt-1">Tham gia: {currentUser.joinDate}</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="text-yellow-400 font-bold">⭐ {currentUser.xp.toLocaleString()} XP</span>
                <span className="text-emerald-400 font-bold">Lv.{currentUser.level}</span>
                <span className="text-orange-400 font-bold flex items-center gap-1">
                  <Flame size={14} /> {currentUser.streak} ngày
                </span>
              </div>
            </div>
          </div>

          {/* Progress to Next Level */}
          <div className="flex-1 w-full md:w-auto">
            <div className="flex items-center justify-between text-xs text-surface-400 mb-2">
              <span>Progress to Lv.{currentUser.level + 1}</span>
              <span>{progress.overallProgress}%</span>
            </div>
            <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all"
                style={{ width: `${progress.overallProgress}%` }}
              />
            </div>
            <p className="text-xs text-surface-500 mt-1">
              Cần thêm {progress.toNextLevel.toLocaleString()} XP để lên cấp
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mt-6 pt-6 border-t border-surface-800">
          <StatBox icon={BarChart3} label="Trades" value={currentUser.totalTrades} color="emerald" />
          <StatBox icon={TrendingUp} label="Win Rate" value={`${currentUser.winRate}%`} color="cyan" />
          <StatBox icon={Target} label="Avg RR" value={currentUser.avgRR} color="amber" />
          <StatBox icon={DollarSign} label="PnL" value={currentUser.totalPnL} color="emerald" />
          <StatBox icon={BookOpen} label="Journals" value={currentUser.journalsWritten} color="blue" />
          <StatBox icon={CheckCircle} label="Habits" value={currentUser.habitsCompleted} color="purple" />
          <StatBox icon={Award} label="Badges" value={currentUser.badges.length} color="yellow" />
          <StatBox icon={Star} label="Predictions" value={currentUser.predictionsWon} color="pink" />
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Personality Profile */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <Brain size={20} className="text-pink-400" />
            Personality Profile
          </h2>
          <div className="p-4 rounded-xl bg-surface-800/50 mb-4">
            <div className="text-sm text-surface-400 mb-1">Archetype</div>
            <div className="text-xl font-bold text-pink-400">{currentUser.personality.archetype}</div>
          </div>
          <div className="space-y-3">
            <PersonalityBar label="Analytical" value={currentUser.personality.analytical} color="bg-blue-500" />
            <PersonalityBar label="Emotional Control" value={currentUser.personality.emotional} color="bg-pink-500" />
            <PersonalityBar label="Risk Tolerance" value={currentUser.personality.riskTolerance} color="bg-amber-500" />
            <PersonalityBar label="Discipline" value={currentUser.personality.discipline} color="bg-emerald-500" />
          </div>
        </section>

        {/* Feature Access */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <Lock size={20} className="text-surface-400" />
            Feature Access
          </h2>
          <div className="space-y-2 max-h-[280px] overflow-y-auto">
            {Object.entries(FEATURE_REQUIREMENTS).map(([feature, req]) => {
              const isUnlocked = canAccessFeature(currentUser, feature)
              return (
                <div key={feature} className={`flex items-center justify-between p-3 rounded-lg ${
                  isUnlocked ? 'bg-emerald-500/10' : 'bg-surface-800/50'
                }`}>
                  <div className="flex items-center gap-3">
                    {isUnlocked ? (
                      <Unlock size={16} className="text-emerald-400" />
                    ) : (
                      <Lock size={16} className="text-surface-500" />
                    )}
                    <span className={`text-sm capitalize ${isUnlocked ? 'text-surface-300' : 'text-surface-500'}`}>
                      {feature.replace('_', ' ')}
                    </span>
                  </div>
                  {!isUnlocked && (
                    <span className="text-xs text-surface-500">{req.desc}</span>
                  )}
                  {isUnlocked && (
                    <CheckCircle size={14} className="text-emerald-400" />
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* Full Journal Entries */}
      <section className="glass rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold text-surface-200 flex items-center gap-2">
            <BookOpen size={20} className="text-blue-400" />
            Full Journal Entries ({MOCK_JOURNALS.length} entries)
          </h2>
          <div className="flex gap-1">
            {[
              { key: 'all', label: 'All' },
              { key: 'pre', label: 'Pre-Trade' },
              { key: 'post', label: 'Post-Trade' },
              { key: 'daily', label: 'Daily' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-blue-500 text-white'
                    : 'bg-surface-800 text-surface-400 hover:bg-surface-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredJournals.map((journal) => (
            <div 
              key={journal.id} 
              className="rounded-xl bg-surface-800/50 hover:bg-surface-800 transition-colors overflow-hidden"
            >
              {/* Header - Always visible */}
              <div 
                className="p-4 cursor-pointer"
                onClick={() => setExpandedJournal(expandedJournal === journal.id ? null : journal.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      journal.type === 'pre_trade' ? 'bg-amber-500/20 text-amber-400' :
                      journal.type === 'post_trade' ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {journal.type === 'pre_trade' ? 'PRE-TRADE' :
                       journal.type === 'post_trade' ? 'POST-TRADE' : 'DAILY'}
                    </span>
                    {journal.symbol && (
                      <span className="font-mono font-bold text-surface-300">{journal.symbol}</span>
                    )}
                    {journal.direction && (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        journal.direction === 'LONG' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {journal.direction}
                      </span>
                    )}
                    {journal.result && (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                        journal.result === 'win' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {journal.result === 'win' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {journal.result.toUpperCase()}
                      </span>
                    )}
                    {journal.emotion && (
                      <span className="text-xs text-surface-500 capitalize">
                        😊 {journal.emotion.replace('_', ' ')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-surface-500">
                      {new Date(journal.createdAt).toLocaleDateString('vi-VN', { 
                        weekday: 'short', 
                        day: 'numeric', 
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    {expandedJournal === journal.id ? (
                      <ChevronUp size={16} className="text-surface-400" />
                    ) : (
                      <ChevronDown size={16} className="text-surface-400" />
                    )}
                  </div>
                </div>

                {/* Trade Summary Row */}
                {journal.type !== 'daily_review' && (
                  <div className="flex items-center gap-4 mt-3 text-sm">
                    {journal.entry && (
                      <span className="text-surface-400">
                        Entry: <span className="text-surface-300">{journal.entry}</span>
                      </span>
                    )}
                    {journal.exit && (
                      <span className="text-surface-400">
                        Exit: <span className="text-surface-300">{journal.exit}</span>
                      </span>
                    )}
                    {journal.sl && (
                      <span className="text-surface-400">
                        SL: <span className="text-red-400">{journal.sl}</span>
                      </span>
                    )}
                    {journal.tp && (
                      <span className="text-surface-400">
                        TP: <span className="text-emerald-400">{journal.tp}</span>
                      </span>
                    )}
                    {journal.rr && (
                      <span className="text-surface-400">
                        RR: <span className="text-cyan-400">1:{journal.rr}</span>
                      </span>
                    )}
                    {journal.actualRR && (
                      <span className={`font-bold ${
                        journal.actualRR > 0 ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                        Actual: {journal.actualRR > 0 ? '+' : ''}{journal.actualRR}R
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Expanded Content */}
              {expandedJournal === journal.id && (
                <div className="px-4 pb-4 border-t border-surface-800">
                  <div className="pt-4 space-y-3">
                    {journal.content?.thesis && (
                      <div className="p-3 rounded-lg bg-surface-900/50">
                        <div className="text-xs text-surface-500 mb-1">📊 Thesis</div>
                        <p className="text-sm text-surface-300">{journal.content.thesis}</p>
                      </div>
                    )}
                    {journal.content?.wentWell && (
                      <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                        <div className="text-xs text-emerald-500 mb-1">✓ What Went Well</div>
                        <p className="text-sm text-surface-300">{journal.content.wentWell}</p>
                      </div>
                    )}
                    {journal.content?.lesson && (
                      <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/10">
                        <div className="text-xs text-amber-500 mb-1">💡 Key Lesson</div>
                        <p className="text-sm text-surface-300">{journal.content.lesson}</p>
                      </div>
                    )}
                    {journal.content?.emotions && (
                      <div className="p-3 rounded-lg bg-pink-500/5 border border-pink-500/10">
                        <div className="text-xs text-pink-500 mb-1">🧠 Emotions</div>
                        <p className="text-sm text-surface-300">{journal.content.emotions}</p>
                      </div>
                    )}
                    {journal.content?.invalidation && (
                      <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                        <div className="text-xs text-red-500 mb-1">⚠️ Invalidation</div>
                        <p className="text-sm text-surface-300">{journal.content.invalidation}</p>
                      </div>
                    )}
                    {journal.content?.markets && (
                      <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                        <div className="text-xs text-blue-500 mb-1">📈 Market Analysis</div>
                        <p className="text-sm text-surface-300">{journal.content.markets}</p>
                      </div>
                    )}
                    {journal.planFollowed && (
                      <div className={`text-xs inline-flex items-center gap-1 px-2 py-1 rounded ${
                        journal.planFollowed === 'yes' ? 'bg-emerald-500/20 text-emerald-400' :
                        journal.planFollowed === 'partial' ? 'bg-amber-500/20 text-amber-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        Plan Followed: {journal.planFollowed}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Habits */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <Calendar size={20} className="text-purple-400" />
            Daily Habits (6 thói quen)
          </h2>
          <div className="space-y-2">
            {MOCK_HABITS.map((habit) => (
              <div key={habit.id} className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                habit.today 
                  ? 'bg-emerald-500/10 border-emerald-500/30' 
                  : 'bg-surface-800/50 border-surface-700'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded flex items-center justify-center ${
                    habit.today ? 'bg-emerald-500' : 'bg-surface-600'
                  }`}>
                    {habit.today && <CheckCircle size={14} className="text-white" />}
                  </div>
                  <div>
                    <span className="text-sm font-medium text-surface-300">{habit.name}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-orange-400">🔥 {habit.streak} days</span>
                      <span className="text-xs text-surface-500">{habit.completed ? '✓ Done' : '○ Pending'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Badges */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <Award size={20} className="text-amber-400" />
            Badges & Achievements ({MOCK_BADGES.filter(b => b.unlocked).length}/{MOCK_BADGES.length})
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {MOCK_BADGES.map((badge) => (
              <div key={badge.id} className={`flex items-center gap-2 p-2 rounded-lg ${
                badge.unlocked 
                  ? 'bg-amber-500/10 text-amber-300' 
                  : 'bg-surface-800/50 text-surface-500'
              }`}>
                <span className="text-lg">{badge.icon}</span>
                <div className="flex-1 min-w-0">
                  <span className="text-xs truncate block">{badge.name}</span>
                  {badge.unlocked && (
                    <span className="text-[10px] text-emerald-400">✓ Unlocked</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Predictions */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <Target size={20} className="text-cyan-400" />
            Predictions
          </h2>
          <div className="space-y-2">
            {MOCK_PREDICTIONS.map((pred, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-surface-800/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-bold text-surface-300">{pred.symbol}</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-xs">
                    #{pred.rank}
                  </span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-surface-500">Predicted:</span>
                    <span className="text-cyan-400">{pred.prediction.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-500">Actual:</span>
                    <span className="text-emerald-400">{pred.actual.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-500">Accuracy:</span>
                    <span className="text-emerald-400 font-bold">{pred.accuracy}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Leaderboard */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <Trophy size={20} className="text-yellow-400" />
            Leaderboard
          </h2>
          <div className="space-y-2">
            {MOCK_LEADERBOARD.map((entry) => (
              <div key={entry.rank} className={`flex items-center justify-between p-3 rounded-lg ${
                entry.isMe ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-surface-800/50'
              }`}>
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    entry.rank === 1 ? 'bg-amber-500 text-amber-950' :
                    entry.rank === 2 ? 'bg-surface-400 text-surface-900' :
                    entry.rank === 3 ? 'bg-orange-600 text-white' :
                    'bg-surface-700 text-surface-400'
                  }`}>
                    {entry.rank}
                  </span>
                  <span className={`text-sm ${entry.isMe ? 'text-emerald-400' : 'text-surface-300'}`}>
                    {entry.name}
                  </span>
                </div>
                <div className="text-xs text-right">
                  <div className="text-surface-300">{entry.xp.toLocaleString()} XP</div>
                  <div className="text-emerald-400">{entry.accuracy}%</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Chat Preview */}
        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <MessageCircle size={20} className="text-pink-400" />
            AI Coach Chat
          </h2>
          <div className="space-y-3 p-4 rounded-xl bg-surface-900 max-h-[300px] overflow-y-auto">
            {MOCK_AI_CHAT.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-emerald-500/20 text-emerald-300 rounded-br-sm' 
                    : 'bg-surface-800 text-surface-300 rounded-bl-sm'
                }`}>
                  {msg.message}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-center">
            <span className="text-xs text-surface-500">
              {currentUser.aiChats} chats • {currentUser.aiReviews} reviews
            </span>
          </div>
        </section>
      </div>

      {/* Lessons */}
      <section className="glass rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
          <GraduationCap size={20} className="text-indigo-400" />
          Learning Progress ({currentUser.lessonsCompleted}/{MOCK_LESSONS.length} completed)
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {MOCK_LESSONS.map((lesson) => (
            <div key={lesson.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-800/50">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                lesson.completed ? 'bg-emerald-500' : 'bg-surface-700'
              }`}>
                {lesson.completed ? (
                  <CheckCircle size={14} className="text-white" />
                ) : (
                  <span className="text-xs text-surface-400">{lesson.id}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <span className={`text-sm block truncate ${lesson.completed ? 'text-surface-300' : 'text-surface-500'}`}>
                  {lesson.title}
                </span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                  lesson.category === 'beginner' ? 'bg-emerald-500/20 text-emerald-400' :
                  lesson.category === 'intermediate' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {lesson.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* IB Program */}
      <section className="glass rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
          <Users size={20} className="text-orange-400" />
          IB Program Status
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatBox icon={Star} label="IB Level" value={currentUser.ibLevel} color="amber" />
          <StatBox icon={Users} label="Referrals" value={currentUser.referrals} color="blue" />
          <StatBox icon={DollarSign} label="Commission" value={`$${currentUser.commissionEarned}`} color="emerald" />
          <StatBox icon={Trophy} label="Games Played" value={currentUser.gamesPlayed} color="purple" />
        </div>
      </section>

      {/* All Mock Accounts Summary */}
      <section className="glass rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
          <Shield size={20} className="text-surface-400" />
          All Mock Accounts
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {allUsers.map(user => (
            <div 
              key={user.id} 
              onClick={() => setSelectedRole(user.role)}
              className={`p-4 rounded-xl cursor-pointer transition-all ${
                selectedRole === user.role 
                  ? 'bg-surface-700 border-2 border-emerald-500/50' 
                  : 'bg-surface-800/50 hover:bg-surface-800'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${roleColors[user.role]} flex items-center justify-center text-sm font-bold text-white`}>
                  {user.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-surface-200">{user.name}</div>
                  <div className="text-[10px] text-surface-500">{user.role}</div>
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-surface-500">Email:</span>
                  <span className="text-surface-400 truncate max-w-[120px]">{user.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Password:</span>
                  <span className="text-surface-400">{user.password}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">XP:</span>
                  <span className="text-yellow-400">{user.xp.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Level:</span>
                  <span className="text-emerald-400">{user.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Trades:</span>
                  <span className="text-surface-400">{user.totalTrades}</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-surface-700">
                <div className="text-[10px] text-surface-500">
                  Unlocked: {user.unlockedFeatures.length} features
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="text-center text-xs text-surface-500 py-4">
        <p>Mock Data cho development • 15 journal entries • 4 user roles • Full feature preview</p>
      </div>
    </main>
  )
}

// Helper Components
function StatBox({ icon: Icon, label, value, color }: { icon: any, label: string, value: string | number, color: string }) {
  const colorClasses: Record<string, string> = {
    emerald: 'text-emerald-400',
    cyan: 'text-cyan-400',
    amber: 'text-amber-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    pink: 'text-pink-400',
    yellow: 'text-yellow-400',
  }
  
  return (
    <div className="p-3 rounded-xl bg-surface-800/50 text-center">
      <Icon size={16} className={`mx-auto mb-1 ${colorClasses[color] || 'text-surface-400'}`} />
      <div className={`text-lg font-bold ${colorClasses[color] || 'text-surface-300'}`}>{value}</div>
      <div className="text-[10px] text-surface-500">{label}</div>
    </div>
  )
}

function PersonalityBar({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-surface-400">{label}</span>
        <span className="text-surface-300">{value}%</span>
      </div>
      <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
