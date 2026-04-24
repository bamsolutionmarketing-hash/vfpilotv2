// Complete Mock User System for VFPilot
// Provides full mock accounts for different roles

import { MOCK_JOURNALS, MOCK_HABITS, MOCK_STATS, MOCK_BADGES, MOCK_PREDICTIONS, MOCK_AI_CHAT, MOCK_LESSONS } from './mock-data'

// ============================================
// USER ROLES & PERMISSIONS
// ============================================

export type UserRole = 'customer' | 'admin' | 'pro' | 'newbie'

export interface MockUser {
  id: string
  email: string
  password: string  // For development login
  name: string
  role: UserRole
  avatar: string
  xp: number
  level: number
  streak: number
  longestStreak: number
  joinDate: string
  lastActive: string
  
  // Gamification
  badges: string[]
  missionsCompleted: string[]
  gamesPlayed: number
  predictionsMade: number
  predictionsWon: number
  
  // Trading stats
  totalTrades: number
  winRate: number
  profitFactor: number
  avgRR: number
  totalPnL: string
  
  // Journal stats
  journalsWritten: number
  preTrades: number
  postTrades: number
  dailyReviews: number
  planAdherence: number
  
  // Habits
  habitsCompleted: number
  habitStreak: number
  
  // AI Coach
  aiChats: number
  aiReviews: number
  lastAiReview: string
  
  // Learning
  lessonsCompleted: number
  currentLesson: number
  
  // IB Program
  ibLevel: number
  referrals: number
  commissionEarned: number
  
  // Personality
  personality: {
    archetype: string
    analytical: number
    emotional: number
    riskTolerance: number
    discipline: number
  }
  
  // Unlock status
  unlockedFeatures: string[]
  lockedFeatures: string[]
}

// ============================================
// MOCK USER: REGULAR CUSTOMER
// ============================================

export const MOCK_CUSTOMER: MockUser = {
  id: 'user-001',
  email: 'alex.trader@email.com',
  password: 'demo123',
  name: 'Alex Trader',
  role: 'customer',
  avatar: 'AT',
  xp: 2840,
  level: 7,
  streak: 12,
  longestStreak: 21,
  joinDate: '2023-12-01',
  lastActive: '2024-04-20',
  
  badges: [
    'first_journal',
    'streak_7_days',
    'streak_21_days',
    'win_5_trades',
    'prediction_top_3',
    'completed_personality_test',
    'first_lesson_read',
    '10_lessons_read',
    'habit_master_7',
    'ai_coach_user',
  ],
  missionsCompleted: ['m_journal', 'm_habits'],
  gamesPlayed: 45,
  predictionsMade: 32,
  predictionsWon: 18,
  
  totalTrades: 24,
  winRate: 54,
  profitFactor: 1.8,
  avgRR: 1.6,
  totalPnL: '+12.5R',
  
  journalsWritten: 47,
  preTrades: 18,
  postTrades: 16,
  dailyReviews: 13,
  planAdherence: 78,
  
  habitsCompleted: 312,
  habitStreak: 12,
  
  aiChats: 28,
  aiReviews: 4,
  lastAiReview: '2024-04-20',
  
  lessonsCompleted: 12,
  currentLesson: 13,
  
  ibLevel: 2,
  referrals: 3,
  commissionEarned: 125,
  
  personality: {
    archetype: 'The Strategist',
    analytical: 85,
    emotional: 45,
    riskTolerance: 70,
    discipline: 78,
  },
  
  unlockedFeatures: [
    'journal',
    'habits',
    'ai_coach',
    'learning',
    'predictions',
    'games',
    'personality_test',
    'ib_program',
  ],
  lockedFeatures: [
    'pro_analytics',
    'custom_indicators',
    'api_access',
  ],
}

// ============================================
// MOCK USER: ADMIN
// ============================================

export const MOCK_ADMIN: MockUser = {
  id: 'admin-001',
  email: 'admin@vfpilot.com',
  password: 'admin123',
  name: 'VF Admin',
  role: 'admin',
  avatar: 'AD',
  xp: 9999,
  level: 20,
  streak: 365,
  longestStreak: 365,
  joinDate: '2023-01-01',
  lastActive: '2024-04-20',
  
  badges: [
    'first_journal',
    'streak_7_days',
    'streak_21_days',
    'win_5_trades',
    'prediction_top_3',
    'completed_personality_test',
    'first_lesson_read',
    '10_lessons_read',
    '50_lessons_read',
    'habit_master_7',
    'habit_master_30',
    'ai_coach_user',
    'admin_badge',
    'founder',
  ],
  missionsCompleted: ['m_journal', 'm_habits', 'm_game', 'm_predict'],
  gamesPlayed: 156,
  predictionsMade: 89,
  predictionsWon: 67,
  
  totalTrades: 156,
  winRate: 62,
  profitFactor: 2.1,
  avgRR: 1.9,
  totalPnL: '+45.2R',
  
  journalsWritten: 312,
  preTrades: 98,
  postTrades: 87,
  dailyReviews: 127,
  planAdherence: 92,
  
  habitsCompleted: 1248,
  habitStreak: 365,
  
  aiChats: 156,
  aiReviews: 24,
  lastAiReview: '2024-04-20',
  
  lessonsCompleted: 50,
  currentLesson: 51,
  
  ibLevel: 5,
  referrals: 45,
  commissionEarned: 2500,
  
  personality: {
    archetype: 'The Architect',
    analytical: 95,
    emotional: 85,
    riskTolerance: 80,
    discipline: 95,
  },
  
  unlockedFeatures: [
    'journal',
    'habits',
    'ai_coach',
    'learning',
    'predictions',
    'games',
    'personality_test',
    'ib_program',
    'pro_analytics',
    'custom_indicators',
    'api_access',
    'admin_panel',
    'user_management',
    'analytics_dashboard',
  ],
  lockedFeatures: [],
}

// ============================================
// MOCK USER: NEWBIE (Just started)
// ============================================

export const MOCK_NEWBIE: MockUser = {
  id: 'user-002',
  email: 'newbie@email.com',
  password: 'newbie123',
  name: 'New Trader',
  role: 'newbie',
  avatar: 'NT',
  xp: 350,
  level: 2,
  streak: 3,
  longestStreak: 3,
  joinDate: '2024-04-18',
  lastActive: '2024-04-20',
  
  badges: [
    'first_journal',
    'completed_personality_test',
    'ai_coach_user',
  ],
  missionsCompleted: [],
  gamesPlayed: 2,
  predictionsMade: 0,
  predictionsWon: 0,
  
  totalTrades: 3,
  winRate: 50,
  profitFactor: 1.2,
  avgRR: 1.3,
  totalPnL: '+0.5R',
  
  journalsWritten: 5,
  preTrades: 2,
  postTrades: 2,
  dailyReviews: 1,
  planAdherence: 60,
  
  habitsCompleted: 12,
  habitStreak: 3,
  
  aiChats: 5,
  aiReviews: 1,
  lastAiReview: '2024-04-20',
  
  lessonsCompleted: 2,
  currentLesson: 3,
  
  ibLevel: 0,
  referrals: 0,
  commissionEarned: 0,
  
  personality: {
    archetype: 'The Explorer',
    analytical: 60,
    emotional: 70,
    riskTolerance: 75,
    discipline: 45,
  },
  
  unlockedFeatures: [
    'journal',
    'personality_test',
    'ai_coach',
  ],
  lockedFeatures: [
    'habits',
    'learning',
    'predictions',
    'games',
    'ib_program',
  ],
}

// ============================================
// MOCK USER: PRO TRADER
// ============================================

export const MOCK_PRO: MockUser = {
  id: 'user-003',
  email: 'pro@email.com',
  password: 'pro123',
  name: 'Pro Trader',
  role: 'pro',
  avatar: 'PT',
  xp: 7850,
  level: 12,
  streak: 89,
  longestStreak: 120,
  joinDate: '2023-08-15',
  lastActive: '2024-04-20',
  
  badges: [
    'first_journal',
    'streak_7_days',
    'streak_21_days',
    'streak_100_days',
    'win_5_trades',
    'win_20_trades',
    'prediction_top_3',
    'prediction_1st',
    'completed_personality_test',
    'first_lesson_read',
    '10_lessons_read',
    '30_lessons_read',
    'habit_master_7',
    'habit_master_30',
    'ai_coach_user',
    'risk_master',
    'emotion_master',
  ],
  missionsCompleted: ['m_journal', 'm_habits', 'm_game', 'm_predict'],
  gamesPlayed: 234,
  predictionsMade: 156,
  predictionsWon: 98,
  
  totalTrades: 312,
  winRate: 58,
  profitFactor: 2.3,
  avgRR: 1.8,
  totalPnL: '+89.4R',
  
  journalsWritten: 298,
  preTrades: 156,
  postTrades: 142,
  dailyReviews: 0,
  planAdherence: 88,
  
  habitsCompleted: 623,
  habitStreak: 89,
  
  aiChats: 89,
  aiReviews: 12,
  lastAiReview: '2024-04-19',
  
  lessonsCompleted: 35,
  currentLesson: 36,
  
  ibLevel: 4,
  referrals: 18,
  commissionEarned: 1200,
  
  personality: {
    archetype: 'The Master',
    analytical: 92,
    emotional: 88,
    riskTolerance: 75,
    discipline: 95,
  },
  
  unlockedFeatures: [
    'journal',
    'habits',
    'ai_coach',
    'learning',
    'predictions',
    'games',
    'personality_test',
    'ib_program',
    'pro_analytics',
    'custom_indicators',
  ],
  lockedFeatures: [
    'api_access',
  ],
}

// ============================================
// FEATURE UNLOCK REQUIREMENTS
// ============================================

export const FEATURE_REQUIREMENTS: Record<string, { xp?: number; level?: number; badge?: string; desc: string }> = {
  'habits': { xp: 100, level: 1, desc: 'Reach 100 XP' },
  'ai_coach': { xp: 300, level: 2, badge: 'first_journal', desc: 'Write 1 Journal + 300 XP' },
  'learning': { xp: 500, level: 3, desc: 'Reach 500 XP' },
  'predictions': { xp: 800, level: 4, desc: 'Reach 800 XP' },
  'games': { xp: 600, level: 3, desc: 'Reach 600 XP' },
  'ib_program': { xp: 1000, level: 5, desc: 'Reach 1000 XP' },
  'pro_analytics': { xp: 3000, level: 8, badge: 'streak_21_days', desc: '21-Day Streak + 3000 XP' },
}

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getMockUser(role: UserRole = 'customer'): MockUser {
  switch (role) {
    case 'admin':
      return MOCK_ADMIN
    case 'newbie':
      return MOCK_NEWBIE
    case 'pro':
      return MOCK_PRO
    case 'customer':
    default:
      return MOCK_CUSTOMER
  }
}

export function getAllMockUsers(): MockUser[] {
  return [MOCK_CUSTOMER, MOCK_ADMIN, MOCK_NEWBIE, MOCK_PRO]
}

export function canAccessFeature(user: MockUser, feature: string): boolean {
  return user.unlockedFeatures.includes(feature)
}

export function getUnlockRequirement(feature: string): string {
  const req = FEATURE_REQUIREMENTS[feature]
  return req ? req.desc : 'Contact Admin'
}

export function getNextUnlock(user: MockUser): { feature: string; requirement: string } | null {
  for (const [feature, req] of Object.entries(FEATURE_REQUIREMENTS)) {
    if (!user.unlockedFeatures.includes(feature)) {
      return { feature, requirement: req.desc }
    }
  }
  return null
}

export function calculateProgress(user: MockUser): {
  toNextLevel: number
  nextLevelXP: number
  overallProgress: number
} {
  const levelThresholds = [0, 100, 300, 600, 1000, 1500, 2200, 3000, 4000, 5500, 7500, 10000]
  const currentLevelThreshold = levelThresholds[user.level] || 0
  const nextLevelThreshold = levelThresholds[user.level + 1] || currentLevelThreshold + 2000
  
  const toNextLevel = Math.max(0, nextLevelThreshold - user.xp)
  const progressInLevel = user.xp - currentLevelThreshold
  const levelRange = nextLevelThreshold - currentLevelThreshold
  
  return {
    toNextLevel,
    nextLevelXP: nextLevelThreshold,
    overallProgress: Math.round((progressInLevel / levelRange) * 100),
  }
}
