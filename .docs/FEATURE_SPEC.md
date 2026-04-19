# Feature Specifications — VFPilot v2

---

## PUBLIC WEBSITE

### F01 — Landing Page (`/`)
Simple one-page. Navbar + Hero + Two Board preview + Social proof + Footer.

### F02 — About (`/about`)
Company story, values (4 cards), CTA to register.

---

## AUTH

### F03 — Login (`/login`) · F04 — Register (`/register`)
Email + password. No onboarding wizard. Straight to `/home`.

---

## BOARD SELECTION

### F05 — Home (`/home`)
Two large cards: 📓 Journal (emerald) + 🎮 Trade Arcade (purple). Bottom XP bar.

### F05.1 — Live Price Ticker (Persistent — Both Boards)

Always visible below top nav across entire app. Two layers:

**Visual Layer — TradingView Ticker Tape Widget:**
- Embed via iframe/script tag (free, includes TradingView branding)
- Shows ALL symbols: crypto, forex, gold, indices, stocks
- Real-time display, no code interaction needed
- Dark theme, horizontal scrolling

**Data Layer — Price APIs (for code to read):**

| Source | Symbols | Endpoint | Auth |
|--------|---------|----------|------|
| Binance Spot | BTCUSDT, ETHUSDT, SOLUSDT, BNBUSDT, XRPUSDT | `api.binance.com/api/v3/ticker/price` | None |
| Binance Futures | XAUUSDT (Gold) | `fapi.binance.com/fapi/v1/ticker/price` | None |
| freeforexapi.com | EURUSD, GBPUSD, USDJPY, AUDUSD | `freeforexapi.com/api/live?pairs=EURUSD` | None |

**"Dùng giá này" Button:**
When user clicks any symbol in ticker → mini popover with:
- Current price (large)
- 24h change %
- Button: "Dùng giá này" → copies price to clipboard + auto-fills journal SL/TP if journal/write is open

**Implementation:** `src/components/PriceTicker.tsx` + `src/lib/price-api.ts`

---

## 📓 JOURNAL BOARD

### F06 — Trader Dashboard (`/journal`)

The Journal home IS a **trader evaluation dashboard** — not just a list of entries. It answers: "Am I becoming a better trader?"

**6 KPI Cards (top row):**
| KPI | Source | Calculation |
|-----|--------|-------------|
| Win Rate | post_trade journals where result='win' | wins ÷ total × 100 |
| Plan Adherence | post_trade journals plan_followed | yes=100%, partial=50%, no=0% avg |
| Avg Emotion Score | all journals emotion field | map emoji→1-6, average |
| Journal Streak | gamification_state.streak | consecutive days |
| Habit Score | habits_log vs total habits | % completed this week |
| Trader Grade | weighted composite of above 5 | A+ to F scale |

**Trader Grade Formula:**
```
Grade = (WinRate × 0.2) + (PlanAdherence × 0.25) + (EmotionStability × 0.15) 
      + (JournalConsistency × 0.2) + (HabitScore × 0.2)

A+ = 90-100, A = 80-89, B = 70-79, C = 60-69, D = 50-59, F = 0-49
```

**Emotion Trend Chart (below KPIs):**
- Area chart showing emotion score over last 30 days (Recharts)
- Color bands: red zone (frustrated/anxious), yellow (neutral), green (confident/zone/fire)
- Overlay: win/loss markers on dates with post_trade journals

**Win/Loss Trend:**
- Bar chart: green (wins) and red (losses) per week, last 12 weeks
- Running win rate line overlaid

**Plan Adherence Donut:**
- Donut chart: Yes / Partial / No breakdown
- Center: overall adherence percentage

**Recent Activity Feed:**
- Last 10 activities: journal written, habit checked, test taken, article read
- Color-coded by type

**Quick Actions Row:**
- "📝 Viết nhật ký" (primary CTA)
- "📊 Xem lịch sử" → /journal/history
- "🤖 Hỏi AI Coach" → /journal/coach
- "✅ Habits hôm nay" → /journal/habits

**Time Period Selector:** 7d / 30d / 90d / All-time (affects all charts)

### F07 — Write Journal (`/journal/write`)

3 types via tabs: Pre-Trade, Post-Trade, Daily Review. 6-emoji emotion. XP: +20/+30.

**Ticker-Connected Trading Fields (Pre-Trade & Post-Trade):**

When writing pre-trade or post-trade journals, a **Trade Setup** panel appears:

| Field | Source | Notes |
|-------|--------|-------|
| Symbol | Dropdown + search | From ticker symbols or custom input |
| Direction | Toggle | LONG (emerald) / SHORT (red) |
| Entry Price | Manual or **"Lấy giá ticker"** button | Auto-fills from live price API |
| Stop Loss | Manual or calculator | Shows pip/% distance from entry |
| Take Profit | Manual or calculator | Shows pip/% distance from entry |
| R:R Ratio | Auto-calculated | = |TP - Entry| / |Entry - SL| |
| Risk Amount | Optional | Dollar amount at risk |

**"Lấy giá ticker" flow:**
1. User clicks button next to Entry/SL/TP field
2. Mini symbol selector opens (from ticker + recent symbols)
3. Current live price auto-fills into field
4. User can edit the value after auto-fill

**R:R Auto-Calculator:**
- As user types Entry + SL + TP → R:R updates in real-time
- Visual bar: red (SL distance) vs green (TP distance)
- Warning if R:R < 1:1 (amber text)

**These fields are stored in journals table:**
- `symbol` TEXT — e.g., "XAUUSD"
- `direction` TEXT — "LONG" or "SHORT"
- `entry_price` NUMERIC — from ticker or manual
- `sl_price` NUMERIC — stop loss
- `tp_price` NUMERIC — take profit
- `rr_ratio` NUMERIC — calculated R:R

**Post-Trade additional:** `result` (win/loss/breakeven), `close_price`, `actual_rr`

### F08 — Journal History (`/journal/history`)
Filter by type, search, emotion trend chart. No edit.

### F09 — AI Coach (`/journal/coach`)

**Two layers:** Rule-based insights (instant, free) + AI-powered coaching (OpenRouter).

**Layer 1 — Rule-Based Insights (50 rules, always visible):**
Same as before: Behavior (15), Discipline (10), Positive (10), Tips (10), Reminders (5).
Evaluated on page load from user data. No API call needed. Dismiss/snooze.

**Layer 2 — AI Coach (powered by OpenRouter):**

The AI reads the user's journal entries, habit data, trader test results, and performance metrics to give **personalized coaching**.

**4 AI Tabs:**

**Tab 1 — Chat (Hỏi Coach)**
Free-form conversation. AI has context:
- Last 30 journal entries (content, emotion, result)
- Win rate, plan adherence, emotion trends
- Trader personality archetype
- Habit completion data
- Current streak + level

System prompt forces coaching persona:
- Never recommends specific trades
- Focuses on behavior, psychology, discipline
- References specific journal entries ("On April 12 you wrote you felt frustrated after...")
- Asks follow-up questions
- Vietnamese-capable

**Tab 2 — Đánh Giá Tuần (Weekly Review)**
Every week, AI generates comprehensive review:
- Performance summary (win rate, P&L self-reported, emotion avg)
- Behavioral patterns detected
- Top 3 strengths this week
- Top 3 areas for improvement
- Specific journal entries cited
- Next week focus recommendations

Auto-generated Sunday at page visit. Cached in `ai_reviews` table.

**Tab 3 — Phân Tích Cảm Xúc (Emotion Analysis)**
AI analyzes journal emotions over time:
- Correlation: which emotions precede wins vs losses?
- Recurring triggers (from journal content text analysis)
- FOMO/revenge/tilt pattern detection
- Recommendations for emotional regulation

**Tab 4 — Hỏi Nhanh (Quick Ask)**
Pre-built prompt buttons:
- "Tôi có đang overtrade không?" (Am I overtrading?)
- "Phân tích pattern thua lỗ của tôi" (Analyze my losing patterns)
- "Tôi nên cải thiện gì tuần này?" (What should I improve?)
- "Điểm mạnh nhất của tôi là gì?" (What's my strongest edge?)
- "Tôi có nên thay đổi approach?" (Should I change my approach?)

**AI API Setup:**
- Endpoint: OpenRouter `https://openrouter.ai/api/v1/chat/completions`
- Model: `z-ai/glm-4.5-air:free` (free tier)
- API route: `POST /api/ai/coach`
- Auth: verify user, rate limit 20 requests/day
- Streaming: character-by-character typewriter effect
- Conversations saved in `ai_conversations` table

**Gating:** AI Coach available from Level 2+ (need some journal data first).

### F10 — Trading Habits (`/journal/habits`)
12 habits, calendar heatmap, 30-day challenges. +5 XP per habit.

### F11 — Trader Personality Test (`/journal/test`)

**40 questions** for deep credibility (users trust thorough assessments).

4 Dimensions × 10 questions each:
- Risk Tolerance (Q1-Q10): Conservative ↔ Aggressive
- Time Horizon (Q11-Q20): Intraday ↔ Long-term
- Analytical Style (Q21-Q30): Intuitive ↔ Systematic
- Emotional Reactivity (Q31-Q40): Stoic ↔ Reactive

16 archetypes (2⁴). Progress bar X/40. Auto-advance. Back button. 12-18 min.
Results: archetype name, description, strengths, weaknesses, coaching emphasis, famous trader match.
Retake after 90 days. Awards +150 XP + "Self-Aware" badge.

### F12 — Learning Library (`/journal/learn`)
Articles in 5 categories. +10 XP per read.

---

## 🎮 TRADE ARCADE — Architecture

The Arcade is NOT a quiz platform. It's a collection of **real games** — platformers, rhythm games, tycoons, puzzles, RPGs — teaching trading through gameplay.

### 3-Layer Architecture

```
┌─────────────────────────────────────────────┐
│  LAYER 1: Core Foundation                   │
│  Market Simulator · Rhythm/BPM Engine       │
│  Progression Manager · Trading HUD          │
│  Charting Assets · Juice/Feedback System    │
├─────────────────────────────────────────────┤
│  LAYER 2: Viral Games (1-10)               │
│  Platformers · Arcade · Tycoon · RPG       │
├─────────────────────────────────────────────┤
│  LAYER 3: Flow State TA Engine (11-20)     │
│  Rhythm Games — Precision Tap & Hold/Drag  │
└─────────────────────────────────────────────┘
```

---

### F13 — Arcade Home (`/arcade`)
Level badge + XP + streak. Game categories. Predictions. Mini leaderboard.

---

### F14 — Core Foundation (Reusable Systems)

#### F14.1 — Market Simulator Engine

**Data Source:** Binance Spot API only (crypto candles). Free, no auth.
- `fetchKlines(symbol, interval, limit)` — REST: `/api/v3/klines`
- `fetchPrice(symbol)` — REST: `/api/v3/ticker/price`
- `getRandomHistoricalWindow(symbol, count)` — random past segment
- Real symbols fetched: BTCUSDT, ETHUSDT, SOLUSDT, BNBUSDT, XRPUSDT, ADAUSDT, DOGEUSDT, AVAXUSDT
- Cache: 5-min TTL. Fallback: `generateSimulatedCandles()`.

**🎭 Fake Symbol Pool (for game display only):**

Games do NOT show the real symbol. Instead:
1. Fetch real candles from Binance (e.g., ETHUSDT 15m)
2. Pick a random display name from the fake pool
3. Pick a random timeframe label

```typescript
const FAKE_SYMBOLS = [
  // Forex
  'EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCHF', 'NZDUSD', 'USDCAD', 'EURGBP',
  // Metals
  'XAUUSD', 'XAGUSD', 'PLATINUM', 'PALLADIUM',
  // Crypto (keep some real)
  'BTCUSD', 'ETHUSD', 'SOLUSD', 'ADAUSD', 'DOTUSD', 'LINKUSD',
  // Indices
  'SPX500', 'NASDAQ', 'DAX40', 'NIKKEI225', 'FTSE100', 'CAC40',
  // Stocks
  'AAPL', 'TSLA', 'NVDA', 'AMZN', 'GOOGL', 'META', 'MSFT',
  // Commodities
  'CRUDE_OIL', 'BRENT', 'NATURAL_GAS', 'WHEAT', 'COFFEE',
];

const FAKE_TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1'];
```

**Why:** Candlestick patterns at small timeframes are universal. A Doji on BTC 15m looks identical to a Doji on EURUSD H1. Users learn PATTERN RECOGNITION, not symbol-specific behavior. This also creates massive variety (40 symbols × 8 timeframes = 320 visual combinations) from just 8 Binance data feeds.

#### F14.2 — Rhythm/BPM Synchronizer
Converts chart data into musical beats for games 11-20.
- `setBPM(60-180)` · `mapCandlesToBeats(candles)` · `onBeat(callback)`
- `getAccuracy(hitTime, beatTime)` → perfect (±50ms) / good (±100ms) / ok (±200ms) / miss
- Volume spikes = accent beats, reversals = pattern breaks, breakouts = beat drops

#### F14.3 — Progression Manager
Shared XP/level/badge/streak system (same as Journal board gamification).

#### F14.4 — Trading HUD
Persistent layout across ALL 20 games:
```
┌──────────────────────────────────────────┐
│ 💰 $10,000 │ ⭐ 1,250 pts │ ⏸ ⚙      │ ← Top Bar
├──────────────────────────────────────────┤
│                                          │
│         [GAMEPLAY AREA]                  │ ← Center Stage
│                                          │
├──────────────────────────────────────────┤
│   🟢 BUY   │   ⬜ HOLD   │   🔴 SELL  │ ← Action Zone
└──────────────────────────────────────────┘
```

#### F14.5 — Universal Charting Assets
SVG/Canvas components: candlesticks, MAs, volume, S/R lines, patterns, indicators.

#### F14.6 — Juice & Feedback
- Perfect: emerald flash + chime + particle
- Miss: screen shake + buzz
- Combo: escalating pitch + fire
- Buy/Sell: color pulse + SFX
- CSS animations + Web Audio API (no heavy libs)

---

### F15 — Viral Acquisition Layer (Games 1-10)

**Group A: Physics Platformers** (2D gravity + collision engine)

#### Game 1 — Dead Cat Bounce 🐱
Platformer. Jump on green candle rebounds. Miss = fall. Red candle = slip.
Controls: Tap/Space to jump. Scoring: distance + coins. XP: 8-15.

#### Game 2 — Short Squeeze Jumper 🚀
Doodle Jump style vertical scroller. Bounce on closing short positions.
Short interest fuel = boost. Gravity = fundamentals. XP: 8-15.

#### Game 3 — The VIX Coaster 🎢
Side-scroller. Ride cart through jagged VIX chart. Control speed to survive.
Too fast on peaks = fly off. Too slow in valleys = stall. XP: 8-15.

**Group B: Arcade Timing & Risk** (tap + hold physics)

#### Game 4 — Pump and Dump Balloon Pop 🎈
Hold to inflate speculative balloon. Release to bank. Hold too long = POP = zero.
10 rounds, random pop threshold. Teaching: greed management. XP: 10-20.

#### Game 5 — Falling Knife Catcher 🔪
Tap at exact bottom of rapidly crashing price. Too early = cut portfolio.
Too late = missed. 10 rounds. Teaching: bottom-catching risk. XP: 8-15.

**Group C: Tycoon & Simulation** (resource management logic)

#### Game 6 — Day Trader Cooking Mama 👨‍🍳
Orders come like restaurant tickets. Drag BUY/SELL/HOLD to matching patterns.
Speed + accuracy = profit. Teaching: execution under pressure. XP: 10-20.

#### Game 7 — Crypto FarmVille 🌾
Plant yield farms, stake tokens, harvest rewards. Weather events (hacks) destroy crops.
Must diversify. 5-minute session. Teaching: DeFi + diversification. XP: 10-20.

#### Game 8 — Margin Call Minesweeper 💣
Grid puzzle. Flag over-leveraged positions using clues (leverage ratios in adjacent cells).
Click a mine = margin call = game over. Teaching: leverage risk. XP: 8-15.

**Group D: Narrative & RPG** (dialogue/text trees)

#### Game 9 — The FOMO Quest 📜
Text adventure. Navigate social media hype. Every choice = discipline or FOMO.
Multiple endings. Teaching: FOMO psychology. XP: 15-25.

#### Game 10 — The Scam Slayer ⚔️
Mini RPG. Walk crypto landscape. Fight Rug Pull (boss), Ponzi (minion), Pump Group (trap).
Identify scam signs to attack. Wrong ID = damage. Teaching: scam awareness. XP: 15-25.

---

### F16 — Flow State TA Engine (Games 11-20)

ALL rhythm games. Run on Rhythm/BPM Synchronizer. User enters flow state → subconscious pattern recognition.

**Shared Rhythm UI:** Chart scrolls L→R synced with BPM. Hit zones highlighted. Combo meter. Miss = shake.

**Group E: Precision Tapping** (single-beat strikes)

#### Game 11 — The Doji Drumbeat 🥁
BPM 60. Hit trigger exactly when Doji candle closes. Ignore non-Doji.

#### Game 12 — Support & Resistance Bouncer 🏓
BPM 80. Hit BUY at support, SELL at resistance. Keep the beat in channel.

#### Game 13 — The Engulfing Strike ⚡
BPM 90. Strike heavy bass on bullish engulfing pattern. Ignore partials.

#### Game 14 — Breakout Brick Breaker 🧱
BPM 100. Wait for volume beat, smash resistance bricks. False breakout = penalty.

#### Game 15 — Waltz of the Head & Shoulders 💃
BPM 75 (3/4 waltz). Three beats: L shoulder, head, R shoulder. SHORT on neckline break.

#### Game 16 — The MACD Crossover Clash ⚔️
BPM 110. Dual-tap when MACD + Signal lines cross. Correct direction matters.

**Group F: Sustained Rhythm & Holds** (hold + drag mechanics)

#### Game 17 — Moving Average Groove 🌊
BPM 85. Hold and drag cursor between 50-day and 200-day MA. Stay in band = score.

#### Game 18 — Bollinger Band Squeeze Slider 🎚️
BPM 60→120. Track narrows during squeeze. Strike on violent expansion breakout.

#### Game 19 — The Bull Flag Drumroll 🏁
BPM 70→120. Hold drumroll during descending flag. Smash BUY on first breakout beat.

#### Game 20 — The FVG Magnet 🧲
BPM 95. Wait for price to retrace to 50% of Fair Value Gap. Hit BUY at exact fill point.

---

### F17 — Game Play Screen (`/arcade/games/[slug]`)
1. Splash (title, controls, high score)
2. Gameplay (TradingHUD wrapper)
3. Results (score, XP, share card)
XP: 8-25 per game. Daily cap: 50 XP.

### F18 — Price Predictions (`/arcade/predict`)
6 symbols. Daily submission. Resolve via cron. XP by rank.

### F19 — Leaderboard (`/arcade/board`)
3 tabs × 4 periods. Medal icons top 3.

### F20 — Player Profile (`/arcade/profile`)
Level, XP, badges, stats, missions.

---

## SHARED FEATURES

### F21 — Gamification Engine
XP from both boards. 20 badges. 4 daily missions. 11 levels.
**Level-up triggers IB unlock check** (see F24).

### F22 — Settings (`/settings`)
Name, avatar, password, notifications, delete, logout.

### F23 — Rewards & IB Hub (`/rewards`)

**User-facing page** showing all earned rewards and unlocked IB programs.

**Two tabs:**

**Tab 1 — Chương Trình IB (IB Programs)**
Lists all broker partnerships with lock/unlock status:
```
┌─────────────────────────────────────────────┐
│ 🔓 Exness — Bronze (Level 3)               │
│    Commission: 30% revenue share            │
│    [Lấy link giới thiệu →]                 │
├─────────────────────────────────────────────┤
│ 🔓 Exness — Silver (Level 5)               │
│    Commission: 40% revenue share            │
│    [Lấy link giới thiệu →]                 │
├─────────────────────────────────────────────┤
│ 🔒 ICMarkets — VIP (Level 7)               │
│    ████████░░ Level 5/7 — Còn 2 levels     │
│    [Chưa đủ cấp]                           │
└─────────────────────────────────────────────┘
```
- Unlocked tiers: show referral link + commission rate + "Copy link" button
- Locked tiers: show progress bar to required level
- Notification toast on level-up: "🔓 Bạn đã mở khóa Exness Silver IB!"

**Tab 2 — Phần Thưởng (Rewards)**
Lists all rewards — earned, claimable, and upcoming:
```
┌─────────────────────────────────────────────┐
│ 🏆 Weekly Top 3 — Tuần 16/04               │
│    Phần thưởng: EA Alpha License (1 tháng)  │
│    Hạng: #2 — Predictions                  │
│    Trạng thái: [Nhận thưởng →]             │
├─────────────────────────────────────────────┤
│ ✅ Daily Top 1 — 18/04/2026                 │
│    Phần thưởng: 50K VND Broker Bonus        │
│    Đã nhận                                  │
├─────────────────────────────────────────────┤
│ ⏳ Monthly Grand Prize — Tháng 4/2026       │
│    Phần thưởng: 1M VND Cash                 │
│    Đang diễn ra — kết thúc 30/04            │
└─────────────────────────────────────────────┘
```
- Earned rewards: show "Nhận thưởng" claim button
- Claimed rewards: show ✅ with date
- Upcoming: show countdown + current standing

### F24 — IB Auto-Unlock System

**Logic runs on every level-up event:**
```typescript
async function checkIBUnlocks(userId: string, newLevel: number) {
  // 1. Query ib_tiers WHERE min_level <= newLevel
  // 2. Check which are NOT in user_ib_unlocks for this user
  // 3. Insert new unlocks
  // 4. Show notification toast for each new unlock
  // 5. Award +50 XP per IB unlock (bonus)
}
```

Called from `awardXP()` → after level recalculation → `checkIBUnlocks()`.

**Example IB Tier Setup (admin configurable):**

| Broker | Tier | Min Level | Commission |
|--------|------|-----------|------------|
| Exness | Bronze | 3 | 25% rev share |
| MTrading | Basic | 3 | $3 CPA |
| Exness | Silver | 5 | 35% rev share |
| ICMarkets | Standard | 5 | $5 CPA |
| MTrading | Pro | 7 | $8 CPA |
| Exness | Gold | 8 | 45% rev share |
| ICMarkets | VIP | 9 | $12 CPA |

### F25 — Game Reward Distribution

**Scheduled rewards** configured by admin. Cron runs distribution:

**Daily:** Resolve at 00:05 UTC alongside predictions
- Top 1 overall scorer → daily prize
- All prediction participants → participation XP

**Weekly:** Resolve every Monday 00:10 UTC
- Top 3 prediction leaderboard → weekly prizes
- Top 3 game leaderboard → weekly prizes

**Monthly:** Resolve 1st of month 00:15 UTC
- Top 10 overall leaderboard → monthly prizes
- Highest streak → streak prize

**Distribution flow:**
1. Cron identifies winners from leaderboard_cache
2. Insert into user_rewards with status='earned'
3. User sees notification badge on /rewards
4. User clicks "Nhận thưởng" → status changes to 'claimed'
5. Admin fulfills (manual for cash/EA, auto for XP/badges)

### F26 — Banner System

**Admin places banners at 7 positions throughout the app:**

| Position ID | Location | Size | Visibility |
|-------------|----------|------|------------|
| `board_selection` | Home page, between/below 2 board cards | 728×90 or full-width | All users |
| `journal_sidebar` | Journal dashboard, right column (desktop) | 300×250 | Journal users |
| `journal_bottom` | Below journal content (mobile) | 320×100 | Journal mobile |
| `arcade_home` | Between game categories | 728×90 | Arcade users |
| `game_results` | On game results screen | 300×250 | Post-game (high engagement) |
| `ticker_below` | Below price ticker bar | 728×90 | All users |
| `leaderboard_top` | Above leaderboard table | 468×60 | Leaderboard viewers |

**Banner Component:** `src/components/Banner.tsx`
- Props: `position` string
- Fetches active banner_placement for that position
- Renders image with link
- Tracks impression (on render) and click (on click)
- Responsive: different sizes for mobile/desktop
- Admin can A/B test by having multiple banners on same position (random rotation)

### F27 — Admin CMS (`/admin`) — Expanded

**8 entity managers** (up from 3):

| Entity | CRUD | Notes |
|--------|------|-------|
| Articles | ✅ | Learning library content |
| Users | ✅ | Roles, suspend, view profile |
| Site Settings | ✅ | Key-value config |
| **IB Programs** | ✅ | Broker names, logos, base URLs |
| **IB Tiers** | ✅ | Level requirements, commission rates per broker |
| **Rewards** | ✅ | Prize definitions (type, value, conditions) |
| **Reward Schedules** | ✅ | Daily/weekly/monthly configs, target (top 1/3/10) |
| **Banners** | ✅ | Upload images, set target URLs, manage placements |

**Admin Dashboard (`/admin`):**
- Active IB programs count + total unlocks this month
- Active rewards + claims pending
- Banner impressions/clicks summary
- User stats (new registrations, active users, level distribution)
- Reward distribution log (last 30 days)

**Reward Distribution Controls:**
- Manual trigger: "Distribute Now" button for each schedule
- Auto-distribute toggle (via cron)
- Preview: "Who would win if distributed now?"
- History: full log of past distributions with winners

---

## CRON & API ROUTES

**Cron (vercel.json):**
- `POST /api/cron/resolve-predictions` — daily 00:05 UTC
- `POST /api/cron/distribute-rewards` — daily 00:10 UTC (checks daily/weekly/monthly schedules)

**API:**
- `POST /api/ai/coach` — AI coaching (auth + 20 req/day)
- `POST /api/cron/resolve-predictions` — resolve predictions (CRON_SECRET)
- `POST /api/cron/distribute-rewards` — distribute rewards (CRON_SECRET)
