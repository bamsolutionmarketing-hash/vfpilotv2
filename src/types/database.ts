// TypeScript Types for VFPilot Database
// Generated from DATABASE_SCHEMA.md

// ============================================
// AUTH
// ============================================

export interface UserProfile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  role: 'user' | 'admin';
  personality: PersonalityData | null;
  preferred_board: 'journal' | 'arcade';
  notification_email: boolean;
  created_at: string;
  updated_at: string;
}

export interface PersonalityData {
  archetype: string;
  scores: {
    analytical: number;
    emotional: number;
    risk_tolerance: number;
    discipline: number;
  };
  date: string;
}

// ============================================
// JOURNAL
// ============================================

export type JournalType = 'pre_trade' | 'post_trade' | 'daily_review';
export type Emotion = 'frustrated' | 'anxious' | 'neutral' | 'confident' | 'in_the_zone' | 'on_fire';
export type Direction = 'LONG' | 'SHORT';
export type TradeResult = 'win' | 'loss' | 'breakeven';
export type PlanFollowed = 'yes' | 'partial' | 'no';

export interface Journal {
  id: string;
  user_id: string;
  type: JournalType;
  emotion: Emotion | null;
  content: JournalContent;
  symbol: string | null;
  direction: Direction | null;
  entry_price: number | null;
  sl_price: number | null;
  tp_price: number | null;
  rr_ratio: number | null;
  close_price: number | null;
  actual_rr: number | null;
  result: TradeResult | null;
  plan_followed: PlanFollowed | null;
  tags: string[] | null;
  created_at: string;
}

export interface PreTradeContent {
  thesis: string;
  invalidation: string;
  fits_rules: boolean;
}

export interface PostTradeContent {
  went_well: string;
  would_change: string;
  lesson: string;
}

export interface DailyReviewContent {
  markets: string;
  setups: string;
  trades_vs_missed: string;
  tomorrow_focus: string;
}

export type JournalContent = PreTradeContent | PostTradeContent | DailyReviewContent;

export interface CoachInsightLog {
  id: string;
  user_id: string;
  insight_id: string;
  shown_at: string;
  dismissed_at: string | null;
  snoozed_until: string | null;
}

// ============================================
// AI COACH
// ============================================

export interface AIConversation {
  id: string;
  user_id: string;
  role: 'user' | 'assistant';
  content: string;
  tab: 'chat' | 'emotion' | 'quick_ask' | null;
  created_at: string;
}

export interface AIReview {
  id: string;
  user_id: string;
  review_type: 'weekly' | 'monthly';
  period_start: string;
  period_end: string;
  content: string;
  metrics: ReviewMetrics | null;
  generated_at: string;
}

export interface ReviewMetrics {
  win_rate: number;
  plan_adherence: number;
  emotion_avg: number;
  grade: string;
}

// ============================================
// HABITS
// ============================================

export interface HabitsLog {
  id: string;
  user_id: string;
  habit_id: string;
  completed_date: string;
  created_at: string;
}

export interface HabitChallenge {
  id: string;
  user_id: string;
  challenge_id: string;
  started_at: string | null;
  completed_at: string | null;
  days_completed: number;
}

// ============================================
// GAMIFICATION
// ============================================

export interface GamificationState {
  user_id: string;
  xp: number;
  level: number;
  streak: number;
  longest_streak: number;
  last_activity_at: string | null;
  games_played: number;
  predictions_made: number;
}

export interface XPEvent {
  id: string;
  user_id: string;
  event_type: string;
  xp_amount: number;
  source: 'journal' | 'arcade' | null;
  earned_at: string;
}

export interface BadgeAward {
  user_id: string;
  badge_id: string;
  awarded_at: string;
}

export interface MissionCompletion {
  user_id: string;
  mission_id: 'm_journal' | 'm_habits' | 'm_game' | 'm_predict';
  completed_date: string;
  xp_earned: number | null;
}

// ============================================
// ARCADE
// ============================================

export type PredictionSymbol = 'BTCUSDT' | 'ETHUSDT' | 'XAUUSD' | 'EURUSD' | 'USDJPY' | 'SPX500';

export interface CommunityPrediction {
  id: string;
  user_id: string;
  symbol: PredictionSymbol;
  prediction_date: string;
  predicted_price: number;
  reasoning: string | null;
  actual_price: number | null;
  accuracy: number | null;
  rank: number | null;
  xp_earned: number | null;
  created_at: string;
}

export interface LeaderboardCache {
  id: string;
  board_type: 'predictions' | 'games' | 'overall';
  period: 'daily' | 'weekly' | 'monthly' | 'alltime';
  period_start: string;
  rankings: LeaderboardEntry[];
  generated_at: string;
}

export interface LeaderboardEntry {
  user_id: string;
  rank: number;
  score: number;
  name: string;
}

export interface GameScore {
  id: string;
  user_id: string;
  game_slug: string;
  score: number;
  total: number;
  xp_earned: number | null;
  played_at: string;
}

// ============================================
// CONTENT
// ============================================

export type ArticleCategory = 'psychology' | 'risk' | 'charts' | 'structure' | 'discipline';
export type ArticleDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface LearningArticle {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  category: ArticleCategory | null;
  difficulty: ArticleDifficulty | null;
  reading_time: number | null;
  display_order: number;
  is_published: boolean;
  created_at: string;
}

export interface SiteSetting {
  key: string;
  value: unknown;
  updated_at: string;
}

// ============================================
// IB PROGRAMS
// ============================================

export interface IBProgram {
  id: string;
  broker_name: string;
  slug: string;
  logo_url: string | null;
  description: string | null;
  base_referral_url: string | null;
  commission_type: 'cpa' | 'revenue_share' | 'hybrid' | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export interface IBTier {
  id: string;
  program_id: string;
  tier_name: string;
  min_level: number;
  commission_rate: string | null;
  referral_url: string | null;
  benefits: string[] | null;
  display_order: number;
}

export interface UserIBUnlock {
  id: string;
  user_id: string;
  tier_id: string;
  unlocked_at: string;
  notified: boolean;
}

// ============================================
// REWARDS
// ============================================

export type RewardType = 'ea_license' | 'broker_bonus' | 'vfpilot_pro' | 'cash' | 'badge' | 'xp_boost';

export interface Reward {
  id: string;
  name: string;
  description: string | null;
  reward_type: RewardType | null;
  value: unknown;
  image_url: string | null;
  source: 'journal' | 'arcade' | 'both' | null;
  unlock_condition: unknown;
  is_active: boolean;
  created_at: string;
}

export interface RewardSchedule {
  id: string;
  reward_id: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  target: 'top_1' | 'top_3' | 'top_10' | 'all_participants';
  board: 'predictions' | 'games' | 'overall' | 'journal' | null;
  starts_at: string | null;
  ends_at: string | null;
  is_active: boolean;
  last_distributed_at: string | null;
}

export interface UserReward {
  id: string;
  user_id: string;
  reward_id: string;
  schedule_id: string | null;
  status: 'earned' | 'claimed' | 'expired';
  earned_at: string;
  claimed_at: string | null;
  period_label: string | null;
  metadata: unknown;
}

// ============================================
// BANNERS
// ============================================

export type BannerPosition = 
  | 'board_selection' 
  | 'journal_sidebar' 
  | 'journal_bottom' 
  | 'arcade_home' 
  | 'game_results' 
  | 'ticker_below' 
  | 'leaderboard_top';

export interface Banner {
  id: string;
  title: string;
  image_url: string;
  target_url: string | null;
  broker_program_id: string | null;
  is_active: boolean;
  created_at: string;
}

export interface BannerPlacement {
  id: string;
  banner_id: string;
  position: BannerPosition;
  start_date: string | null;
  end_date: string | null;
  is_active: boolean;
  impressions: number;
  clicks: number;
}
