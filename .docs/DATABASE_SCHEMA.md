# Database Schema — VFPilot v2

> **24 tables**. 2-board architecture with AI coaching, IB rewards, game prizes, and banner system.
> **Always use exact column names from this file.**

---

## Table Overview

| Category | Tables | Count |
|----------|--------|-------|
| Auth | user_profiles | 1 |
| Journal | journals, coach_insights_log | 2 |
| AI Coach | ai_conversations, ai_reviews | 2 |
| Habits | habits_log, habit_challenges | 2 |
| Gamification | gamification_state, xp_events, badge_awards, mission_completions | 4 |
| Arcade | community_predictions, leaderboard_cache, game_scores | 3 |
| Content | learning_articles, site_settings | 2 |
| IB Programs | ib_programs, ib_tiers, user_ib_unlocks | 3 |
| Rewards | rewards, reward_schedules, user_rewards | 3 |
| Banners | banners, banner_placements | 2 |

**Total: 24 tables**

---

## 1. AUTH

### user_profiles

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK REFERENCES auth.users(id) ON DELETE CASCADE` | |
| `display_name` | `TEXT` | From registration |
| `avatar_url` | `TEXT` | Supabase Storage |
| `role` | `TEXT DEFAULT 'user'` | CHECK: user, admin |
| `personality` | `JSONB` | Test results: archetype, scores, date |
| `preferred_board` | `TEXT DEFAULT 'journal'` | Last board used: journal, arcade |
| `notification_email` | `BOOLEAN DEFAULT true` | |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |
| `updated_at` | `TIMESTAMPTZ DEFAULT now()` | |

**Trigger:** `handle_new_user()` on auth.users INSERT.

**RLS:**
- SELECT: own row
- UPDATE: own row

---

## 2. JOURNAL

### journals

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK DEFAULT gen_random_uuid()` | |
| `user_id` | `UUID REFERENCES auth.users(id)` | |
| `type` | `TEXT NOT NULL` | CHECK: pre_trade, post_trade, daily_review |
| `emotion` | `TEXT` | frustrated, anxious, neutral, confident, in_the_zone, on_fire |
| `content` | `JSONB NOT NULL` | Structured fields per type |
| `symbol` | `TEXT` | Optional: XAUUSD, BTCUSDT, etc. |
| `direction` | `TEXT` | Optional: LONG, SHORT |
| `entry_price` | `NUMERIC(15,8)` | From ticker or manual input |
| `sl_price` | `NUMERIC(15,8)` | Stop loss price |
| `tp_price` | `NUMERIC(15,8)` | Take profit price |
| `rr_ratio` | `NUMERIC(5,2)` | Auto-calculated R:R |
| `close_price` | `NUMERIC(15,8)` | Actual close (post_trade only) |
| `actual_rr` | `NUMERIC(5,2)` | Actual R achieved (post_trade) |
| `result` | `TEXT` | Optional: win, loss, breakeven (post_trade only) |
| `plan_followed` | `TEXT` | yes, partial, no (post_trade only) |
| `tags` | `TEXT[]` | User tags: #fomo, #revenge, etc. |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |

**Content JSONB structure by type:**

```json
// pre_trade
{ "thesis": "...", "invalidation": "...", "fits_rules": true }

// post_trade
{ "went_well": "...", "would_change": "...", "lesson": "..." }

// daily_review
{ "markets": "...", "setups": "...", "trades_vs_missed": "...", "tomorrow_focus": "..." }
```

**RLS:** user_id = auth.uid()

### coach_insights_log

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID` | |
| `insight_id` | `TEXT` | Rule ID: b1, b2, d1, p1, etc. |
| `shown_at` | `TIMESTAMPTZ DEFAULT now()` | |
| `dismissed_at` | `TIMESTAMPTZ` | NULL if not dismissed |
| `snoozed_until` | `TIMESTAMPTZ` | NULL if not snoozed |

---

## 3. AI COACH

### ai_conversations

Chat history between user and AI coach.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID REFERENCES auth.users(id)` | |
| `role` | `TEXT NOT NULL` | 'user' or 'assistant' |
| `content` | `TEXT NOT NULL` | Message text |
| `tab` | `TEXT` | 'chat', 'emotion', 'quick_ask' |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |

### ai_reviews

Cached AI-generated weekly reviews.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID REFERENCES auth.users(id)` | |
| `review_type` | `TEXT` | 'weekly', 'monthly' |
| `period_start` | `DATE` | |
| `period_end` | `DATE` | |
| `content` | `TEXT NOT NULL` | Full AI review text (markdown) |
| `metrics` | `JSONB` | { win_rate, plan_adherence, emotion_avg, grade } |
| `generated_at` | `TIMESTAMPTZ DEFAULT now()` | |
| UNIQUE | `(user_id, review_type, period_start)` | One review per period |

---

## 4. HABITS

### habits_log

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID` | |
| `habit_id` | `TEXT` | e.g., 'check_calendar', 'pre_journal' |
| `completed_date` | `DATE NOT NULL` | |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |
| UNIQUE | `(user_id, habit_id, completed_date)` | |

### habit_challenges

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID` | |
| `challenge_id` | `TEXT` | e.g., 'discipline_30' |
| `started_at` | `DATE` | |
| `completed_at` | `DATE` | NULL if in progress |
| `days_completed` | `INT DEFAULT 0` | |

---

## 5. GAMIFICATION

### gamification_state

| Column | Type | Notes |
|--------|------|-------|
| `user_id` | `UUID PK REFERENCES auth.users(id)` | |
| `xp` | `INT DEFAULT 0` | Total lifetime |
| `level` | `INT DEFAULT 1` | |
| `streak` | `INT DEFAULT 0` | Current |
| `longest_streak` | `INT DEFAULT 0` | |
| `last_activity_at` | `DATE` | For streak calc |
| `games_played` | `INT DEFAULT 0` | Lifetime total |
| `predictions_made` | `INT DEFAULT 0` | |

### xp_events

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID` | |
| `event_type` | `TEXT` | JOURNAL, DAILY_REVIEW, HABIT, GAME, PREDICTION, MISSION, etc. |
| `xp_amount` | `INT` | |
| `source` | `TEXT` | Board: 'journal' or 'arcade' |
| `earned_at` | `TIMESTAMPTZ DEFAULT now()` | |

### badge_awards

| Column | Type | Notes |
|--------|------|-------|
| `user_id` | `UUID` | |
| `badge_id` | `TEXT` | e.g., 'first_journal', 'streak_7' |
| `awarded_at` | `TIMESTAMPTZ DEFAULT now()` | |
| PK | `(user_id, badge_id)` | |

### mission_completions

| Column | Type | Notes |
|--------|------|-------|
| `user_id` | `UUID` | |
| `mission_id` | `TEXT` | m_journal, m_habits, m_game, m_predict |
| `completed_date` | `DATE` | |
| `xp_earned` | `INT` | |
| PK | `(user_id, mission_id, completed_date)` | |

---

## 6. ARCADE

### community_predictions

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID` | |
| `symbol` | `TEXT` | BTCUSDT, ETHUSDT, XAUUSD, EURUSD, USDJPY, SPX500 |
| `prediction_date` | `DATE` | |
| `predicted_price` | `NUMERIC(15,8)` | |
| `reasoning` | `TEXT` | Max 30 chars |
| `actual_price` | `NUMERIC(15,8)` | Set on resolve |
| `accuracy` | `NUMERIC(6,3)` | 0-100 |
| `rank` | `INT` | After resolve |
| `xp_earned` | `INT` | |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |
| UNIQUE | `(user_id, symbol, prediction_date)` | |

### leaderboard_cache

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `board_type` | `TEXT` | predictions, games, overall |
| `period` | `TEXT` | daily, weekly, monthly, alltime |
| `period_start` | `DATE` | |
| `rankings` | `JSONB` | [{user_id, rank, score, name}] |
| `generated_at` | `TIMESTAMPTZ DEFAULT now()` | |

### game_scores

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID` | |
| `game_slug` | `TEXT` | e.g., 'trend-reader', 'fomo-killer' |
| `score` | `INT` | Correct answers |
| `total` | `INT` | Total rounds |
| `xp_earned` | `INT` | |
| `played_at` | `TIMESTAMPTZ DEFAULT now()` | |

---

## 7. CONTENT

### learning_articles

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `title` | `TEXT NOT NULL` | |
| `slug` | `TEXT UNIQUE NOT NULL` | |
| `content` | `TEXT` | Markdown |
| `category` | `TEXT` | psychology, risk, charts, structure, discipline |
| `difficulty` | `TEXT` | beginner, intermediate, advanced |
| `reading_time` | `INT` | Minutes |
| `display_order` | `INT DEFAULT 0` | |
| `is_published` | `BOOLEAN DEFAULT true` | |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |

**RLS:** SELECT public (published), INSERT/UPDATE/DELETE admin only.

### site_settings

| Column | Type | Notes |
|--------|------|-------|
| `key` | `TEXT PK` | |
| `value` | `JSONB` | |
| `updated_at` | `TIMESTAMPTZ DEFAULT now()` | |

---

## 8. IB PROGRAMS (Introducing Broker)

### ib_programs

Broker partnership programs managed by admin.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `broker_name` | `TEXT NOT NULL` | e.g., "Exness", "ICMarkets", "MTrading" |
| `slug` | `TEXT UNIQUE NOT NULL` | URL-safe |
| `logo_url` | `TEXT` | Supabase Storage |
| `description` | `TEXT` | Short description |
| `base_referral_url` | `TEXT` | Base affiliate link |
| `commission_type` | `TEXT` | 'cpa', 'revenue_share', 'hybrid' |
| `is_active` | `BOOLEAN DEFAULT true` | |
| `display_order` | `INT DEFAULT 0` | |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |

### ib_tiers

Level-gated tiers per broker. Auto-unlock when user reaches min_level.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `program_id` | `UUID REFERENCES ib_programs(id)` | |
| `tier_name` | `TEXT NOT NULL` | e.g., "Bronze", "Silver", "Gold" |
| `min_level` | `INT NOT NULL` | Journal level required to unlock |
| `commission_rate` | `TEXT` | e.g., "30% rev share", "$5 CPA" |
| `referral_url` | `TEXT` | Tier-specific affiliate link |
| `benefits` | `JSONB` | Array of benefit strings |
| `display_order` | `INT DEFAULT 0` | |

### user_ib_unlocks

Tracks which IB tiers each user has unlocked.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID REFERENCES auth.users(id)` | |
| `tier_id` | `UUID REFERENCES ib_tiers(id)` | |
| `unlocked_at` | `TIMESTAMPTZ DEFAULT now()` | |
| `notified` | `BOOLEAN DEFAULT false` | Has user seen unlock notification? |
| UNIQUE | `(user_id, tier_id)` | |

---

## 9. REWARDS

### rewards

Prize definitions managed by admin.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `name` | `TEXT NOT NULL` | e.g., "EA Alpha License", "50K VND Bonus" |
| `description` | `TEXT` | |
| `reward_type` | `TEXT` | 'ea_license', 'broker_bonus', 'vfpilot_pro', 'cash', 'badge', 'xp_boost' |
| `value` | `JSONB` | { amount: 50000, currency: "VND" } or { ea_id: "..." } |
| `image_url` | `TEXT` | Prize image |
| `source` | `TEXT` | 'journal' (IB unlock) or 'arcade' (game prize) or 'both' |
| `unlock_condition` | `JSONB` | { type: "level", min_level: 5 } or { type: "leaderboard", position: 3 } |
| `is_active` | `BOOLEAN DEFAULT true` | |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |

### reward_schedules

Periodic prize distribution config (daily/weekly/monthly).

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `reward_id` | `UUID REFERENCES rewards(id)` | |
| `frequency` | `TEXT NOT NULL` | 'daily', 'weekly', 'monthly' |
| `target` | `TEXT NOT NULL` | 'top_1', 'top_3', 'top_10', 'all_participants' |
| `board` | `TEXT` | 'predictions', 'games', 'overall', 'journal' |
| `starts_at` | `TIMESTAMPTZ` | |
| `ends_at` | `TIMESTAMPTZ` | NULL = ongoing |
| `is_active` | `BOOLEAN DEFAULT true` | |
| `last_distributed_at` | `TIMESTAMPTZ` | |

### user_rewards

Earned/claimed rewards per user.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `user_id` | `UUID REFERENCES auth.users(id)` | |
| `reward_id` | `UUID REFERENCES rewards(id)` | |
| `schedule_id` | `UUID REFERENCES reward_schedules(id)` | NULL if manual/level-unlock |
| `status` | `TEXT DEFAULT 'earned'` | 'earned', 'claimed', 'expired' |
| `earned_at` | `TIMESTAMPTZ DEFAULT now()` | |
| `claimed_at` | `TIMESTAMPTZ` | |
| `period_label` | `TEXT` | e.g., "Week 16 April 2026", "April 2026" |
| `metadata` | `JSONB` | { rank: 1, score: 98.5, board: "predictions" } |

---

## 10. BANNERS

### banners

Promotional banners managed by admin.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `title` | `TEXT NOT NULL` | Internal name |
| `image_url` | `TEXT NOT NULL` | Supabase Storage |
| `target_url` | `TEXT` | Click destination (broker referral, etc.) |
| `broker_program_id` | `UUID REFERENCES ib_programs(id)` | Optional link to IB |
| `is_active` | `BOOLEAN DEFAULT true` | |
| `created_at` | `TIMESTAMPTZ DEFAULT now()` | |

### banner_placements

Where banners appear in the app. Admin configures positions.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `UUID PK` | |
| `banner_id` | `UUID REFERENCES banners(id)` | |
| `position` | `TEXT NOT NULL` | See positions below |
| `start_date` | `DATE` | |
| `end_date` | `DATE` | NULL = indefinite |
| `is_active` | `BOOLEAN DEFAULT true` | |
| `impressions` | `INT DEFAULT 0` | |
| `clicks` | `INT DEFAULT 0` | |

**Banner Positions:**
- `board_selection` — Home page between/below the 2 board cards
- `journal_sidebar` — Right sidebar on journal dashboard (desktop)
- `journal_bottom` — Below journal content (mobile)
- `arcade_home` — Between game categories on arcade home
- `game_results` — On game results screen (high visibility, post-action)
- `ticker_below` — Below the price ticker bar
- `leaderboard_top` — Above leaderboard table

---

## TRIGGER FUNCTION

```sql
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', 'Trader'));
  INSERT INTO public.gamification_state (user_id) VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## INDEXES

```sql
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
```

---

## RLS Pattern

Every user-facing table:
```sql
ALTER TABLE journals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_data" ON journals FOR ALL USING (user_id = auth.uid());
```

Content tables (learning_articles):
```sql
CREATE POLICY "public_read" ON learning_articles FOR SELECT USING (is_published = true);
```
