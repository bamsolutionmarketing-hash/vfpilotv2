'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  PenLine, 
  History, 
  Bot, 
  CalendarCheck, 
  Target, 
  Brain, 
  Trophy, 
  Flame, 
  Activity, 
  BarChart3,
  Search,
  ChevronRight,
  PieChart,
  LineChart,
  Lightbulb,
  AlertTriangle,
  Zap,
  Wallet,
  Upload
} from 'lucide-react'
import { computeAllMetrics, getEmotionTrend, getWinLossByWeek, getPlanAdherenceDistribution, type JournalEntry, type HabitLog } from '@/lib/trader-metrics'
import { MOCK_JOURNALS, MOCK_HABITS } from '@/lib/mock-data'
import { useMockUser } from '@/components/dev-mode'
import RadarChart, { calculateRadarScores } from '@/components/RadarChart'
import EmotionChart from '@/components/EmotionChart'
import WinLossChart from '@/components/WinLossChart'
import PlanAdherenceChart, { type PlanData } from '@/components/PlanAdherenceChart'
import JournalTimeline from '@/components/JournalTimeline'
import AdPlacement from '@/components/AdPlacement'

// Convert mock journals to JournalEntry format
const sampleJournals: JournalEntry[] = MOCK_JOURNALS.map(j => ({
  id: j.id,
  type: j.type as 'pre_trade' | 'post_trade' | 'daily',
  content: j.content as Record<string, any>,
  created_at: j.createdAt,
}))

// Convert mock habits to HabitLog format
const sampleHabits: HabitLog[] = [
  { date: '2024-04-20', completed: 5, total: 6 },
  { date: '2024-04-19', completed: 6, total: 6 },
  { date: '2024-04-18', completed: 4, total: 6 },
  { date: '2024-04-17', completed: 5, total: 6 },
  { date: '2024-04-16', completed: 6, total: 6 },
  { date: '2024-04-15', completed: 5, total: 6 },
  { date: '2024-04-14', completed: 3, total: 6 },
]

type TimePeriod = '7d' | '30d' | '90d' | 'all'

export default function JournalDashboard() {
  const [period, setPeriod] = useState<TimePeriod>('30d')
  const user = useMockUser()
  const metrics = computeAllMetrics(sampleJournals, sampleHabits)
  const hasData = sampleJournals.length > 0

  const planAdherenceData: PlanData[] = [
    { status: 'yes' as const, count: MOCK_JOURNALS.filter(j => j.planFollowed === 'yes').length, label: 'Followed Plan' },
    { status: 'partial' as const, count: MOCK_JOURNALS.filter(j => j.planFollowed === 'partial').length, label: 'Partial' },
    { status: 'no' as const, count: MOCK_JOURNALS.filter(j => j.planFollowed === 'no').length, label: 'No Plan' },
  ].filter(d => d.count > 0)

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
              Technical Analysis Engine Active
            </span>
          </div>
          <div className="flex items-center gap-6">
            <h1 className="text-4xl md:text-6xl j-heading">
              Operational <span className="text-blue-600">Intelligence</span>
            </h1>
            <Link 
              href="/capital" 
              className="mt-2 px-6 py-2 rounded-xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center gap-2 shadow-xl shadow-slate-900/10"
            >
              <Upload size={14} /> Systems Sync
            </Link>
          </div>
          <p className="text-slate-700 text-lg font-medium max-w-xl">
            Behavioral analysis and performance metrics derived from active trading sessions.
          </p>
        </div>

        {/* Time period selector */}
        <div className="flex p-1 bg-white rounded-full border border-slate-200 shadow-sm">
          {(['7d', '30d', '90d', 'all'] as TimePeriod[]).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-6 py-2 rounded-full text-[10px] font-bold tracking-widest transition-all uppercase ${
                period === p ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p === 'all' ? 'All-Time' : p.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard label="Precision" value={hasData ? metrics.winRate : '-'} unit="%" icon={Target} color="text-blue-600" />
        <KPICard label="Discipline" value={hasData ? metrics.planAdherence : '-'} unit="%" icon={CalendarCheck} color="text-indigo-500" />
        <KPICard label="Psychology" value={hasData ? metrics.emotionScore : '-'} unit="%" icon={Brain} color="text-purple-500" />
        <KPICard label="Momentum" value={user.streak} unit="D" icon={Flame} color="text-red-500" />
        <KPICard label="Habits" value={hasData ? metrics.habitScore : '-'} unit="%" icon={Activity} color="text-cyan-500" />
        <div className="j-card p-6 flex flex-col justify-between bg-white border-slate-100 hover:border-blue-500/30 transition-all shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Rating</span>
            <Trophy size={14} className="text-blue-700" />
          </div>
          <div className={`text-4xl j-heading ${hasData ? metrics.gradeColor : 'text-slate-200'}`}>
            {hasData ? metrics.grade : '-'}
          </div>
        </div>
      </div>

      {/* Behavioral Insights */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="j-card p-8 bg-gradient-to-br from-white to-blue-50/30 border-blue-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
            <Zap size={80} className="text-blue-700" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 text-blue-600">
              <Lightbulb size={20} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Efficiency Vector: Positive</span>
            </div>
            <div>
              <h3 className="text-2xl j-heading text-slate-900">Breakout Protocol</h3>
              <p className="text-sm text-slate-600 mt-1">Operational precision on 'Breakout' setups measured at <span className="font-bold text-blue-600">68% efficacy</span>.</p>
            </div>
            <div className="pt-4 flex gap-4">
              <div className="px-4 py-2 rounded-xl bg-white border border-blue-50 shadow-sm">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Risk Index</div>
                <div className="text-lg font-black text-slate-900">2.4R</div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-white border border-blue-50 shadow-sm">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Yield (Net)</div>
                <div className="text-lg font-black text-blue-600">+12.4R</div>
              </div>
            </div>
          </div>
        </div>

        <div className="j-card p-8 bg-gradient-to-br from-white to-red-50/30 border-red-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <AlertTriangle size={80} className="text-red-500" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <Activity size={20} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Efficiency Leak Detected</span>
            </div>
            <div>
              <h3 className="text-2xl j-heading text-slate-900">FOMO Impact</h3>
              <p className="text-sm text-slate-600 mt-1">Trading with 'FOMO' mistake tag has cost you <span className="font-bold text-red-600">-$2,400 (6.2R)</span> in unrealized losses.</p>
            </div>
            <div className="pt-4">
              <Link href="/journal/coach" className="text-[10px] font-bold text-red-600 hover:underline uppercase tracking-widest flex items-center gap-2">
                View Remediation Plan in AI Coach <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Pilot Score Radar Terminal */}
      <section className="j-card p-10 bg-white">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Radar Chart */}
          <div className="flex-shrink-0 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-inner">
            <RadarChart 
              data={calculateRadarScores(user, MOCK_JOURNALS)} 
              size={300}
              centerLabel="Perf. Grade"
              centerValue={metrics.grade}
            />
          </div>
          
          {/* Score Insights */}
          <div className="flex-1 w-full space-y-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shadow-sm">
                  <Activity size={28} />
                </div>
                <div>
                  <h3 className="text-2xl j-heading">Tactical Readiness</h3>
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">Neural Capacity Analysis</div>
                </div>
              </div>
              <PilotScoreGuide />
            </div>
            
            <p className="text-sm text-slate-700 font-medium leading-relaxed max-w-2xl">
              A multi-dimensional algorithmic rating derived from session data, behavioral logging, and protocol adherence.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {calculateRadarScores(user, MOCK_JOURNALS).map((item) => (
                <div key={item.label} className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-600/30 hover:bg-white transition-all group shadow-sm">
                  <div className="text-2xl j-heading text-blue-600 mb-2 group-hover:scale-110 transition-transform">{item.value}</div>
                  <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Analytical Charts */}
      <div className="grid md:grid-cols-2 gap-10">
        <div className="j-card space-y-8 bg-white">
          <div className="flex items-center justify-between">
            <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600 flex items-center gap-3">
              <Brain size={18} className="text-blue-600" />
              Psychological Trend
            </h3>
            <LineChart size={16} className="text-slate-400" />
          </div>
          <EmotionChart 
            data={MOCK_JOURNALS.slice(0, 12).map(j => ({
              date: j.createdAt,
              emotion: j.emotion,
              result: j.result as 'win' | 'loss' | undefined,
              symbol: j.symbol,
            }))}
            height={240}
          />
        </div>

        <div className="j-card space-y-8 bg-white">
          <div className="flex items-center justify-between">
            <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-400 flex items-center gap-3">
              <BarChart3 size={18} className="text-blue-600" />
              Tactical Performance
            </h3>
            <PieChart size={16} className="text-slate-400" />
          </div>
          <WinLossChart 
            data={MOCK_JOURNALS.filter(j => j.result).map(j => ({
              symbol: j.symbol || '',
              result: j.result as 'win' | 'loss',
              actualRR: parseFloat(String(j.actualRR || '0')),
              date: j.createdAt,
            }))}
            height={240}
          />
        </div>
      </div>

      {/* History & Compliance */}
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 j-card space-y-10 bg-white">
          <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600 text-center">Protocol Compliance</h3>
          <div className="flex justify-center">
            <PlanAdherenceChart 
              data={planAdherenceData}
              size={200}
            />
          </div>
          <div className="space-y-4">
            {planAdherenceData.map((d, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4 rounded-xl bg-slate-50 border border-slate-100 shadow-sm">
                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">{d.label}</span>
                <span className="text-xs font-bold text-slate-900">{d.count} Sessions</span>
              </div>
            ))}
          </div>

          {/* Ad Placement: Journal Sidebar */}
          <AdPlacement position="journal_sidebar" className="mt-8 mx-auto" />
        </div>

        <div className="lg:col-span-8 j-card space-y-10 bg-white border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600 flex items-center gap-3">
              <History size={18} className="text-blue-600" />
              Mission Timeline
            </h3>
            <Link href="/journal/history" className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-widest flex items-center gap-1">
              Full Archive <ChevronRight size={12} />
            </Link>
          </div>
          <JournalTimeline 
            entries={MOCK_JOURNALS.slice(0, 5).map(j => ({
              id: j.id,
              type: j.type as 'pre_trade' | 'post_trade' | 'daily_review',
              symbol: j.symbol,
              result: j.result as 'win' | 'loss' | undefined,
              actualRR: String(j.actualRR ?? '0'),
              emotion: j.emotion,
              createdAt: j.createdAt,
              planFollowed: j.planFollowed as 'yes' | 'partial' | 'no' | undefined,
              setup: (j as any).setup ?? undefined,
              tags: j.type === 'pre_trade' ? ['Breakout', 'Bullish'] : j.type === 'post_trade' ? ['FOMO'] : [],
            }))}
          />
        </div>
      </div>

      {/* Ad Placement: Journal Bottom */}
      <AdPlacement position="journal_bottom" />

      {/* Primary Actions Footer */}
      <div className="flex flex-wrap items-center justify-center gap-6 py-12 border-t border-slate-200">
        <Link href="/journal/write" className="j-btn-primary flex items-center gap-3">
          <PenLine size={18} />
          <span>New Journal Log</span>
        </Link>
        <Link href="/journal/history" className="j-btn-outline hover:border-blue-500 hover:text-blue-700 flex items-center gap-3">
          <History size={18} />
          <span>History Archive</span>
        </Link>
        <Link href="/journal/coach" className="j-btn-outline hover:border-blue-500 hover:text-blue-700 flex items-center gap-3">
          <Bot size={18} />
          <span>AI Coach Advisor</span>
        </Link>
        <Link href="/journal/habits" className="j-btn-outline hover:border-blue-500 hover:text-blue-700 flex items-center gap-3">
          <CalendarCheck size={18} />
          <span>Discipline Protocols</span>
        </Link>
        <Link href="/capital" className="j-btn-outline hover:border-blue-500 hover:text-blue-700 flex items-center gap-3">
          <Wallet size={18} />
          <span>Capital Management</span>
        </Link>
      </div>
    </main>
  )
}

function KPICard({ label, value, unit, icon: Icon, color }: { label: string; value: string | number; unit?: string; icon: any; color?: string }) {
  return (
    <div className="j-card p-6 flex flex-col justify-between bg-white border-slate-100 hover:border-blue-500/30 transition-all shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        <Icon size={14} className={color || "text-slate-300"} />
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl j-heading text-slate-900">{value}</span>
        {unit && <span className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-widest">{unit}</span>}
      </div>
    </div>
  )
}

function PilotScoreGuide() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-600/50 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all shadow-sm"
      >
        <Search size={16} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300" onClick={() => setIsOpen(false)}>
          <div className="j-card rounded-[2rem] p-10 max-w-2xl w-full max-h-[85vh] overflow-auto border-slate-100 shadow-2xl bg-white" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-10">
              <h4 className="text-2xl j-heading text-blue-600">Intelligence Manual</h4>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-900 text-xl">✕</button>
            </div>
            
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-10 leading-relaxed italic opacity-80">
              The Pilot Score is a multi-dimensional algorithmic rating derived from session data, behavioral logging, and protocol adherence.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <ScoreDimension
                name="Experience"
                formula="logs × 2 + level × 5"
                example="47 entries + Rank 7 = 94 pts"
                source="Cumulative mission logs and operational rank progress."
              />
              <ScoreDimension
                name="Risk Mgmt"
                formula="(avg RR / 3) × 100"
                example="RR 1.6 → (1.6/3) × 100 = 53 pts"
                source="Average Risk-to-Reward ratio across active sessions."
              />
              <ScoreDimension
                name="Discipline"
                formula="adherence % + streak × 2"
                example="78% + 12 days × 2 = 100 pts"
                source="Protocol compliance rating and streak momentum tracking."
              />
              <ScoreDimension
                name="Patience"
                formula="streak × 5"
                example="12 days × 5 = 60 pts"
                source="Consecutive operational streak days in active journaling."
              />
              <ScoreDimension
                name="Efficiency"
                formula="win % + PnL × 2"
                example="54% + 12.5R × 2 = 79 pts"
                source="Precision rating and net capital yield (R) across journals."
              />
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100 text-[9px] font-bold text-slate-400 uppercase tracking-widest space-y-2">
              <p>• ALL DIMENSIONS ARE CAPPED AT 100 TACTICAL POINTS</p>
              <p>• PILOT SCORE = ARITHMETIC MEAN OF ALL 5 VECTORS</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function ScoreDimension({ name, formula, example, source }: {
  name: string
  formula: string
  example: string
  source: string
}) {
  return (
    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-bold text-blue-600 uppercase tracking-tighter text-lg italic">{name}</span>
      </div>
      <div className="text-[11px] font-bold text-blue-600 mb-2 font-mono tracking-wider">{formula}</div>
      <div className="text-[10px] text-slate-400 mb-4 opacity-80">Ex: {example}</div>
      <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest pt-3 border-t border-white/5">Source: {source}</div>
    </div>
  )
}
