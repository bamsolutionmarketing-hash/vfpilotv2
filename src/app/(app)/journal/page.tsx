'use client'

import { useState } from 'react'
import Link from 'next/link'
import { TrendingUp, TrendingDown, Minus, PenLine, History, Bot, CalendarCheck, Target, Brain, Trophy, Flame } from 'lucide-react'
import { computeAllMetrics, getEmotionTrend, getWinLossByWeek, getPlanAdherenceDistribution, type JournalEntry, type HabitLog } from '@/lib/trader-metrics'

// Sample data for development — will be replaced with real DB data
const sampleJournals: JournalEntry[] = []
const sampleHabits: HabitLog[] = []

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
  const metrics = computeAllMetrics(sampleJournals, sampleHabits)
  const emotionTrend = getEmotionTrend(sampleJournals)
  const winLoss = getWinLossByWeek(sampleJournals)
  const planDist = getPlanAdherenceDistribution(sampleJournals)
  const hasData = sampleJournals.length > 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Trader Dashboard</h1>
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
        <KPICard label="Win Rate" value={hasData ? metrics.winRate : '-'} unit="%" trend="neutral" icon={TrendingUp} />
        <KPICard label="Plan" value={hasData ? metrics.planAdherence : '-'} unit="%" trend="neutral" icon={Target} />
        <KPICard label="Emotion" value={hasData ? metrics.emotionScore : '-'} unit="%" trend="neutral" icon={Brain} />
        <KPICard label="Streak" value={0} unit="ngày" trend="neutral" icon={Flame} />
        <KPICard label="Habits" value={hasData ? metrics.habitScore : '-'} unit="%" trend="neutral" icon={CalendarCheck} />
        <div className="glass rounded-2xl p-4 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-surface-400 uppercase tracking-wider">Grade</span>
            <Trophy size={16} className="text-surface-500" />
          </div>
          <div className={`text-3xl font-bold ${hasData ? metrics.gradeColor : 'text-surface-500'}`}>
            {hasData ? metrics.grade : '-'}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Emotion Trend */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4">Xu hướng cảm xúc</h3>
          {hasData && emotionTrend.length > 0 ? (
            <div className="h-40 flex items-center justify-center text-surface-500 text-sm">
              Chart placeholder — Recharts AreaChart
            </div>
          ) : (
            <div className="h-40 flex items-center justify-center text-surface-500 text-sm">
              Viết nhật ký để xem xu hướng cảm xúc
            </div>
          )}
        </div>

        {/* Win/Loss Bar */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4">Win / Loss theo tuần</h3>
          {hasData && winLoss.length > 0 ? (
            <div className="h-40 flex items-center justify-center text-surface-500 text-sm">
              Chart placeholder — Recharts BarChart
            </div>
          ) : (
            <div className="h-40 flex items-center justify-center text-surface-500 text-sm">
              Ghi post-trade để xem thống kê win/loss
            </div>
          )}
        </div>
      </div>

      {/* Plan Adherence Donut + Recent Activity */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Plan Adherence */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4">Kỷ luật theo kế hoạch</h3>
          {hasData ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-surface-400">Theo kế hoạch</span>
                <span className="text-sm font-medium text-emerald-400">{planDist.yes}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-surface-400">Một phần</span>
                <span className="text-sm font-medium text-amber-400">{planDist.partial}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-surface-400">Không theo</span>
                <span className="text-sm font-medium text-red-400">{planDist.no}</span>
              </div>
            </div>
          ) : (
            <div className="h-24 flex items-center justify-center text-surface-500 text-sm">
              Chưa có dữ liệu
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="md:col-span-2 glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4">Hoạt động gần đây</h3>
          {hasData ? (
            <div className="space-y-2 text-sm text-surface-400">
              <p>Activity feed will show here</p>
            </div>
          ) : (
            <div className="h-24 flex items-center justify-center text-surface-500 text-sm">
              Bắt đầu viết nhật ký để xem hoạt động
            </div>
          )}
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
