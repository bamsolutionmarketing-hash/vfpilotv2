# Decisions Log — VFPilot v2

## DEC-001 — Pivot to 2-Board Architecture
**Status:** Accepted
After login → 2 cards: Journal or Trade Arcade. Nothing else.

## DEC-002 — Remove Trade Execution Features
**Status:** Accepted
Removed: Dashboard (old), Capital, Trade Entry, Positions, Risk Engine, Alerts, Ticker, Import.

## DEC-003 — Remove Telegram
**Status:** Accepted
No bot, no mini app, no notifications via Telegram.

## DEC-004 — Trader Dashboard in Journal Board
**Status:** Accepted
Journal Home IS a dashboard: Win Rate, Plan Adherence, Emotion Score, Habit Score, 
Trader Grade (A+ to F). Charts: emotion trend, win/loss bars, plan adherence donut.

## DEC-005 — AI Coach via OpenRouter
**Status:** Accepted
AI reads journal entries, habits, emotions, personality to provide personalized coaching.
4 tabs: Chat, Weekly Review, Emotion Analysis, Quick Ask.
Model: Z.ai GLM-4.5-Air (free tier). Rate limit: 20 req/day.
NO image analysis. NO chart analysis. AI reads TEXT only.

## DEC-006 — 20 Real Games, Not Quizzes
**Status:** Accepted
Platformers, rhythm games, tycoon sims, RPGs, text adventures.
Each game has unique mechanics. NOT generic quiz cards.
Core Foundation (engines, HUD, charting, feedback) built first.

## DEC-007 — Rhythm Games for Pattern Recognition
**Status:** Accepted
Games 11-20 use BPM Synchronizer for flow-state TA learning.
Doji, Engulfing, H&S, MACD, Bollinger, Bull Flag, FVG patterns.

## DEC-008 — 17 Database Tables
**Status:** Accepted
15 base + ai_conversations + ai_reviews = 17 total.

## DEC-009 — No Onboarding Wizard
**Status:** Accepted
Register → pick board → go. Zero friction.

## DEC-010 — Simplified Admin (3 entities)
**Status:** Accepted
Articles, Users, Site Settings only.

## DEC-011 — Live Price Ticker (TradingView + APIs)
**Status:** Accepted
TradingView Widget for display (free, all symbols). Binance + freeforexapi for code data.
Ticker visible across both boards. "Dùng giá này" button fills journal SL/TP.

## DEC-012 — Journal Connected to Ticker for SL/TP
**Status:** Accepted
Pre-trade and post-trade journals include Entry/SL/TP price fields.
Users can pull live price from ticker into fields. R:R auto-calculated.
New DB columns: entry_price, sl_price, tp_price, rr_ratio, close_price, actual_rr.

## DEC-013 — Trader Test 40 Questions (not 25)
**Status:** Accepted
40 questions = 4 dimensions × 10 each. Takes 12-18 min.
Deeper assessment builds user trust in the platform. "This app is serious."

## DEC-014 — Fake Symbol Names in Games
**Status:** Accepted
Games fetch real candle data from Binance (crypto only), but display fake symbol names
(XAUUSD, EURUSD, AAPL, NIKKEI, etc.) and fake timeframes (M5, H1, D1).
40 symbols × 8 timeframes = 320 visual combinations from 8 data feeds.
Reason: Candlestick patterns are universal across assets at small timeframes.

## DEC-015 — IB Auto-Unlock by Journal Level
**Status:** Accepted
Admin configures broker IB programs with tiered levels. When user levels up,
system auto-checks and unlocks eligible IB tiers. +50 XP bonus per unlock.

## DEC-016 — Scheduled Reward Distribution (Daily/Weekly/Monthly)
**Status:** Accepted
Admin creates reward schedules. Cron distributes to winners automatically.
Supports daily (top 1), weekly (top 3), monthly (top 10) across boards.
Users claim rewards on /rewards page.

## DEC-017 — Banner Placement System
**Status:** Accepted
7 banner positions across the app. Admin manages banners + placements.
Impression/click tracking. A/B testing via rotation on same position.

## DEC-018 — Admin Expanded to 8 Entities
**Status:** Accepted
From 3 entities to 8: Articles, Users, Settings, IB Programs, IB Tiers,
Rewards, Reward Schedules, Banners. Full CMS control for monetization.
