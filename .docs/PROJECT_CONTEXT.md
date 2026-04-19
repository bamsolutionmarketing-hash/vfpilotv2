# Project Context — VFPilot v2

---

## The Pivot

VFPilot v1 was over-engineered: dashboard, capital management, trade entry, positions, risk engine, AI analysis, alerts, ticker, import, Telegram, 12-entity admin. Too many features, too much complexity.

**VFPilot v2** strips everything down to two core experiences:

1. **📓 Journal Board** — reflection + learning + habits
2. **🎮 Trade Arcade** — 20 games + predictions + leaderboard

**Removed entirely:**
- ❌ Dashboard (replaced by board selection)
- ❌ Capital Management
- ❌ Trade Entry / Positions / Close flow
- ❌ Risk Engine
- ❌ AI Chart Analysis (no image processing)
- ❌ AI News Analysis
- ❌ Price Alerts
- ❌ Live Ticker
- ❌ Data Import
- ❌ Telegram Bot & Mini App
- ❌ Complex Admin CMS (12 → 3 entities)
- ❌ Onboarding wizard (simplified to profile setup)
- ❌ Business Models (4 archetypes removed — too complex for users)

**Kept & Expanded:**
- ✅ **Trader Dashboard** — KPIs, win rate, plan adherence, emotion trends, Trader Grade (A+ to F)
- ✅ Journal (3 types: pre-trade, post-trade, daily review)
- ✅ **AI Coach** — OpenRouter-powered coaching: chat, weekly review, emotion analysis, quick ask
- ✅ Coach Insights (50 rule-based insights, instant, no API call)
- ✅ Trading Habits (calendar heatmap, 30-day challenges)
- ✅ Trader Personality Test (40 questions, 16 archetypes)
- ✅ Learning Library (structured articles)
- ✅ 20 Real Games (platformers, rhythm, tycoon, RPG — not generic quizzes)
- ✅ Price Predictions (6 symbols, daily)
- ✅ Leaderboard (daily/weekly/monthly/all-time)
- ✅ Gamification (XP, 11 levels, 20 badges, streaks, missions)

---

## User Flow

```
Landing Page → Login/Register → Board Selection
                                      │
                          ┌───────────┴───────────┐
                          │                       │
                     📓 Journal              🎮 Trade Arcade
                          │                       │
                    ┌─────┼─────┐           ┌─────┼─────┐
                    │     │     │           │     │     │
                Dashboard Coach Habits    Games  Predict  Board
                    │     │     │           │     │     │
                 Write  Test  Learn     [slug] Profile Leaderboard
```

User can switch boards anytime via top nav toggle. No onboarding wizard — just register and pick a board.

---

## Target Users

**Primary — Vietnamese retail traders (age 25-45)**
- Side-income traders with full-time jobs
- Want to improve but don't have a system
- Use broker apps only, no journaling habit
- Like gamification (Vietnamese market loves game mechanics)

**How VFPilot helps:**
- Journal forces reflection → fewer repeated mistakes
- Habits build discipline → consistent routines
- Arcade teaches concepts → painless education
- Predictions build intuition → market feel without risk
- Gamification keeps them coming back → daily streaks

---

## Company: VF Caput

Vietnamese trading company in HCMC. Two lines:
1. **EA Development** — Expert Advisors for MetaTrader
2. **VFPilot Platform** — this app

Revenue: EA licensing + broker affiliate + VFPilot Pro (future)

---

## Architecture Decisions

| Decision | Why |
|----------|-----|
| Next.js 14 App Router | RSC, server actions, Vercel integration |
| Supabase | Postgres + Auth + RLS, free tier generous |
| Vercel Hobby | Free, daily crons sufficient |
| No Telegram | Adds complexity, low ROI for v2 scope |
| No AI chart/news analysis | No image processing — AI reads journal text only |
| AI Coach via OpenRouter | Free tier Z.ai GLM-4.5-Air for coaching chat, reviews, emotion analysis |
| Trader Dashboard in Journal | KPIs, win rate, grade A-F — users need self-assessment |
| Live Ticker (TradingView + APIs) | TradingView Widget display + Binance/forex APIs for code data |
| Journal SL/TP from ticker | Entry/SL/TP fields auto-fill from live prices, R:R auto-calc |
| 40-question Trader Test | Deeper than 25Q → builds user trust ("this app is serious") |
| 20 real games (not quizzes) | Platformers, rhythm, tycoon, RPG — unique mechanics each |
| Fake symbol names in games | Real Binance candles + fake labels (XAUUSD, AAPL, DAX) = diversity |
| No Business Models | Too complex — users just want journal or games |
| No onboarding wizard | Register → pick board → go. Friction = churn |
| 24 database tables | Down from 28. Added ai_conversations + ai_reviews |

---

## Design Language

- **Dark theme only** (phase 1)
- **Primary:** Emerald `#00D4A5`
- **Board Selection:** Two large cards, full-width on mobile, side-by-side desktop
- **Journal Board:** Calm, reflective feel — softer gradients, serif-like headings
- **Trade Arcade:** Energetic, game-like — neon accents, bold numbers, motion
- **Vietnamese-first** — technical terms in English (P&L, R:R)

---

## Gamification (Shared Across Both Boards)

XP earned in both boards feeds the same profile:

| Source | XP |
|--------|----|
| Write journal | +20 |
| Daily review | +30 |
| Complete habit | +5 |
| Finish trader test | +150 |
| Play game | +5-10 (capped 30/day) |
| Win prediction | +20-80 |
| Daily mission | +10-20 |
| Streak (7 day) | +100 |

**11 Levels:** Intern → Trainee → Junior → Trader → Senior → PM → FM → Partner → MD → CIO → Legend

**Badges:** 20 total (simplified from 26)

**Streaks:** Any activity in either board counts.

---

## Success Metrics

- **DAU:** 30%+ of registered users
- **D30 Retention:** 40%+
- **Avg session:** 8+ min
- **Journal entries/week:** 3+ per active user
- **Games played/week:** 10+ per active user
- **Prediction submissions:** 50%+ daily participation
