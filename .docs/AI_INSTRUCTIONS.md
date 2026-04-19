# AI Instructions — VFPilot v2

> **Target AI:** Claude Opus 4 via Windsurf IDE

---

## Reading Order (Every Session)

1. `README.md` (2 min)
2. `.docs/AI_INSTRUCTIONS.md` — this file (3 min)
3. `.docs/PROJECT_CONTEXT.md` (5 min)
4. `.docs/PROGRESS.md` — find last step (1 min)
5. `.docs/BUILD_STEPS.md` — resume
6. Reference: `DATABASE_SCHEMA.md`, `DESIGN_SYSTEM.md`, `FEATURE_SPEC.md`

---

## Core Rules

### Rule 1 — Two Boards Only
After login: **Journal** and **Trade Arcade**. No dashboard, no capital, no trade entry, no positions, no risk engine, no AI analysis, no alerts, no ticker, no import, no Telegram.

### Rule 2 — 20 Real Games, Not Quizzes
The arcade has 20 REAL games — platformers, rhythm games, tycoons, RPGs. NOT generic quiz cards. Each game has unique mechanics. See FEATURE_SPEC.md for each game's design.

### Rule 3 — Build Foundation First
Phase 10 builds ALL reusable systems (Market Engine, Rhythm Engine, TradingHUD, Charting Assets, Feedback) BEFORE any game. This is critical — don't skip to individual games.

### Rule 4 — Small Steps + Verify
One step at a time. `npm run build` after every major change. Fix before proceeding.

### Rule 5 — Exact Column Names
Use DATABASE_SCHEMA.md. 24 tables.

### Rule 6 — Vietnamese UI
All user-facing text in Vietnamese. Technical terms stay English.

### Rule 7 — TypeScript Strict
No implicit `any`. No `@ts-ignore`.

### Rule 8 — File Size < 400 Lines
Split if larger. Each game should be its own file.

### Rule 9 — AI for Coaching Only
AI (OpenRouter) is used for: (1) AI Coach in Journal Board — analyzing journals, emotions, habits, giving personalized coaching. (2) Future quiz generation.
AI is NOT used for: chart analysis, news analysis, trade recommendations, image processing. AI Coach reads journal TEXT only, never images.

### Rule 10 — No Telegram
Zero Telegram. No bot, no mini app, no notifications.

### Rule 11 — Vercel Hobby
1 cron (resolve-predictions). No heavy packages.

---

## DO NOT

- Build capital management, trade entry, positions, risk engine
- Build AI chart/image analysis or AI news analysis
- Build Telegram anything
- Build price alerts (auto-triggered notifications)
- Build data import
- Build generic quiz cards for games (build REAL game mechanics)
- Skip the Core Foundation phase
- Use CSS game frameworks (keep it SVG/Canvas/CSS)
- Show real Binance symbols in games (use FAKE_SYMBOLS pool)

---

## Data Architecture

**Ticker display:** TradingView Ticker Tape Widget (iframe, free)
**Journal SL/TP prices:** Binance Spot + Futures (XAUUSDT) + freeforexapi.com (forex)
**Game candle data:** Binance Spot API only → label with FAKE symbol names
**Predictions resolve:** Binance + freeforexapi (real prices)
**Trader Test:** 40 questions (NOT 25), 4 dimensions × 10 each

---

## Game Architecture

Each of the 20 games follows this pattern:

```
src/lib/arcade/games/[slug].ts     ← Game logic + round generation
src/components/arcade/TradingHUD    ← Shared wrapper (all games)
src/components/arcade/GameShell     ← Splash → Play → Results flow
src/components/arcade/CandleChart   ← Shared chart rendering
src/lib/arcade/rhythm-engine.ts     ← Shared (games 11-20 only)
src/lib/arcade/market-engine.ts     ← Shared data source
src/lib/arcade/feedback.ts          ← Shared juice effects
```

Games 1-10 each have unique mechanics (physics, timing, resource, narrative).
Games 11-20 ALL use the rhythm engine with different BPMs and patterns.
