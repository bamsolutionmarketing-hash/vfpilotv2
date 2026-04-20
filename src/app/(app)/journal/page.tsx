'use client'

import { useState } from 'react'
import Link from 'next/link'
import { TrendingUp, TrendingDown, Minus, PenLine, History, Bot, CalendarCheck, Target, Brain, Trophy, Flame, Activity, BarChart3 } from 'lucide-react'
import { computeAllMetrics, getEmotionTrend, getWinLossByWeek, getPlanAdherenceDistribution, type JournalEntry, type HabitLog } from '@/lib/trader-metrics'
import { MOCK_JOURNALS, MOCK_HABITS } from '@/lib/mock-data'
import { useMockUser } from '@/components/dev-mode'
import RadarChart, { calculateRadarScores } from '@/components/RadarChart'
import EmotionChart from '@/components/EmotionChart'
import WinLossChart from '@/components/WinLossChart'
import PlanAdherenceChart, { type PlanData } from '@/components/PlanAdherenceChart'
import JournalTimeline from '@/components/JournalTimeline'

// Convert mock journals to JournalEntry format
const sampleJournals: JournalEntry[] = MOCK_JOURNALS.map(j => ({
  type: j.type as 'pre_trade' | 'post_trade' | 'daily',
  content: j.content as Record<string, any>,
  created_at: j.createdAt,
}))

// Convert mock habits to HabitLog format - group by date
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

function KPICard({ label, value, unit, trend, icon: Icon }: {
  label: string; value: string | number; unit?: string; trend?: 'up' | 'down' | 'neutral'; icon: React.ElementType
}) {
  return (
    <div className="glass rounded-2xl p-4 md:p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-surface-400 uppercase tracking-wider">{label}</span>
        <Icon size={16} className="text-surface-500" />
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl md:text-3xl font-bold">{value}</span>
        {unit && <span className="text-sm text-surface-400 mb-1">{unit}</span>}
        {trend === 'up' && <TrendingUp size={16} className="text-emerald-400 mb-1" />}
        {trend === 'down' && <TrendingDown size={16} className="text-red-400 mb-1" />}
        {trend === 'neutral' && <Minus size={16} className="text-surface-500 mb-1" />}
      </div>
    </div>
  )
}

export default function JournalDashboard() {
  const [period, setPeriod] = useState<TimePeriod>('30d')
  const user = useMockUser()
  const metrics = computeAllMetrics(sampleJournals, sampleHabits)
  const emotionTrend = getEmotionTrend(sampleJournals)
  const winLoss = getWinLossByWeek(sampleJournals)
  const planDist = getPlanAdherenceDistribution(sampleJournals)
  const hasData = sampleJournals.length > 0

  // Plan adherence data for pie chart
  const planAdherenceData: PlanData[] = [
    { status: 'yes' as const, count: MOCK_JOURNALS.filter(j => j.planFollowed === 'yes').length, label: 'Theo kế hoạch' },
    { status: 'partial' as const, count: MOCK_JOURNALS.filter(j => j.planFollowed === 'partial').length, label: 'Một phần' },
    { status: 'no' as const, count: MOCK_JOURNALS.filter(j => j.planFollowed === 'no').length, label: 'Không theo' },
  ].filter(d => d.count > 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Bảng điều khiển Trader</h1>
          <p className="text-surface-400 text-sm">Tổng quan hiệu suất giao dịch của bạn</p>
        </div>
        {/* Time period selector */}
        <div className="flex gap-1 bg-surface-800 rounded-xl p-1">
          {(['7d', '30d', '90d', 'all'] as TimePeriod[]).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                period === p ? 'bg-emerald-500 text-white' : 'text-surface-400 hover:text-white'
              }`}
            >
              {p === 'all' ? 'Tất cả' : p}
            </button>
          ))}
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KPICard label="Tỷ lệ thắng" value={hasData ? metrics.winRate : '-'} unit="%" trend="neutral" icon={TrendingUp} />
        <KPICard label="Kế hoạch" value={hasData ? metrics.planAdherence : '-'} unit="%" trend="neutral" icon={Target} />
        <KPICard label="Cảm xúc" value={hasData ? metrics.emotionScore : '-'} unit="%" trend="neutral" icon={Brain} />
        <KPICard label="Chuỗi" value={user.streak} unit="ngày" trend="up" icon={Flame} />
        <KPICard label="Thói quen" value={hasData ? metrics.habitScore : '-'} unit="%" trend="neutral" icon={CalendarCheck} />
        <div className="glass rounded-2xl p-4 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-surface-400 uppercase tracking-wider">Xếp hạng</span>
            <Trophy size={16} className="text-surface-500" />
          </div>
          <div className={`text-3xl font-bold ${hasData ? metrics.gradeColor : 'text-surface-500'}`}>
            {hasData ? metrics.grade : '-'}
          </div>
        </div>
      </div>

      {/* Radar Chart Section - Pilot Score */}
      <div className="glass rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Radar Chart */}
          <div className="flex-shrink-0">
            <RadarChart 
              data={calculateRadarScores(user, MOCK_JOURNALS)} 
              size={280}
            />
          </div>
          
          {/* Score Details */}
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity size={20} className="text-emerald-400" />
                <h3 className="text-lg font-semibold">Điểm Pilot</h3>
              </div>
              <PilotScoreGuide />
            </div>
            <p className="text-sm text-surface-400 mb-4">
              Đánh giá hiệu suất giao dịch của bạn qua 5 chiều: Kinh nghiệm, Quản lý rủi ro, Kỷ luật, 
              Kiên nhẫn và Lợi nhuận. Pilot Score tổng hợp từ dữ liệu nhật ký và thói quen của bạn trên VFPilot.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {calculateRadarScores(user, MOCK_JOURNALS).map((item) => (
                <div key={item.label} className="text-center p-3 rounded-xl bg-surface-800/50">
                  <div className="text-lg font-bold text-emerald-400">{item.value}</div>
                  <div className="text-[10px] text-surface-400">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Emotion Trend Chart */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Brain size={16} className="text-blue-400" />
            Xu hướng cảm xúc
          </h3>
          <EmotionChart 
            data={MOCK_JOURNALS.slice(0, 12).map(j => ({
              date: j.createdAt,
              emotion: j.emotion,
              result: j.result as 'win' | 'loss' | undefined,
              symbol: j.symbol,
            }))}
            height={200}
          />
        </div>

        {/* Win/Loss Chart */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <BarChart3 size={16} className="text-emerald-400" />
            Thống kê Thắng/Thua
          </h3>
          <WinLossChart 
            data={MOCK_JOURNALS.filter(j => j.result).map(j => ({
              symbol: j.symbol || '',
              result: j.result as 'win' | 'loss',
              actualRR: parseFloat(String(j.actualRR || '0')),
              date: j.createdAt,
            }))}
            height={200}
          />
        </div>
      </div>

      {/* Plan Adherence + Recent Journals */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Plan Adherence - Pie Chart */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4 text-center">Kỷ luật theo kế hoạch</h3>
          <PlanAdherenceChart 
            data={planAdherenceData}
            size={160}
          />
        </div>

        {/* Recent Journals - Timeline View */}
        <div className="md:col-span-2 glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <History size={16} className="text-surface-400" />
            Nhật ký gần đây
          </h3>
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
            }))}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Link href="/journal/write" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors">
          <PenLine size={18} />
          Viết nhật ký
        </Link>
        <Link href="/journal/history" className="flex items-center gap-2 px-5 py-3 rounded-xl glass hover:bg-surface-800 text-white font-medium transition-colors">
          <History size={18} />
          Lịch sử
        </Link>
        <Link href="/journal/coach" className="flex items-center gap-2 px-5 py-3 rounded-xl glass hover:bg-surface-800 text-white font-medium transition-colors">
          <Bot size={18} />
          AI Coach
        </Link>
        <Link href="/journal/habits" className="flex items-center gap-2 px-5 py-3 rounded-xl glass hover:bg-surface-800 text-white font-medium transition-colors">
          <CalendarCheck size={18} />
          Thói quen
        </Link>
      </div>
    </div>
  )
}

// Help guide component for Pilot Score calculation
function PilotScoreGuide() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-6 h-6 rounded-full bg-surface-700 hover:bg-surface-600 flex items-center justify-center text-xs text-surface-400 hover:text-white transition-colors"
        title="Cách tính Pilot Score"
      >
        ?
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setIsOpen(false)}>
          <div className="glass rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-emerald-400">Cách tính Pilot Score</h4>
              <button onClick={() => setIsOpen(false)} className="text-surface-400 hover:text-white">✕</button>
            </div>
            
            <p className="text-sm text-surface-400 mb-4">
              Pilot Score đánh giá hiệu suất trading qua 5 chiều. Điểm số được tính từ dữ liệu nhật ký và thói quen của bạn.
            </p>

            <div className="space-y-4">
              <ScoreDimension
                name="Experience"
                viName="Kinh nghiệm"
                formula="journals × 2 + level × 5"
                example="47 journals + Level 7 = 94 điểm"
                source="Số nhật ký đã viết và cấp độ hiện tại"
              />
              <ScoreDimension
                name="Manage Risk"
                viName="Quản lý rủi ro"
                formula="(avg RR / 3) × 100"
                example="RR 1.6 → (1.6/3) × 100 = 53 điểm"
                source="Risk:Reward trung bình từ các lệnh"
              />
              <ScoreDimension
                name="Discipline"
                viName="Kỷ luật"
                formula="plan adherence + streak × 2"
                example="78% + 12 ngày × 2 = 102 → 100 điểm"
                source="Tỷ lệ tuân thủ kế hoạch và streak"
              />
              <ScoreDimension
                name="Patience"
                viName="Kiên nhẫn"
                formula="streak × 5"
                example="12 ngày × 5 = 60 điểm"
                source="Số ngày streak liên tiếp"
              />
              <ScoreDimension
                name="Profit"
                viName="Lợi nhuận"
                formula="win rate + PnL × 2"
                example="54% + 12.5R × 2 = 79 điểm"
                source="Tỷ lệ thắng và tổng lợi nhuận (R)"
              />
            </div>

            <div className="mt-4 pt-4 border-t border-surface-700 text-xs text-surface-500">
              <p>• Tất cả điểm được giới hạn tối đa 100</p>
              <p>• Pilot Score = Trung bình 5 chiều</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function ScoreDimension({ name, viName, formula, example, source }: {
  name: string
  viName: string
  formula: string
  example: string
  source: string
}) {
  return (
    <div className="p-3 rounded-xl bg-surface-800/50">
      <div className="flex items-center gap-2 mb-1">
        <span className="font-semibold text-emerald-400">{name}</span>
        <span className="text-xs text-surface-500">({viName})</span>
      </div>
      <div className="text-xs font-mono text-cyan-400 mb-1">{formula}</div>
      <div className="text-xs text-surface-400 mb-1">Ví dụ: {example}</div>
      <div className="text-[10px] text-surface-500">Nguồn: {source}</div>
    </div>
  )
}
