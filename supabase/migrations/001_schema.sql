-- VFPilot v2 Database Schema
-- Local-first SQLite compatible version
-- Run: sqlite3 vfpilot.db < 001_schema.sql

-- Enable foreign keys
PRAGMA foreign_keys = ON;

-- ============================================
-- 1. AUTH
-- ============================================

CREATE TABLE user_profiles (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL DEFAULT 'Trader',
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  personality TEXT, -- JSON: { archetype, scores, date }
  preferred_board TEXT NOT NULL DEFAULT 'journal' CHECK (preferred_board IN ('journal', 'arcade')),
  notification_email INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ============================================
-- 2. JOURNAL
-- ============================================

CREATE TABLE journals (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('pre_trade', 'post_trade', 'daily_review')),
  emotion TEXT CHECK (emotion IN ('frustrated', 'anxious', 'neutral', 'confident', 'in_the_zone', 'on_fire')),
  content TEXT NOT NULL, -- JSONB equivalent
  symbol TEXT,
  direction TEXT CHECK (direction IN ('LONG', 'SHORT')),
  entry_price REAL,
  sl_price REAL,
  tp_price REAL,
  rr_ratio REAL,
  close_price REAL,
  actual_rr REAL,
  result TEXT CHECK (result IN ('win', 'loss', 'breakeven')),
  plan_followed TEXT CHECK (plan_followed IN ('yes', 'partial', 'no')),
  tags TEXT, -- JSON array
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE coach_insights_log (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  insight_id TEXT NOT NULL,
  shown_at TEXT NOT NULL DEFAULT (datetime('now')),
  dismissed_at TEXT,
  snoozed_until TEXT
);

-- ============================================
-- 3. AI COACH
-- ============================================

CREATE TABLE ai_conversations (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  tab TEXT CHECK (tab IN ('chat', 'emotion', 'quick_ask')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE ai_reviews (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  review_type TEXT CHECK (review_type IN ('weekly', 'monthly')),
  period_start TEXT NOT NULL,
  period_end TEXT NOT NULL,
  content TEXT NOT NULL,
  metrics TEXT, -- JSON: { win_rate, plan_adherence, emotion_avg, grade }
  generated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, review_type, period_start)
);

-- ============================================
-- 4. HABITS
-- ============================================

CREATE TABLE habits_log (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  habit_id TEXT NOT NULL,
  completed_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, habit_id, completed_date)
);

CREATE TABLE habit_challenges (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  challenge_id TEXT NOT NULL,
  started_at TEXT,
  completed_at TEXT,
  days_completed INTEGER NOT NULL DEFAULT 0
);

-- ============================================
-- 5. GAMIFICATION
-- ============================================

CREATE TABLE gamification_state (
  user_id TEXT PRIMARY KEY REFERENCES user_profiles(id) ON DELETE CASCADE,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  last_activity_at TEXT,
  games_played INTEGER NOT NULL DEFAULT 0,
  predictions_made INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE xp_events (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  xp_amount INTEGER NOT NULL,
  source TEXT CHECK (source IN ('journal', 'arcade')),
  earned_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE badge_awards (
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL,
  awarded_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, badge_id)
);

CREATE TABLE mission_completions (
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  mission_id TEXT NOT NULL CHECK (mission_id IN ('m_journal', 'm_habits', 'm_game', 'm_predict')),
  completed_date TEXT NOT NULL,
  xp_earned INTEGER,
  PRIMARY KEY (user_id, mission_id, completed_date)
);

-- ============================================
-- 6. ARCADE
-- ============================================

CREATE TABLE community_predictions (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  symbol TEXT NOT NULL CHECK (symbol IN ('BTCUSDT', 'ETHUSDT', 'XAUUSD', 'EURUSD', 'USDJPY', 'SPX500')),
  prediction_date TEXT NOT NULL,
  predicted_price REAL NOT NULL,
  reasoning TEXT,
  actual_price REAL,
  accuracy REAL,
  rank INTEGER,
  xp_earned INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, symbol, prediction_date)
);

CREATE TABLE leaderboard_cache (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  board_type TEXT NOT NULL CHECK (board_type IN ('predictions', 'games', 'overall')),
  period TEXT NOT NULL CHECK (period IN ('daily', 'weekly', 'monthly', 'alltime')),
  period_start TEXT NOT NULL,
  rankings TEXT NOT NULL, -- JSON array
  generated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE game_scores (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  game_slug TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  xp_earned INTEGER,
  played_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ============================================
-- 7. CONTENT
-- ============================================

CREATE TABLE learning_articles (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  category TEXT CHECK (category IN ('psychology', 'risk', 'charts', 'structure', 'discipline')),
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  reading_time INTEGER,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE site_settings (
  key TEXT PRIMARY KEY,
  value TEXT, -- JSON
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ============================================
-- 8. IB PROGRAMS
-- ============================================

CREATE TABLE ib_programs (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  broker_name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  description TEXT,
  base_referral_url TEXT,
  commission_type TEXT CHECK (commission_type IN ('cpa', 'revenue_share', 'hybrid')),
  is_active INTEGER NOT NULL DEFAULT 1,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE ib_tiers (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  program_id TEXT NOT NULL REFERENCES ib_programs(id) ON DELETE CASCADE,
  tier_name TEXT NOT NULL,
  min_level INTEGER NOT NULL,
  commission_rate TEXT,
  referral_url TEXT,
  benefits TEXT, -- JSON array
  display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE user_ib_unlocks (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  tier_id TEXT NOT NULL REFERENCES ib_tiers(id) ON DELETE CASCADE,
  unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
  notified INTEGER NOT NULL DEFAULT 0,
  UNIQUE(user_id, tier_id)
);

-- ============================================
-- 9. REWARDS
-- ============================================

CREATE TABLE rewards (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  name TEXT NOT NULL,
  description TEXT,
  reward_type TEXT CHECK (reward_type IN ('ea_license', 'broker_bonus', 'vfpilot_pro', 'cash', 'badge', 'xp_boost')),
  value TEXT, -- JSON
  image_url TEXT,
  source TEXT CHECK (source IN ('journal', 'arcade', 'both')),
  unlock_condition TEXT, -- JSON
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE reward_schedules (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  reward_id TEXT NOT NULL REFERENCES rewards(id) ON DELETE CASCADE,
  frequency TEXT NOT NULL CHECK (frequency IN ('daily', 'weekly', 'monthly')),
  target TEXT NOT NULL CHECK (target IN ('top_1', 'top_3', 'top_10', 'all_participants')),
  board TEXT CHECK (board IN ('predictions', 'games', 'overall', 'journal')),
  starts_at TEXT,
  ends_at TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  last_distributed_at TEXT
);

CREATE TABLE user_rewards (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  reward_id TEXT NOT NULL REFERENCES rewards(id) ON DELETE CASCADE,
  schedule_id TEXT REFERENCES reward_schedules(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'earned' CHECK (status IN ('earned', 'claimed', 'expired')),
  earned_at TEXT NOT NULL DEFAULT (datetime('now')),
  claimed_at TEXT,
  period_label TEXT,
  metadata TEXT -- JSON
);

-- ============================================
-- 10. BANNERS
-- ============================================

CREATE TABLE banners (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  target_url TEXT,
  broker_program_id TEXT REFERENCES ib_programs(id) ON DELETE SET NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE banner_placements (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  banner_id TEXT NOT NULL REFERENCES banners(id) ON DELETE CASCADE,
  position TEXT NOT NULL CHECK (position IN (
    'board_selection', 'journal_sidebar', 'journal_bottom', 
    'arcade_home', 'game_results', 'ticker_below', 'leaderboard_top'
  )),
  start_date TEXT,
  end_date TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  impressions INTEGER NOT NULL DEFAULT 0,
  clicks INTEGER NOT NULL DEFAULT 0
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_journals_user_date ON journals(user_id, created_at DESC);
CREATE INDEX idx_habits_user_date ON habits_log(user_id, completed_date);
CREATE INDEX idx_xp_user_date ON xp_events(user_id, earned_at DESC);
CREATE INDEX idx_predictions_date ON community_predictions(prediction_date, symbol);
CREATE INDEX idx_predictions_user ON community_predictions(user_id);
CREATE INDEX idx_game_scores_user ON game_scores(user_id, played_at DESC);
CREATE INDEX idx_articles_cat ON learning_articles(category, is_published);
CREATE INDEX idx_ai_conv_user ON ai_conversations(user_id, created_at DESC);
CREATE INDEX idx_ai_reviews_user ON ai_reviews(user_id, review_type);
CREATE INDEX idx_ib_tiers_level ON ib_tiers(min_level);
CREATE INDEX idx_user_ib_user ON user_ib_unlocks(user_id);
CREATE INDEX idx_user_rewards_user ON user_rewards(user_id, status);
CREATE INDEX idx_reward_schedules_freq ON reward_schedules(frequency, is_active);
CREATE INDEX idx_banner_placements_pos ON banner_placements(position, is_active);
