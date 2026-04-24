// Gamification System for VFPilot
// Levels, badges, XP awards, streak tracking, badge checks

export interface Level {
  level: number
  title: string
  xpRequired: number
  titleVi: string
}

export interface Badge {
  id: string
  name: string
  nameVi: string
  description: string
  icon: string
  condition: string
}

// 11 Trader Levels
export const LEVELS: Level[] = [
  { level: 1,  title: 'Novice',        xpRequired: 0,    titleVi: 'Người mới' },
  { level: 2,  title: 'Beginner',      xpRequired: 100,  titleVi: 'Tập sự' },
  { level: 3,  title: 'Apprentice',    xpRequired: 300,  titleVi: 'Học việc' },
  { level: 4,  title: 'Intermediate',  xpRequired: 600,  titleVi: 'Trung cấp' },
  { level: 5,  title: 'Competent',     xpRequired: 1000, titleVi: 'Thành thạo' },
  { level: 6,  title: 'Proficient',    xpRequired: 1500, titleVi: 'Lành nghề' },
  { level: 7,  title: 'Skilled',       xpRequired: 2200, titleVi: 'Lưu loát' },
  { level: 8,  title: 'Expert',        xpRequired: 3000, titleVi: 'Chuyên gia' },
  { level: 9,  title: 'Master',        xpRequired: 4000, titleVi: 'Bậc thầy' },
  { level: 10, title: 'Grandmaster',   xpRequired: 5500, titleVi: 'Đại sư' },
  { level: 11, title: 'Legend',         xpRequired: 7500, titleVi: 'Huyền thoại' },
]

// XP rewards for actions
export const XP_REWARDS = {
  JOURNAL_PRE: 15,
  JOURNAL_POST: 25,
  JOURNAL_DAILY: 20,
  HABIT_CHECK: 5,
  GAME_PLAY: 10,
  GAME_WIN: 25,
  PREDICTION_CORRECT: 15,
  CHALLENGE_COMPLETE: 100,
  STREAK_BONUS_7: 50,
  STREAK_BONUS_30: 200,
  TEST_COMPLETE: 30,
  TEST_RESET_COST: 1000,
} as const

export const MIN_JOURNAL_CHARS = 100

export function getJournalQuality(text: string): { length: number; percent: number; isEligible: boolean } {
  const length = text.trim().length
  const percent = Math.min(100, Math.round((length / MIN_JOURNAL_CHARS) * 100))
  return {
    length,
    percent,
    isEligible: length >= MIN_JOURNAL_CHARS
  }
}

// Get level info from XP
export function getLevelFromXP(xp: number): Level {
  let result = LEVELS[0]
  for (const level of LEVELS) {
    if (xp >= level.xpRequired) result = level
    else break
  }
  return result
}

// Get XP needed for next level
export function getXPToNextLevel(xp: number): { current: number; needed: number; percent: number } {
  const currentLevel = getLevelFromXP(xp)
  const nextLevel = LEVELS.find(l => l.level === currentLevel.level + 1)
  
  if (!nextLevel) {
    return { current: xp, needed: xp, percent: 100 }
  }
  
  const xpInLevel = xp - currentLevel.xpRequired
  const xpNeeded = nextLevel.xpRequired - currentLevel.xpRequired
  
  return {
    current: xpInLevel,
    needed: xpNeeded,
    percent: Math.min(100, Math.round((xpInLevel / xpNeeded) * 100)),
  }
}

// 20 Badges
export const BADGES: Badge[] = [
  // Journal badges
  { id: 'first_entry', name: 'First Entry', nameVi: 'Bút khởi đầu', description: 'Viết nhật ký đầu tiên', icon: '✍️', condition: 'journals >= 1' },
  { id: 'journal_10', name: 'Dedicated', nameVi: 'Chăm chỉ', description: 'Viết 10 nhật ký', icon: '📓', condition: 'journals >= 10' },
  { id: 'journal_50', name: 'Chronicler', nameVi: 'Biên niên', description: 'Viết 50 nhật ký', icon: '📜', condition: 'journals >= 50' },
  { id: 'journal_100', name: 'Historian', nameVi: 'Sử gia', description: 'Viết 100 nhật ký', icon: '📚', condition: 'journals >= 100' },
  // Streak badges
  { id: 'streak_3', name: 'Consistent', nameVi: 'Kiên trì', description: '3 ngày streak', icon: '🔥', condition: 'streak >= 3' },
  { id: 'streak_7', name: 'On Fire', nameVi: 'Cháy', description: '7 ngày streak', icon: '🔥', condition: 'streak >= 7' },
  { id: 'streak_30', name: 'Unstoppable', nameVi: 'Không dừng', description: '30 ngày streak', icon: '💥', condition: 'streak >= 30' },
  // Win rate badges
  { id: 'winrate_60', name: 'Sharp Eye', nameVi: 'Mắt sắc', description: 'Win rate >= 60%', icon: '🎯', condition: 'winRate >= 60' },
  { id: 'winrate_70', name: 'Sniper', nameVi: 'Xạ thủ', description: 'Win rate >= 70%', icon: '🎯', condition: 'winRate >= 70' },
  // Discipline badges
  { id: 'plan_80', name: 'Disciplined', nameVi: 'Kỷ luật', description: 'Plan adherence >= 80%', icon: '📏', condition: 'planAdherence >= 80' },
  { id: 'plan_95', name: 'Iron Will', nameVi: 'Ý chí sắt', description: 'Plan adherence >= 95%', icon: '🛡️', condition: 'planAdherence >= 95' },
  // Emotion badges
  { id: 'emotion_calm', name: 'Zen Master', nameVi: 'Thiền sư', description: 'Emotion score >= 80', icon: '🧘', condition: 'emotionScore >= 80' },
  // Game badges
  { id: 'game_first', name: 'Player', nameVi: 'Người chơi', description: 'Chơi game đầu tiên', icon: '🎮', condition: 'gamesPlayed >= 1' },
  { id: 'game_10', name: 'Gamer', nameVi: 'Game thủ', description: 'Chơi 10 game', icon: '🕹️', condition: 'gamesPlayed >= 10' },
  { id: 'game_50', name: 'Arcade Pro', nameVi: 'Pro Arcade', description: 'Chơi 50 game', icon: '🏆', condition: 'gamesPlayed >= 50' },
  // Prediction badges
  { id: 'predict_first', name: 'Oracle', nameVi: 'Tiên tri', description: 'Dự đoán đầu tiên', icon: '🔮', condition: 'predictions >= 1' },
  { id: 'predict_10', name: 'Seer', nameVi: 'Tiên kiến', description: '10 dự đoán đúng', icon: '🌟', condition: 'correctPredictions >= 10' },
  // Habit badges
  { id: 'habit_7', name: 'Habit Former', nameVi: 'Tạo thói quen', description: '7 ngày hoàn thành habits', icon: '📅', condition: 'habitDays >= 7' },
  { id: 'habit_30', name: 'Habit Master', nameVi: 'Bậc thầy thói quen', description: '30 ngày hoàn thành habits', icon: '💎', condition: 'habitDays >= 30' },
  // Special
  { id: 'test_complete', name: 'Self-Aware', nameVi: 'Tự nhận thức', description: 'Hoàn thành Trader Test', icon: '🧠', condition: 'testCompleted >= 1' },
]

// Check which badges a user should have based on their stats
export function checkBadges(stats: {
  journals: number
  streak: number
  winRate: number
  planAdherence: number
  emotionScore: number
  gamesPlayed: number
  predictions: number
  correctPredictions: number
  habitDays: number
  testCompleted: number
}): Badge[] {
  const evalCondition = (condition: string): boolean => {
    try {
      const vars: Record<string, number> = stats
      // Simple evaluation — replace with safer approach in production
      return new Function(...Object.keys(vars), `return ${condition}`)(...Object.values(vars))
    } catch {
      return false
    }
  }

  return BADGES.filter(b => evalCondition(b.condition))
}

// Award XP (returns new XP total and any level up)
export function awardXP(currentXP: number, amount: number): {
  newXP: number
  leveledUp: boolean
  newLevel: Level
  previousLevel: Level
} {
  const previousLevel = getLevelFromXP(currentXP)
  const newXP = currentXP + amount
  const newLevel = getLevelFromXP(newXP)
  
  return {
    newXP,
    leveledUp: newLevel.level > previousLevel.level,
    newLevel,
    previousLevel,
  }
}

// Update streak logic
export function updateStreak(
  currentStreak: number,
  lastEntryDate: string | null
): { streak: number; lastDate: string } {
  const today = new Date().toISOString().slice(0, 10)
  
  if (!lastEntryDate) {
    return { streak: 1, lastDate: today }
  }
  
  const lastDate = lastEntryDate.slice(0, 10)
  
  if (lastDate === today) {
    // Already logged today, no change
    return { streak: currentStreak, lastDate }
  }
  
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().slice(0, 10)
  
  if (lastDate === yesterdayStr) {
    // Consecutive day
    return { streak: currentStreak + 1, lastDate: today }
  }
  
  // Gap — reset streak
  return { streak: 1, lastDate: today }
}
