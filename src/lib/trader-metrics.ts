// Trader Metrics Calculator for VFPilot
// Computes win rate, plan adherence, emotion score, habit score, and trader grade

export interface JournalEntry {
  id: string
  type: 'pre_trade' | 'post_trade' | 'daily'
  symbol?: string
  direction?: 'LONG' | 'SHORT'
  result?: 'win' | 'loss' | 'be'
  emotion?: string
  confidence?: number // 1-5
  setup_tags?: string[]
  mistake_tags?: string[]
  plan_followed?: 'yes' | 'partial' | 'no'
  content: Record<string, any>
  created_at: string
}

export interface HabitLog {
  date: string
  completed: number
  total: number
}

export interface TraderMetrics {
  winRate: number        // 0-100
  planAdherence: number  // 0-100
  emotionScore: number   // 0-100
  journalCount: number   // raw count
  habitScore: number     // 0-100
  grade: string          // A+ to F
  gradeColor: string     // tailwind color class
}

// Emotion emoji → numeric value (1=worst, 6=best)
const EMOTION_MAP: Record<string, number> = {
  '😤': 1,
  '😰': 2,
  '😐': 3,
  '😊': 4,
  '😎': 5,
  '🔥': 6,
}

// Win Rate: count result='win' / total post_trade entries
export function calcWinRate(journals: JournalEntry[]): number {
  const postTrades = journals.filter(j => j.type === 'post_trade')
  if (postTrades.length === 0) return 0

  const wins = postTrades.filter(j => j.content?.result === 'win').length
  return Math.round((wins / postTrades.length) * 100)
}

// Plan Adherence: yes=100%, partial=50%, no=0%, average
export function calcPlanAdherence(journals: JournalEntry[]): number {
  const postTrades = journals.filter(j => j.type === 'post_trade' && j.content?.plan_followed)
  if (postTrades.length === 0) return 0

  const scores = postTrades.map(j => {
    const val = j.content.plan_followed
    if (val === 'yes') return 100
    if (val === 'partial') return 50
    return 0
  })

  return Math.round(scores.reduce((a: number, b: number) => a + b, 0) / scores.length)
}

// Emotion Score: map emoji→1-6, normalize to 0-100, compute avg
export function calcEmotionScore(journals: JournalEntry[]): number {
  const withEmotion = journals.filter(j => j.content?.emotion && EMOTION_MAP[j.content.emotion])
  if (withEmotion.length === 0) return 0

  const values = withEmotion.map(j => EMOTION_MAP[j.content.emotion])
  const avg = values.reduce((a, b) => a + b, 0) / values.length

  // Normalize 1-6 → 0-100
  return Math.round(((avg - 1) / 5) * 100)
}

// Habit Score: % completed this week
export function calcHabitScore(habitLogs: HabitLog[]): number {
  if (habitLogs.length === 0) return 0

  const totalCompleted = habitLogs.reduce((a, h) => a + h.completed, 0)
  const totalPossible = habitLogs.reduce((a, h) => a + h.total, 0)

  if (totalPossible === 0) return 0
  return Math.round((totalCompleted / totalPossible) * 100)
}

// Journal Score: normalize entry count to 0-100
// 0 entries=0, 5=50, 10+=100 (capped)
export function calcJournalScore(count: number): number {
  if (count <= 0) return 0
  return Math.min(100, Math.round((count / 10) * 100))
}

// Trader Grade: weighted formula → A+ to F
// WR×0.2 + Plan×0.25 + Emotion×0.15 + Journal×0.2 + Habit×0.2
export function calcTraderGrade(
  winRate: number,
  planAdherence: number,
  emotionScore: number,
  journalScore: number,
  habitScore: number
): { grade: string; color: string } {
  const weighted =
    winRate * 0.2 +
    planAdherence * 0.25 +
    emotionScore * 0.15 +
    journalScore * 0.2 +
    habitScore * 0.2

  if (weighted >= 90) return { grade: 'A+', color: 'text-emerald-400' }
  if (weighted >= 80) return { grade: 'A', color: 'text-emerald-400' }
  if (weighted >= 70) return { grade: 'B+', color: 'text-cyan-400' }
  if (weighted >= 60) return { grade: 'B', color: 'text-cyan-400' }
  if (weighted >= 50) return { grade: 'C+', color: 'text-amber-400' }
  if (weighted >= 40) return { grade: 'C', color: 'text-amber-400' }
  if (weighted >= 30) return { grade: 'D', color: 'text-orange-400' }
  return { grade: 'F', color: 'text-red-400' }
}

// Compute all metrics at once
export function computeAllMetrics(
  journals: JournalEntry[],
  habitLogs: HabitLog[]
): TraderMetrics {
  const winRate = calcWinRate(journals)
  const planAdherence = calcPlanAdherence(journals)
  const emotionScore = calcEmotionScore(journals)
  const journalScore = calcJournalScore(journals.length)
  const habitScore = calcHabitScore(habitLogs)
  const { grade, color } = calcTraderGrade(
    winRate,
    planAdherence,
    emotionScore,
    journalScore,
    habitScore
  )

  return {
    winRate,
    planAdherence,
    emotionScore,
    journalCount: journals.length,
    habitScore,
    grade,
    gradeColor: color,
  }
}

// Get emotion trend data for charts (last N days)
export function getEmotionTrend(journals: JournalEntry[], days: number = 30): { date: string; score: number }[] {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)

  return journals
    .filter(j => j.content?.emotion && EMOTION_MAP[j.content.emotion])
    .filter(j => new Date(j.created_at) >= cutoff)
    .map(j => ({
      date: j.created_at.slice(0, 10),
      score: ((EMOTION_MAP[j.content.emotion] - 1) / 5) * 100,
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

// Get win/loss data per week (last N weeks)
export function getWinLossByWeek(journals: JournalEntry[], weeks: number = 12): { week: string; wins: number; losses: number; winRate: number }[] {
  const postTrades = journals.filter(j => j.type === 'post_trade')
  const weekMap = new Map<string, { wins: number; losses: number }>()

  postTrades.forEach(j => {
    const date = new Date(j.created_at)
    const weekStart = new Date(date)
    weekStart.setDate(date.getDate() - date.getDay())
    const key = weekStart.toISOString().slice(0, 10)

    if (!weekMap.has(key)) weekMap.set(key, { wins: 0, losses: 0 })
    const entry = weekMap.get(key)!
    if (j.content?.result === 'win') entry.wins++
    else entry.losses++
  })

  return Array.from(weekMap.entries())
    .slice(-weeks)
    .map(([week, { wins, losses }]) => ({
      week,
      wins,
      losses,
      winRate: wins + losses > 0 ? Math.round((wins / (wins + losses)) * 100) : 0,
    }))
}

// Get plan adherence distribution
export function getPlanAdherenceDistribution(journals: JournalEntry[]): { yes: number; partial: number; no: number } {
  const postTrades = journals.filter(j => j.type === 'post_trade' && j.content?.plan_followed)

  return {
    yes: postTrades.filter(j => j.content.plan_followed === 'yes').length,
    partial: postTrades.filter(j => j.content.plan_followed === 'partial').length,
    no: postTrades.filter(j => j.content.plan_followed === 'no').length,
  }
}
