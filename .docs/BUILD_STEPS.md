# VFPilot v2 — Build Steps

> **Architecture:** Login → 2 Boards (Journal + Trade Arcade with 20 real games)
> **Target AI:** Claude Opus via Windsurf
> **Total:** 15 phases

---

## Progress

```
LAST_COMPLETED_STEP: 0044
CURRENT_PHASE: Phase 2
```

---

## Phase 1 — Environment Setup

> **Goal:** Working dev environment.

- [ ] **0001.** Check OS 64-bit
- [ ] **0002.** Install Homebrew/Chocolatey
- [ ] **0003.** Install Git
- [ ] **0004.** git --version → 2.x+
- [ ] **0005.** Set git config user.name
- [ ] **0006.** Set git config user.email
- [ ] **0007.** Install Node.js 20 LTS
- [ ] **0008.** node --version → v20.x
- [ ] **0009.** npm --version → 10.x+
- [ ] **0010.** npm install -g npm@latest
- [ ] **0011.** Download + install Windsurf
- [ ] **0012.** Launch Windsurf — verify
- [ ] **0013.** Sign in Windsurf
- [ ] **0014.** Set model to Claude Opus
- [ ] **0015.** Download VS Code as backup
- [ ] **0016.** Install ext: Tailwind IntelliSense
- [ ] **0017.** Install ext: Prettier
- [ ] **0018.** Install ext: ESLint
- [ ] **0019.** Install ext: GitLens
- [ ] **0020.** Install ext: Error Lens
- [ ] **0021.** Enable Format on Save
- [ ] **0022.** Set formatter to Prettier
- [ ] **0023.** Install Chrome latest
- [ ] **0024.** Install React DevTools extension
- [ ] **0025.** Create GitHub account + 2FA
- [ ] **0026.** Create Supabase account via GitHub
- [ ] **0027.** Create Vercel account via GitHub
- [ ] **0028.** Create OpenRouter account
- [ ] **0029.** Verify OpenRouter email
- [ ] **0030.** Install Vercel CLI: npm i -g vercel
- [ ] **0031.** vercel --version
- [ ] **0032.** vercel login
- [ ] **0033.** mkdir ~/dev/VFPilot && cd
- [ ] **0034.** Copy .docs/ folder from template
- [x] **0035.** git init ✅
- [x] **0036.** Create .gitignore ✅
- [x] **0037.** Open in Windsurf ✅
- [x] **0038.** git add . && git commit -m "chore: init" ✅
- [x] **0039.** Verify all tools installed ✅
- [x] **0040.** Read AI_INSTRUCTIONS.md ✅
- [x] **0041.** Read PROJECT_CONTEXT.md ✅
- [x] **0042.** Read FEATURE_SPEC.md ✅
- [x] **0043.** Understand 2-board + 20-game architecture ✅
- [x] **0044.** Mark Phase 1 complete ✅

---

## Phase 2 — Supabase + Database

> **Goal:** 15 tables with RLS, triggers, seed data.

- [ ] **0045.** Open supabase.com/dashboard
- [ ] **0046.** New Project → org VF Caput
- [ ] **0047.** Name: vfpilot
- [ ] **0048.** Generate DB password → save
- [ ] **0049.** Region: Singapore
- [ ] **0050.** Plan: Free
- [ ] **0051.** Create → wait 2-3 min
- [ ] **0052.** Settings → API → copy Project URL
- [ ] **0053.** Copy anon key
- [ ] **0054.** Copy service_role key
- [ ] **0055.** openssl rand -hex 32 → CRON_SECRET
- [ ] **0056.** Auth → Enable Email provider
- [ ] **0057.** Disable Confirm email for dev
- [ ] **0058.** URL Config → Site URL localhost:3000
- [ ] **0059.** Add redirect URLs
- [ ] **0060.** Storage → Create avatars bucket (Public, 100KB)
- [ ] **0061.** Create supabase/migrations/ folder
- [ ] **0062.** Create 001_schema.sql
- [ ] **0063.** Write CREATE TABLE user_profiles
- [ ] **0064.** Write CREATE TABLE journals (JSONB content)
- [ ] **0065.** Write CREATE TABLE coach_insights_log
- [ ] **0066.** Write CREATE TABLE habits_log + UNIQUE
- [ ] **0067.** Write CREATE TABLE habit_challenges
- [ ] **0068.** Write CREATE TABLE gamification_state
- [ ] **0069.** Write CREATE TABLE xp_events
- [ ] **0070.** Write CREATE TABLE badge_awards + composite PK
- [ ] **0071.** Write CREATE TABLE mission_completions + composite PK
- [ ] **0072.** Write CREATE TABLE community_predictions + UNIQUE
- [ ] **0073.** Write CREATE TABLE leaderboard_cache
- [ ] **0074.** Write CREATE TABLE game_scores
- [ ] **0075.** Write CREATE TABLE learning_articles
- [ ] **0076.** Write CREATE TABLE site_settings
- [ ] **0077.** Write handle_new_user() trigger
- [ ] **0078.** Attach trigger on auth.users
- [ ] **0079.** Enable RLS on all 15 tables
- [ ] **0080.** Create user-scoped policies
- [ ] **0081.** Create public read for learning_articles
- [ ] **0082.** Seed 10 learning_articles
- [ ] **0083.** Seed site_settings defaults
- [ ] **0084.** Add all indexes
- [ ] **0085.** Paste SQL in Supabase Editor → Run
- [ ] **0086.** Verify 15 tables in Table Editor
- [ ] **0087.** SELECT COUNT(*) FROM learning_articles → 10
- [ ] **0088.** Test auth trigger: register user → profile created
- [ ] **0089.** Delete test user
- [ ] **0090.** Commit: "feat: database schema"
- [ ] **0091.** Mark Phase 2 complete

---

## Phase 3 — Next.js Bootstrap

> **Goal:** Next.js 14 with TS, Tailwind, Supabase, middleware.

- [ ] **0092.** npx create-next-app@14 . (TS, ESLint, Tailwind, src/, App Router)
- [ ] **0093.** npm run dev → verify localhost:3000
- [ ] **0094.** Stop dev server
- [ ] **0095.** npm install @supabase/supabase-js @supabase/ssr
- [ ] **0096.** npm install clsx zod recharts lucide-react
- [ ] **0097.** Create .env.local with all vars
- [ ] **0098.** Create .env.local.example
- [ ] **0099.** Create src/lib/supabase/ folder
- [ ] **0100.** Create client.ts (browser)
- [ ] **0101.** Create server.ts (server + service role)
- [ ] **0102.** Create src/middleware.ts
- [ ] **0103.** Write auth redirect logic
- [ ] **0104.** Export config matcher
- [ ] **0105.** Edit tailwind.config.ts — emerald, cyan, purple, surfaces
- [ ] **0106.** Edit layout.tsx — lang=vi, dark, Inter font
- [ ] **0107.** Edit globals.css — Tailwind base
- [ ] **0108.** Create (public)/ route group
- [ ] **0109.** Create (auth)/ route group
- [ ] **0110.** Create (app)/ route group
- [ ] **0111.** Create (admin)/ route group
- [ ] **0112.** Create (app)/home/
- [ ] **0113.** Create (app)/journal/
- [ ] **0114.** Create (app)/arcade/
- [ ] **0115.** Placeholder pages for all routes
- [ ] **0116.** npm run dev → verify
- [ ] **0117.** npm run build → 0 errors
- [ ] **0118.** git commit -m "feat: Next.js bootstrap"
- [ ] **0119.** Mark Phase 3 complete

---

## Phase 4 — Public Website

> **Goal:** Landing page + about. Simple.

- [ ] **0120.** Create (public)/layout.tsx with navbar + footer
- [ ] **0121.** Navbar: fixed, VF logo, login/register CTAs
- [ ] **0122.** Mobile hamburger menu
- [ ] **0123.** Hero section: "Nhật Ký & Game Cho Trader" headline
- [ ] **0124.** Two Board preview cards (non-interactive)
- [ ] **0125.** Social proof stats strip
- [ ] **0126.** 6 features grid (Journal, Coach, Habits, Games, Predictions, Leaderboard)
- [ ] **0127.** Footer: brand, links, disclaimer
- [ ] **0128.** Create (public)/about/page.tsx
- [ ] **0129.** Values grid (4 cards)
- [ ] **0130.** Timeline section
- [ ] **0131.** CTA card at bottom
- [ ] **0132.** npm run dev → homepage renders
- [ ] **0133.** Check mobile responsive
- [ ] **0134.** Lighthouse → 90+
- [ ] **0135.** npm run build → 0 errors
- [ ] **0136.** Commit: "feat: landing page and about"
- [ ] **0137.** Mark Phase 4 complete

---

## Phase 5 — Auth: Login + Register

> **Goal:** Functional auth. No onboarding wizard.

- [ ] **0138.** Create (auth)/layout.tsx — minimal centered wrapper
- [ ] **0139.** Create login/page.tsx — "use client"
- [ ] **0140.** State: email, password, error, loading
- [ ] **0141.** VF logo + "Đăng nhập" heading
- [ ] **0142.** Email + password inputs
- [ ] **0143.** handleLogin: supabase.auth.signInWithPassword
- [ ] **0144.** Error display
- [ ] **0145.** Submit button with loading state
- [ ] **0146.** Link to /register
- [ ] **0147.** Create register/page.tsx — "use client"
- [ ] **0148.** State: name, email, password, error, loading
- [ ] **0149.** "Tạo tài khoản" heading
- [ ] **0150.** Name + email + password inputs
- [ ] **0151.** handleRegister: supabase.auth.signUp → /home
- [ ] **0152.** Link to /login
- [ ] **0153.** Test register new user
- [ ] **0154.** Check Supabase auth.users
- [ ] **0155.** Check user_profiles + gamification_state created
- [ ] **0156.** Test login/logout
- [ ] **0157.** Test middleware redirects
- [ ] **0158.** npm run build → 0 errors
- [ ] **0159.** Commit: "feat: auth pages"
- [ ] **0160.** Mark Phase 5 complete

---

## Phase 6 — Board Selection Page

> **Goal:** The /home page with 2 board cards.

- [ ] **0161.** Create (app)/layout.tsx — top bar with logo, XP pill, avatar, settings
- [ ] **0162.** Create src/lib/price-api.ts — unified price fetcher
- [ ] **0163.** Write fetchBinanceSpotPrice(symbol) — api.binance.com/api/v3/ticker/price
- [ ] **0164.** Write fetchBinanceFuturesPrice(symbol) — fapi.binance.com/fapi/v1/ticker/price (for XAUUSDT)
- [ ] **0165.** Write fetchForexPrice(pairs) — freeforexapi.com/api/live?pairs=EURUSD,USDJPY
- [ ] **0166.** Write getPrice(symbol) — routes to correct API based on symbol type
- [ ] **0167.** Create src/components/PriceTicker.tsx — persistent ticker bar
- [ ] **0168.** Embed TradingView Ticker Tape Widget (iframe, dark theme)
- [ ] **0169.** Add "Dùng giá này" popover on symbol click → copies price
- [ ] **0170.** Place PriceTicker below top nav in app layout (visible both boards)
- [ ] **0171.** Fetch user profile + gamification for top bar
- [ ] **0172.** Create (app)/home/page.tsx
- [ ] **0173.** Fetch gamification_state for stats
- [ ] **0174.** Grid md:grid-cols-2 gap-8 centered
- [ ] **0175.** 📓 Journal card: emerald gradient, icon 📓, "Journal" title
- [ ] **0176.** Subtitle: "Nhật ký · Coach · Habits · Learning"
- [ ] **0177.** Dynamic stats: entries count + streak
- [ ] **0178.** CTA: "Vào Journal →"
- [ ] **0179.** 🎮 Arcade card: purple gradient, icon 🎮, "Trade Arcade" title
- [ ] **0180.** Subtitle: "20 Games · Predictions · Leaderboard"
- [ ] **0181.** Dynamic stats: level + XP + rank
- [ ] **0182.** CTA: "Chơi ngay →"
- [ ] **0183.** Both cards are Links
- [ ] **0184.** Bottom XP progress bar
- [ ] **0185.** Hover: scale(1.02) + shadow
- [ ] **0186.** Test: click Journal → /journal
- [ ] **0187.** Test: click Arcade → /arcade
- [ ] **0188.** Mobile: cards stack
- [ ] **0189.** Test with new user (0 XP, 0 entries)
- [ ] **0190.** npm run build → 0 errors
- [ ] **0191.** Commit: "feat: board selection"
- [ ] **0192.** Mark Phase 6 complete

---

## Phase 7 — Journal: Dashboard + Write + History

> **Goal:** Trader Dashboard with KPIs + grade, journal writing, history.

- [ ] **0193.** Create journal/layout.tsx — sidebar/tabs: Dashboard, Write, History, Coach, Habits, Test, Learn
- [ ] **0194.** Create journal/page.tsx — TRADER DASHBOARD (not just a list)
- [ ] **0195.** Create helper: src/lib/trader-metrics.ts
- [ ] **0196.** Write calcWinRate(journals) — count result='win' / total post_trade
- [ ] **0197.** Write calcPlanAdherence(journals) — yes=100%, partial=50%, no=0%, average
- [ ] **0198.** Write calcEmotionScore(journals) — map emoji→1-6, compute avg + stability
- [ ] **0199.** Write calcHabitScore(habitsLog, totalHabits) — % completed this week
- [ ] **0200.** Write calcTraderGrade(metrics) — weighted formula → A+ to F
- [ ] **0201.** Grade formula: WR×0.2 + Plan×0.25 + Emotion×0.15 + Journal×0.2 + Habit×0.2
- [ ] **0202.** Dashboard: 6 KPI cards row (Win Rate, Plan Adherence, Emotion, Streak, Habits, Grade)
- [ ] **0203.** KPI card component: label, value, trend arrow (up/down vs last period)
- [ ] **0204.** Trader Grade: large letter grade with color (A=emerald, B=blue, C=amber, D/F=red)
- [ ] **0205.** Emotion Trend Chart: Recharts AreaChart, last 30 days, color bands (red/yellow/green)
- [ ] **0206.** Win/Loss Bar Chart: green/red bars per week, last 12 weeks, win rate line overlay
- [ ] **0207.** Plan Adherence Donut: Recharts PieChart (Yes/Partial/No segments)
- [ ] **0208.** Time period selector: 7d / 30d / 90d / All-time (affects all charts)
- [ ] **0209.** Recent activity feed: last 10 activities with type badge + timestamp
- [ ] **0210.** Quick actions row: Write, History, AI Coach, Habits buttons
- [ ] **0211.** Test dashboard with 0 data (graceful empty states)
- [ ] **0212.** Test dashboard with sample data (verify charts render)
- [ ] **0213.** Create journal/write/page.tsx — "use client"
- [ ] **0214.** Tab selector: Pre-Trade / Post-Trade / Daily
- [ ] **0215.** Pre-trade: thesis, invalidation, emotion (6 emoji), fits rules
- [ ] **0216.** Trade Setup panel: symbol dropdown, direction toggle (LONG/SHORT)
- [ ] **0217.** Entry/SL/TP price inputs with "Lấy giá ticker" button each
- [ ] **0218.** "Lấy giá ticker" → calls getPrice(symbol) → auto-fills field
- [ ] **0219.** R:R auto-calculator: updates live as entry+SL+TP change
- [ ] **0220.** Visual R:R bar: red (SL distance) vs green (TP distance)
- [ ] **0221.** Post-trade: same trade fields + result (Win/Loss/BE) + close_price + actual R:R
- [ ] **0222.** Plan followed, went well, would change, lesson, emotion
- [ ] **0223.** Daily review: markets, setups, trades vs missed, mood, tomorrow focus
- [ ] **0224.** Emoji selector: 😤😰😐😊😎🔥 with ring highlight on selected
- [ ] **0225.** handleSubmit: build JSONB content, insert journals, award XP, update streak
- [ ] **0226.** Success toast → redirect to /journal
- [ ] **0227.** Create journal/history/page.tsx — fetch journals DESC
- [ ] **0228.** Filter tabs: All / Pre / Post / Daily
- [ ] **0229.** Search bar (text search across content JSONB)
- [ ] **0230.** Entry card: type badge + date + emoji + preview text
- [ ] **0231.** Click to expand (accordion)
- [ ] **0232.** Emotion distribution chart (Recharts BarChart, last 30 days)
- [ ] **0233.** Test: write all 3 types → dashboard KPIs update
- [ ] **0234.** Test: history shows entries with correct filters
- [ ] **0235.** Test: Trader Grade calculates correctly
- [ ] **0236.** Mobile responsive check (dashboard charts stack)
- [ ] **0237.** npm run build → 0 errors
- [ ] **0238.** Commit: "feat: trader dashboard + journal write + history"
- [ ] **0239.** Mark Phase 7 complete

---

## Phase 8 — Journal: AI Coach + Rule Insights + Habits

> **Goal:** AI-powered coaching (OpenRouter), 50 rule-based insights, habit tracker.

- [ ] **0240.** Create src/lib/gamification.ts — levels, badges, awardXP, updateStreak, checkBadges
- [ ] **0241.** Create src/lib/coach-insights.ts — 50 rules (Behavior 15, Discipline 10, Positive 10, Tips 10, Reminders 5)
- [ ] **0242.** Each rule: id, category, priority, message, condition(userData), actionLink
- [ ] **0243.** Write evaluateInsights(userData) → sorted active insights array
- [ ] **0244.** Create src/lib/ai-client.ts — OpenRouter API wrapper
- [ ] **0245.** Write callAI(messages, options) — fetch to AI_API_BASE_URL/chat/completions
- [ ] **0246.** Pass model (AI_MODEL env var), messages, temperature, max_tokens
- [ ] **0247.** Handle streaming response (ReadableStream + TextDecoder)
- [ ] **0248.** Error handling with fallback message
- [ ] **0249.** Create src/app/api/ai/coach/route.ts — POST handler
- [ ] **0250.** Verify auth (getUser), rate limit 20 req/day per user
- [ ] **0251.** Build system prompt: coaching persona, Vietnamese, never recommend trades
- [ ] **0252.** Include user context: last 30 journals, win rate, plan adherence, emotions, personality
- [ ] **0253.** Call AI, stream response back to client
- [ ] **0254.** Save both user + assistant messages to ai_conversations table
- [ ] **0255.** Create journal/coach/page.tsx — "use client", 2-layer design
- [ ] **0256.** Layer 1 (top): Rule-based insights cards with priority pills
- [ ] **0257.** Each insight: 🔴🟡🔵🟢 pill + message + action button + dismiss/snooze
- [ ] **0258.** Dismiss → insert coach_insights_log, Snooze → snoozed_until = now + 24h
- [ ] **0259.** Layer 2 (below): AI Coach with 4 tabs
- [ ] **0260.** Tab 1 — Chat: message list + textarea input + send button
- [ ] **0261.** Streaming: typewriter effect character-by-character
- [ ] **0262.** Load conversation history from ai_conversations on page open
- [ ] **0263.** Tab 2 — Weekly Review: fetch or generate ai_reviews for this week
- [ ] **0264.** If no review for current week → "Generate" button → calls AI with week's data
- [ ] **0265.** Cache result in ai_reviews table (UNIQUE per user+period)
- [ ] **0266.** Display: performance summary, patterns, strengths, improvements, next week focus
- [ ] **0267.** Tab 3 — Emotion Analysis: AI analyzes emotion trends from journals
- [ ] **0268.** Prompt: which emotions precede wins vs losses, FOMO/tilt detection
- [ ] **0269.** Tab 4 — Quick Ask: 5 pre-built prompt buttons
- [ ] **0270.** "Am I overtrading?", "Analyze losing patterns", "What to improve?", "Strongest edge?", "Change approach?"
- [ ] **0271.** Click → sends pre-built prompt with user context → stream response
- [ ] **0272.** AI Coach gating: require Level 2+ (need some journal data first)
- [ ] **0273.** Lock screen for users below Level 2 with progress indicator
- [ ] **0274.** Create journal/habits/page.tsx — "use client"
- [ ] **0275.** Define DEFAULT_HABITS (12 habits × 4 groups: pre/during/post/weekly)
- [ ] **0276.** Fetch today's habits_log, render grouped checkboxes
- [ ] **0277.** Check/uncheck → insert/delete habits_log + award 5 XP
- [ ] **0278.** Monthly calendar heatmap (7-col grid, color by density)
- [ ] **0279.** Month navigation (prev/next arrows)
- [ ] **0280.** Current streak per habit displayed
- [ ] **0281.** Define 15 challenges (5 categories × 3 each)
- [ ] **0282.** Join challenge → track days → complete = 100 XP + badge
- [ ] **0283.** Wire awardXP + updateStreak + checkBadges into journal write (Phase 7)
- [ ] **0284.** Test: rule-based insights show for new user
- [ ] **0285.** Test: dismiss and snooze work
- [ ] **0286.** Test: AI Chat sends message → streams response
- [ ] **0287.** Test: Weekly Review generates and caches
- [ ] **0288.** Test: Quick Ask buttons work
- [ ] **0289.** Test: habits calendar renders correctly
- [ ] **0290.** Test: XP appears in top bar after actions
- [ ] **0291.** Test: rate limit blocks after 20 AI requests
- [ ] **0292.** npm run build → 0 errors
- [ ] **0293.** Commit: "feat: AI coach + rule insights + habits"
- [ ] **0294.** Mark Phase 8 complete

---

## Phase 9 — Journal: Trader Test + Learning

> **Goal:** 25-question personality test + article library.

- [ ] **0295.** Create src/lib/trader-test.ts — 40 questions, 4 dimensions, 16 archetypes
- [ ] **0296.** Write calculatePersonality(answers) function
- [ ] **0297.** Create journal/test/page.tsx — "use client"
- [ ] **0298.** Check if personality exists (show results if so)
- [ ] **0299.** Progress bar X/40
- [ ] **0300.** Question display + 4 option buttons
- [ ] **0301.** Auto-advance on selection (300ms)
- [ ] **0302.** Back button
- [ ] **0303.** On complete: calculate, save to user_profiles.personality
- [ ] **0304.** Award +150 XP + self_aware badge
- [ ] **0305.** Results: archetype name, description, strengths, weaknesses
- [ ] **0306.** Create journal/learn/page.tsx — fetch learning_articles
- [ ] **0307.** Category tabs: Psychology, Risk, Charts, Structure, Discipline
- [ ] **0308.** Article cards: title, category, difficulty, reading_time
- [ ] **0309.** Create journal/learn/[slug]/page.tsx — article detail
- [ ] **0310.** "Mark as Read" button → +10 XP (cap 3/day)
- [ ] **0311.** Test full personality test
- [ ] **0312.** Test learning library
- [ ] **0313.** Test XP awards
- [ ] **0314.** npm run build → 0 errors
- [ ] **0315.** Commit: "feat: trader test and learning"
- [ ] **0316.** Journal Board COMPLETE ✅
- [ ] **0317.** Mark Phase 9 complete

---

## Phase 10 — Arcade: Core Foundation

> **Goal:** Build ALL reusable game systems before any game.

- [ ] **0318.** Create src/lib/arcade/ folder
- [ ] **0319.** Create src/lib/arcade/market-engine.ts
- [ ] **0320.** Define Candle interface: { time, open, high, low, close, volume }
- [ ] **0321.** Write fetchKlines(symbol, interval, limit) — Binance REST API
- [ ] **0322.** Write fetchPrice(symbol) — current ticker price
- [ ] **0323.** Write getRandomHistoricalWindow(symbol, count) — random past segment
- [ ] **0324.** Write generateSimulatedCandles(basePrice, count) — fallback
- [ ] **0325.** Implement 5-min cache with Map + timestamp
- [ ] **0326.** Define SYMBOLS constant: 8 crypto symbols (data source only)
- [ ] **0327.** Define FAKE_SYMBOLS pool: 40+ names (XAUUSD, EURUSD, AAPL, TSLA, DAX40, NIKKEI, CRUDE_OIL, etc.)
- [ ] **0328.** Define FAKE_TIMEFRAMES: M1, M5, M15, M30, H1, H4, D1, W1
- [ ] **0329.** Write getGameDisplay(realSymbol) → returns { fakeSymbol, fakeTimeframe } randomly
- [ ] **0330.** All 20 games use getGameDisplay() — never show real Binance symbol to user
- [ ] **0331.** Test: fetchKlines returns valid candle data
- [ ] **0332.** Test: cache prevents duplicate API calls
- [ ] **0333.** Test: fallback works when API down
- [ ] **0334.** Create src/lib/arcade/rhythm-engine.ts
- [ ] **0335.** Define Beat interface: { time, type, intensity, candle }
- [ ] **0336.** Write setBPM(bpm) — configure beats per minute (60-180)
- [ ] **0337.** Write mapCandlesToBeats(candles) — convert chart to beat sequence
- [ ] **0338.** Volume spikes → accent beats, reversals → pattern breaks, breakouts → drops
- [ ] **0339.** Write onBeat(callback) — register beat listener
- [ ] **0340.** Write getAccuracy(hitTime, beatTime) → perfect/good/ok/miss
- [ ] **0341.** Timing: perfect ±50ms, good ±100ms, ok ±200ms, miss >200ms
- [ ] **0342.** Write start() / stop() / pause() / resume()
- [ ] **0343.** Use requestAnimationFrame for precise timing (not setInterval)
- [ ] **0344.** Test: BPM accuracy (play at 60BPM, verify 1 beat/second)
- [ ] **0345.** Create src/lib/arcade/progression.ts
- [ ] **0346.** Import gamification functions from lib/gamification.ts
- [ ] **0347.** Write recordGameScore(userId, slug, score, total, maxXP)
- [ ] **0348.** Calculate XP: Math.round(score/total * maxXP)
- [ ] **0349.** Check daily cap: sum today game_scores XP, cap at 50
- [ ] **0350.** Insert game_scores row
- [ ] **0351.** Call awardXP with source="arcade"
- [ ] **0352.** Update gamification_state.games_played++
- [ ] **0353.** Create src/components/arcade/TradingHUD.tsx
- [ ] **0354.** "use client" — interactive wrapper
- [ ] **0355.** Props: balance, score, onBuy, onSell, onHold, onPause, children
- [ ] **0356.** Top bar: 💰 balance + ⭐ score + ⏸ pause + ⚙ settings
- [ ] **0357.** Center: {children} — game content area
- [ ] **0358.** Bottom: 3 large buttons: BUY (green) · HOLD (gray) · SELL (red)
- [ ] **0359.** Buttons: min-h-16, touch-friendly, with haptic-like visual feedback
- [ ] **0360.** Responsive: full-height on mobile, max-width 800px on desktop
- [ ] **0361.** Animate score changes (counter animation)
- [ ] **0362.** Create src/components/arcade/CandleChart.tsx
- [ ] **0363.** SVG-based candlestick rendering
- [ ] **0364.** Props: candles[], width, height, highlight?, showVolume?, scrollSpeed?
- [ ] **0365.** Green candles (close > open), red candles (close < open)
- [ ] **0366.** Wicks as thin lines, body as rectangles
- [ ] **0367.** Volume bars at bottom (optional, opacity-scaled)
- [ ] **0368.** Support for scrolling left-to-right (rhythm games)
- [ ] **0369.** Create src/components/arcade/ChartOverlays.tsx
- [ ] **0370.** Moving average lines (50, 200)
- [ ] **0371.** S/R horizontal dashed lines
- [ ] **0372.** Bollinger Bands
- [ ] **0373.** Pattern overlays (transparent fill)
- [ ] **0374.** Create src/lib/arcade/feedback.ts
- [ ] **0375.** Write flashScreen(color, duration) — CSS overlay flash
- [ ] **0376.** Write shakeScreen(intensity, duration) — CSS transform shake
- [ ] **0377.** Write playSound(type) — Web Audio API: chime, buzz, swoosh, cash
- [ ] **0378.** Write spawnParticles(type, position) — CSS particle burst
- [ ] **0379.** Write animateCombo(count) — escalating visual effects
- [ ] **0380.** Define accuracy-to-feedback mapping:
- [ ] **0381.**   perfect → emerald flash + chime + particle
- [ ] **0382.**   good → subtle pulse + soft tone
- [ ] **0383.**   miss → shake + buzz
- [ ] **0384.**   combo → escalating pitch + fire
- [ ] **0385.** Create src/lib/arcade/registry.ts
- [ ] **0386.** Define GameConfig interface: slug, name, category, description, icon, xpRange, rounds
- [ ] **0387.** Define GameRound interface: type-specific per game genre
- [ ] **0388.** Write GAME_REGISTRY Map<string, GameConfig>
- [ ] **0389.** Write registerGame(config)
- [ ] **0390.** Write getGame(slug)
- [ ] **0391.** Write getGamesByCategory(cat)
- [ ] **0392.** Write getAllGames()
- [ ] **0393.** Create src/components/arcade/GameShell.tsx
- [ ] **0394.** "use client" — wraps any game with standard flow
- [ ] **0395.** Props: gameConfig, onComplete, children
- [ ] **0396.** State: phase (splash|playing|results)
- [ ] **0397.** Splash: game name, description, controls, high score, "Bắt đầu"
- [ ] **0398.** Playing: TradingHUD wrapper around game content
- [ ] **0399.** Results: score, accuracy, XP earned, "Chơi lại" / "Game khác" / share card
- [ ] **0400.** Create arcade/page.tsx — arcade home
- [ ] **0401.** Level + XP + streak + missions + category cards + mini leaderboard
- [ ] **0402.** Create arcade/games/page.tsx — game list
- [ ] **0403.** Category tabs: Platformer / Arcade / Tycoon / RPG / Rhythm
- [ ] **0404.** Grid of game cards with icon, name, category pill, XP range
- [ ] **0405.** Create arcade/games/[slug]/page.tsx
- [ ] **0406.** "use client", get slug, load from registry, render GameShell
- [ ] **0407.** Test TradingHUD renders with all 3 buttons
- [ ] **0408.** Test CandleChart with sample data
- [ ] **0409.** Test rhythm engine BPM accuracy
- [ ] **0410.** Test feedback system (flash, shake, sound)
- [ ] **0411.** Test game registry with 1 dummy game
- [ ] **0412.** Test GameShell splash → play → results flow
- [ ] **0413.** npm run build → 0 errors
- [ ] **0414.** Commit: "feat: arcade core foundation"
- [ ] **0415.** Mark Phase 10 complete — foundation ready for 20 games

---

## Phase 11 — Arcade: Viral Games (1-10)

> **Goal:** 10 viral games: platformers, arcade, tycoon, RPG.

- [ ] **0416.** Create src/lib/arcade/games/dead-cat-bounce.ts
- [ ] **0417.** Game 1 logic: 2D gravity, platforms on green candles, collision detection
- [ ] **0418.** Cat sprite jumps on rebounds, falls on gaps, slips on red candles
- [ ] **0419.** Score: distance + coins, XP: 8-15
- [ ] **0420.** Create src/lib/arcade/games/short-squeeze-jumper.ts
- [ ] **0421.** Game 2 logic: vertical scroll, auto-bounce, short interest fuel boosts
- [ ] **0422.** Platforms = closing shorts, gravity = fundamentals pulling down
- [ ] **0423.** Score: height reached, XP: 8-15
- [ ] **0424.** Create src/lib/arcade/games/vix-coaster.ts
- [ ] **0425.** Game 3 logic: side-scroll, speed control on jagged VIX chart
- [ ] **0426.** Too fast on peaks = fly off, too slow = stall, lean to control
- [ ] **0427.** Score: distance survived + smoothness, XP: 8-15
- [ ] **0428.** Create shared 2D physics engine: gravity, collision, velocity
- [ ] **0429.** Test all 3 platformers play correctly
- [ ] **0430.** Create src/lib/arcade/games/balloon-pop.ts
- [ ] **0431.** Game 4 logic: hold to inflate, release to bank, random pop threshold
- [ ] **0432.** 10 rounds, total banked = score, XP: 10-20
- [ ] **0433.** Create src/lib/arcade/games/falling-knife.ts
- [ ] **0434.** Game 5 logic: knife falls along price chart, tap at exact bottom
- [ ] **0435.** Too early = cut (lose), too late = miss, 10 rounds, XP: 8-15
- [ ] **0436.** Test both timing games
- [ ] **0437.** Create src/lib/arcade/games/cooking-mama.ts
- [ ] **0438.** Game 6 logic: order tickets appear, drag BUY/SELL/HOLD to patterns
- [ ] **0439.** Timer countdown, speed + accuracy = profit, XP: 10-20
- [ ] **0440.** Create src/lib/arcade/games/crypto-farmville.ts
- [ ] **0441.** Game 7 logic: plant plots, stake tokens, harvest, weather events
- [ ] **0442.** Different crops = different risk/reward, 5-min session, XP: 10-20
- [ ] **0443.** Create src/lib/arcade/games/margin-minesweeper.ts
- [ ] **0444.** Game 8 logic: grid, flag over-leveraged cells, click mine = game over
- [ ] **0445.** Adjacent cells show leverage ratio clues, XP: 8-15
- [ ] **0446.** Test all 3 simulation games
- [ ] **0447.** Create src/lib/arcade/games/fomo-quest.ts
- [ ] **0448.** Game 9 logic: text tree, choices between discipline and FOMO
- [ ] **0449.** Multiple endings, portfolio value = score, XP: 15-25
- [ ] **0450.** Define story tree: 15-20 decision nodes
- [ ] **0451.** Create src/lib/arcade/games/scam-slayer.ts
- [ ] **0452.** Game 10 logic: walk landscape, encounter enemies
- [ ] **0453.** Rug Pull (boss), Ponzi (minion), Pump Group (trap)
- [ ] **0454.** Identify scam signs to attack, wrong ID = damage, XP: 15-25
- [ ] **0455.** Define 10+ encounters with scam identification mechanics
- [ ] **0456.** Register all 10 games in game registry
- [ ] **0457.** Verify games page shows 10 games in correct categories
- [ ] **0458.** Play each game end-to-end (games 1-10)
- [ ] **0459.** Verify XP awards correctly per game
- [ ] **0460.** Verify daily XP cap (50) works
- [ ] **0461.** Verify game_scores table records plays
- [ ] **0462.** Test on mobile — touch controls work
- [ ] **0463.** Check TradingHUD responsive behavior
- [ ] **0464.** Verify share card renders on results screen
- [ ] **0465.** npm run build → 0 errors
- [ ] **0466.** Commit: "feat: 10 viral games"
- [ ] **0467.** Verify all platformers feel fun (polish jumps, gravity, speed)
- [ ] **0468.** Verify balloon pop tension builds properly
- [ ] **0469.** Verify FOMO Quest story makes sense
- [ ] **0470.** Verify Scam Slayer encounters are educational
- [ ] **0471.** Mark Phase 11 complete — 10/20 games done

---

## Phase 12 — Arcade: Flow State TA Engine (11-20)

> **Goal:** 10 rhythm games using BPM synchronizer.

- [ ] **0472.** Create src/components/arcade/RhythmGameUI.tsx
- [ ] **0473.** Chart scrolls L→R synced with BPM
- [ ] **0474.** Hit zones highlighted on chart
- [ ] **0475.** Combo meter: displays consecutive perfects
- [ ] **0476.** Accuracy indicator: PERFECT/GOOD/OK/MISS floating text
- [ ] **0477.** Score multiplier: combo × base points
- [ ] **0478.** Create src/lib/arcade/games/doji-drumbeat.ts
- [ ] **0479.** Game 11: BPM 60, spot Doji candles (open≈close), tap on close, ignore non-Doji
- [ ] **0480.** Create src/lib/arcade/games/sr-bouncer.ts
- [ ] **0481.** Game 12: BPM 80, hit BUY at support, SELL at resistance, keep beat in channel
- [ ] **0482.** Create src/lib/arcade/games/engulfing-strike.ts
- [ ] **0483.** Game 13: BPM 90, strike heavy bass on bullish engulfing, ignore partial engulfs
- [ ] **0484.** Create src/lib/arcade/games/breakout-breaker.ts
- [ ] **0485.** Game 14: BPM 100, wait for volume beat, smash resistance bricks, false breakout = penalty
- [ ] **0486.** Create src/lib/arcade/games/head-shoulders-waltz.ts
- [ ] **0487.** Game 15: BPM 75 (3/4 waltz), 3 beats per pattern, SHORT on neckline break
- [ ] **0488.** Create src/lib/arcade/games/macd-clash.ts
- [ ] **0489.** Game 16: BPM 110, dual-tap when MACD+Signal cross, correct direction matters
- [ ] **0490.** Test all 6 precision tapping games with rhythm engine
- [ ] **0491.** Verify timing accuracy: ±50ms = perfect
- [ ] **0492.** Create src/lib/arcade/games/ma-groove.ts
- [ ] **0493.** Game 17: BPM 85, hold + drag cursor between 50MA and 200MA, stay in band = score
- [ ] **0494.** Implement drag mechanic: touch/mouse position vs MA band boundaries
- [ ] **0495.** Create src/lib/arcade/games/bollinger-squeeze.ts
- [ ] **0496.** Game 18: BPM 60→120 (accelerating), track narrows, strike on violent expansion
- [ ] **0497.** Implement variable BPM: rhythm engine adjusts tempo over time
- [ ] **0498.** Create src/lib/arcade/games/bull-flag-drumroll.ts
- [ ] **0499.** Game 19: BPM 70→120, hold drumroll during descending flag, smash BUY on breakout
- [ ] **0500.** Implement drumroll mechanic: sustained button hold = combo buildup
- [ ] **0501.** Create src/lib/arcade/games/fvg-magnet.ts
- [ ] **0502.** Game 20: BPM 95, wait for 50% FVG fill, hit BUY at exact retracement point
- [ ] **0503.** Implement FVG visualization: gap highlight between candle bodies
- [ ] **0504.** Test all 4 hold/drag games
- [ ] **0505.** Register all 10 rhythm games in registry
- [ ] **0506.** Verify games page shows all 20 games
- [ ] **0507.** Play each rhythm game end-to-end (games 11-20)
- [ ] **0508.** Verify combo system works across all rhythm games
- [ ] **0509.** Verify scoring matches accuracy (perfect > good > ok > miss)
- [ ] **0510.** Test rhythm games with different BPMs
- [ ] **0511.** Verify chart scrolling syncs with beat
- [ ] **0512.** Verify Web Audio SFX play without lag
- [ ] **0513.** Verify screen shake on miss, flash on perfect
- [ ] **0514.** Test on mobile — touch timing feels responsive
- [ ] **0515.** npm run build → 0 errors
- [ ] **0516.** Commit: "feat: 10 rhythm games — Flow State TA Engine"
- [ ] **0517.** ALL 20 GAMES COMPLETE ✅
- [ ] **0518.** Verify game list shows 20 games across all categories
- [ ] **0519.** Mark Phase 12 complete

---

## Phase 13 — Arcade: Predictions + Leaderboard + Profile

> **Goal:** Daily price predictions, leaderboard, player profile.

- [ ] **0520.** Create src/lib/predictions.ts — symbols, calcAccuracy, xpFromRank
- [ ] **0521.** Create arcade/predict/page.tsx — "use client"
- [ ] **0522.** Fetch current prices for 6 symbols (poll every 30s)
- [ ] **0523.** Per-symbol card: current price, prediction input, reasoning, submit
- [ ] **0524.** Disable after 08:00 UTC deadline
- [ ] **0525.** Show "Đã gửi ✓" for submitted
- [ ] **0526.** handleSubmit: insert community_predictions, +5 XP participation
- [ ] **0527.** "Dự đoán của tôi" tab: history with accuracy, rank, XP
- [ ] **0528.** Create src/app/api/cron/resolve-predictions/route.ts
- [ ] **0529.** Verify CRON_SECRET
- [ ] **0530.** Fetch unresolved predictions
- [ ] **0531.** Get actual close from Binance
- [ ] **0532.** Calculate accuracy per prediction
- [ ] **0533.** Rank by accuracy per symbol
- [ ] **0534.** Award XP by rank (80/60/40/20/5)
- [ ] **0535.** Update rows with actual_price, accuracy, rank, xp_earned
- [ ] **0536.** Generate leaderboard_cache entries
- [ ] **0537.** Create arcade/board/page.tsx — leaderboard
- [ ] **0538.** 3 tabs: Predictions / Games / Overall
- [ ] **0539.** 4 periods: Daily/Weekly/Monthly/All-Time
- [ ] **0540.** Table: Rank (medals top 3), Avatar, Name, Score, Count, Streak
- [ ] **0541.** Highlight current user row in emerald
- [ ] **0542.** Create arcade/profile/page.tsx — player profile
- [ ] **0543.** Level badge (large) + title
- [ ] **0544.** XP bar to next level
- [ ] **0545.** Stats grid: Streak, Games Played, Predictions, Accuracy
- [ ] **0546.** Badge collection: 20 badges (earned=color, locked=gray)
- [ ] **0547.** XP history chart: 30-day bar chart (Recharts)
- [ ] **0548.** Today missions: 4 items with auto-check status
- [ ] **0549.** Define 4 daily missions: m_journal, m_habits, m_game, m_predict
- [ ] **0550.** Create vercel.json with cron: resolve-predictions at "5 0 * * *"
- [ ] **0551.** Test: submit predictions for all 6 symbols
- [ ] **0552.** Test: manually trigger resolve cron
- [ ] **0553.** Test: leaderboard shows data
- [ ] **0554.** Test: profile shows correct stats
- [ ] **0555.** Test: missions auto-check
- [ ] **0556.** npm run build → 0 errors
- [ ] **0557.** Commit: "feat: predictions, leaderboard, profile"
- [ ] **0558.** Mark Phase 13 complete

---

## Phase 14 — Admin + Rewards + IB + Banners + Settings

> **Goal:** Full admin CMS (8 entities), IB auto-unlock system, reward distribution, banner placements, user settings.

- [ ] **0559.** Create (admin)/layout.tsx — sidebar: Articles, Users, Settings, IB Programs, IB Tiers, Rewards, Schedules, Banners
- [ ] **0560.** Create admin/page.tsx — dashboard with counts + recent activity
- [ ] **0561.** Create admin/articles/page.tsx — CRUD for learning_articles
- [ ] **0562.** List + form: title, slug, category, difficulty, content (markdown), publish toggle
- [ ] **0563.** Create admin/users/page.tsx — user list, search, role assign, suspend
- [ ] **0564.** Create admin/settings/page.tsx — key-value editor for site_settings
- [ ] **0565.** Create admin/ib-programs/page.tsx — CRUD for ib_programs
- [ ] **0566.** Form: broker_name, slug, logo upload, description, base_referral_url, commission_type
- [ ] **0567.** Create admin/ib-tiers/page.tsx — CRUD for ib_tiers per program
- [ ] **0568.** Form: program_id (dropdown), tier_name, min_level, commission_rate, referral_url, benefits
- [ ] **0569.** Seed example: Exness Bronze (Lv3), Silver (Lv5), Gold (Lv8)
- [ ] **0570.** Seed example: ICMarkets Standard (Lv4), VIP (Lv7)
- [ ] **0571.** Create admin/rewards/page.tsx — CRUD for rewards
- [ ] **0572.** Form: name, description, reward_type, value (JSONB), image, source, unlock_condition
- [ ] **0573.** Create admin/schedules/page.tsx — CRUD for reward_schedules
- [ ] **0574.** Form: reward_id, frequency (daily/weekly/monthly), target (top_1/3/10), board, date range
- [ ] **0575.** "Preview Winners" button — shows who would win if distributed now
- [ ] **0576.** "Distribute Now" manual trigger button
- [ ] **0577.** Distribution log: history of past distributions with winners
- [ ] **0578.** Create admin/banners/page.tsx — CRUD for banners + placements
- [ ] **0579.** Banner upload to Supabase Storage (banners bucket)
- [ ] **0580.** Placement manager: banner × position × date range × active toggle
- [ ] **0581.** 7 positions: board_selection, journal_sidebar, journal_bottom, arcade_home, game_results, ticker_below, leaderboard_top
- [ ] **0582.** Impressions + clicks counter display per placement
- [ ] **0583.** Create src/components/Banner.tsx — reusable banner display component
- [ ] **0584.** Props: position string → fetches active placement → renders image + link
- [ ] **0585.** Track impression on render, click on click (insert into banner tracking)
- [ ] **0586.** Responsive: mobile/desktop sizes per position
- [ ] **0587.** Place <Banner position="board_selection" /> in /home page
- [ ] **0588.** Place <Banner position="journal_sidebar" /> in journal dashboard
- [ ] **0589.** Place <Banner position="arcade_home" /> in arcade home
- [ ] **0590.** Place <Banner position="game_results" /> in GameShell results screen
- [ ] **0591.** Place <Banner position="ticker_below" /> in app layout below ticker
- [ ] **0592.** Place <Banner position="leaderboard_top" /> in leaderboard page
- [ ] **0593.** Create src/lib/ib-rewards.ts — IB auto-unlock logic
- [ ] **0594.** Write checkIBUnlocks(userId, newLevel) — query ib_tiers, insert user_ib_unlocks
- [ ] **0595.** Wire into awardXP() → after level recalculation → checkIBUnlocks()
- [ ] **0596.** Show notification toast on new IB unlock
- [ ] **0597.** Award +50 XP bonus per IB unlock
- [ ] **0598.** Create (app)/rewards/page.tsx — user rewards hub
- [ ] **0599.** Tab 1: IB Programs — locked/unlocked tiers with progress bars
- [ ] **0600.** Unlocked: show referral link + "Copy link" button
- [ ] **0601.** Locked: show level progress bar (current / required)
- [ ] **0602.** Tab 2: Rewards — earned/claimable/upcoming prizes
- [ ] **0603.** "Nhận thưởng" claim button → update status to 'claimed'
- [ ] **0604.** Create src/app/api/cron/distribute-rewards/route.ts
- [ ] **0605.** Verify CRON_SECRET
- [ ] **0606.** Check reward_schedules: which are due today?
- [ ] **0607.** For each due schedule: query leaderboard, identify winners, insert user_rewards
- [ ] **0608.** Update last_distributed_at timestamp
- [ ] **0609.** Add cron to vercel.json: distribute-rewards at "10 0 * * *"
- [ ] **0610.** Create (app)/settings/page.tsx — user settings
- [ ] **0611.** Display name, avatar upload, email (read-only), change password
- [ ] **0612.** Email notification toggle, delete account, logout
- [ ] **0613.** Test: admin create IB program + tiers
- [ ] **0614.** Test: user levels up → IB auto-unlocks → notification shows
- [ ] **0615.** Test: admin create reward + schedule
- [ ] **0616.** Test: manually distribute → winners get user_rewards
- [ ] **0617.** Test: user claims reward on /rewards page
- [ ] **0618.** Test: admin upload banner → appears at correct position
- [ ] **0619.** Test: banner impressions + clicks tracked
- [ ] **0620.** Test: user settings update correctly
- [ ] **0621.** npm run build → 0 errors
- [ ] **0622.** Commit: "feat: admin, rewards, IB, banners, settings"
- [ ] **0623.** Mark Phase 14 complete

---

## Phase 15 — Testing + Deploy + Polish

> **Goal:** Final testing, Vercel deploy, launch.

- [ ] **0624.** npm run build → 0 errors
- [ ] **0625.** npm run lint → fix warnings
- [ ] **0626.** npx tsc --noEmit → 0 type errors
- [ ] **0627.** Test: Register → Board Selection → Journal → write all 3 types
- [ ] **0628.** Test: Coach insights display
- [ ] **0629.** Test: Habits check/uncheck
- [ ] **0630.** Test: Trader test 40 questions
- [ ] **0631.** Test: Learning library
- [ ] **0632.** Test: Arcade → play 1 game from each category (5 total)
- [ ] **0633.** Test: Rhythm games timing accuracy
- [ ] **0634.** Test: Predictions submit
- [ ] **0635.** Test: Leaderboard renders
- [ ] **0636.** Test: Profile shows XP + badges
- [ ] **0637.** Test: Settings update
- [ ] **0638.** Test: Admin CMS
- [ ] **0639.** Test: All pages mobile responsive
- [ ] **0640.** Lighthouse: homepage 90+
- [ ] **0641.** Create GitHub private repo
- [ ] **0642.** git remote add origin + push
- [ ] **0643.** Vercel: import repo + add all env vars
- [ ] **0644.** Deploy → verify URL loads
- [ ] **0645.** Update Supabase auth URLs
- [ ] **0646.** Test auth on deployed URL
- [ ] **0647.** Test predictions cron on deployed URL
- [ ] **0648.** Add favicon.ico + og-image.png
- [ ] **0649.** Add Open Graph meta tags
- [ ] **0650.** Add robots.txt
- [ ] **0651.** Final commit: "chore: launch VFPilot v2 🚀"
- [ ] **0652.** VFPILOT V2 IS LIVE 🎉

---


## Summary

- **Total steps:** 546
- **Phases:** 15
- **Games:** 20 (10 viral + 10 rhythm)
- **Tables:** 15
- **No:** Dashboard, Capital, Trade Entry, Positions, Risk Engine, AI Analysis, Telegram
