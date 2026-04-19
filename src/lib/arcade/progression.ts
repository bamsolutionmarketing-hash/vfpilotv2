// ── Arcade Progression Engine — XP, Daily Cap, Game Records ─────────────────────

// Note: XP awarding would integrate with gamification.ts or API

export interface GameScore {
  userId: string
  slug: string
  score: number
  total: number
  maxXP: number
  accuracy: number // 0-100
  timestamp: number
}

// ── Daily XP Cap ───────────────────────────────────────────────────────────────
const DAILY_XP_CAP = 50

interface DailyRecord {
  date: string
  totalXP: number
  games: GameScore[]
}

// ── Local Storage Keys ───────────────────────────────────────────────────────
const STORAGE_KEY = 'vf_game_scores'
const GAMES_PLAYED_KEY = 'vf_games_played'

function getToday(): string {
  return new Date().toISOString().split('T')[0]!
}

function getAllScores(): GameScore[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function saveScores(scores: GameScore[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores))
}

function getGamesPlayed(): number {
  try {
    return parseInt(localStorage.getItem(GAMES_PLAYED_KEY) || '0')
  } catch {
    return 0
  }
}

function incrementGamesPlayed(): void {
  localStorage.setItem(GAMES_PLAYED_KEY, String(getGamesPlayed() + 1))
}

// ── Get Today's Total XP ──────────────────────────────────────────────────────
export function getTodayXP(): number {
  const today = getToday()
  const scores = getAllScores()
  return scores
    .filter(s => new Date(s.timestamp).toISOString().startsWith(today))
    .reduce((sum, s) => sum + calculateGameXP(s.score, s.total, s.maxXP), 0)
}

// ── Calculate XP for a Game ─────────────────────────────────────────────────
export function calculateGameXP(score: number, total: number, maxXP: number): number {
  if (total === 0) return 0
  const ratio = score / total
  return Math.max(0, Math.min(maxXP, Math.round(ratio * maxXP)))
}

// ── Check if Adding Would Exceed Cap ───────────────────────────────────────────
export function wouldExceedCap(additionalXP: number): boolean {
  return getTodayXP() + additionalXP > DAILY_XP_CAP
}

// ── Get Remaining XP for Today ────────────────────────────────────────────────
export function getRemainingXP(): number {
  return Math.max(0, DAILY_XP_CAP - getTodayXP())
}

// ── Record Game Score ───────────────────────────────────────────────────────
export function recordGameScore(
  userId: string,
  slug: string,
  score: number,
  total: number,
  maxXP: number,
  accuracy: number = 0
): { recorded: boolean; xpEarned: number; capped: boolean } {
  const calculatedXP = calculateGameXP(score, total, maxXP)
  const remaining = getRemainingXP()
  const actualXP = Math.min(calculatedXP, remaining)
  const capped = calculatedXP > remaining
  
  // Always record the score even if XP capped
  const gameScore: GameScore = {
    userId,
    slug,
    score,
    total,
    maxXP,
    accuracy,
    timestamp: Date.now(),
  }
  
  const scores = getAllScores()
  scores.push(gameScore)
  saveScores(scores)
  
  // Increment games played
  incrementGamesPlayed()
  
  // Award XP if there's any remaining
  // Note: actual XP award would call API with userId, source, and description
  // awardXP(amount) from gamification.ts expects just the amount

  
  return {
    recorded: true,
    xpEarned: actualXP,
    capped,
  }
}

// ── Get User Stats ─────────────────────────────────────────────────────────────
export function getUserStats(userId: string): {
  totalGames: number
  totalXP: number
  todayXP: number
  averageAccuracy: number
  favoriteGame: string | null
} {
  const scores = getAllScores()
  const userScores = scores.filter(s => s.userId === userId)
  
  if (userScores.length === 0) {
    return {
      totalGames: 0,
      totalXP: 0,
      todayXP: getTodayXP(),
      averageAccuracy: 0,
      favoriteGame: null,
    }
  }
  
  const totalXP = userScores.reduce((sum, s) => sum + calculateGameXP(s.score, s.total, s.maxXP), 0)
  const avgAccuracy = userScores.reduce((sum, s) => sum + s.accuracy, 0) / userScores.length
  
  // Find favorite game by frequency
  const gameCounts = userScores.reduce((acc, s) => {
    acc[s.slug] = (acc[s.slug] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  const favoriteGame = Object.entries(gameCounts)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || null
  
  return {
    totalGames: userScores.length,
    totalXP,
    todayXP: getTodayXP(),
    averageAccuracy: Math.round(avgAccuracy),
    favoriteGame,
  }
}

// ── Get High Score for Game ────────────────────────────────────────────────────
export function getHighScore(userId: string, slug: string): { score: number; total: number; accuracy: number } | null {
  const scores = getAllScores()
  const gameScores = scores.filter(s => s.userId === userId && s.slug === slug)
  
  if (gameScores.length === 0) return null
  
  const best = gameScores.reduce((max, s) => s.score > max.score ? s : max, gameScores[0])
  return {
    score: best.score,
    total: best.total,
    accuracy: best.accuracy,
  }
}

// ── Get Leaderboard (All Users) ─────────────────────────────────────────────────
export function getLeaderboard(slug?: string): Array<{ userId: string; totalScore: number; games: number }> {
  const scores = getAllScores()
  const filtered = slug ? scores.filter(s => s.slug === slug) : scores
  
  const byUser = filtered.reduce((acc, s) => {
    if (!acc[s.userId]) {
      acc[s.userId] = { totalScore: 0, games: 0 }
    }
    acc[s.userId].totalScore += calculateGameXP(s.score, s.total, s.maxXP)
    acc[s.userId].games++
    return acc
  }, {} as Record<string, { totalScore: number; games: number }>)
  
  return Object.entries(byUser)
    .map(([userId, stats]) => ({ userId, ...stats }))
    .sort((a, b) => b.totalScore - a.totalScore)
}

// ── Clear Game Data (for testing) ──────────────────────────────────────────────
export function clearGameData(): void {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(GAMES_PLAYED_KEY)
}
