# VFPilot — Trading Journal & Arcade

> **Two paths. One mission.** Become a better trader through reflection and play.

---

## 🎯 What is VFPilot?

After login, users see **two board cards** — pick one:

```
┌──────────────────────────┐     ┌──────────────────────────┐
│                          │     │                          │
│   📓 JOURNAL             │     │   🎮 TRADE ARCADE        │
│                          │     │                          │
│   Trader Dashboard       │     │   20 Trading Games       │
│   AI Coach (OpenRouter)  │     │   Price Predictions      │
│   Nhật ký giao dịch      │     │   Leaderboard & XP       │
│   Trading Habits         │     │   Badges & Streaks       │
│   Trader Personality     │     │                          │
│   Learning Library       │     │                          │
│                          │     │                          │
│       [Enter →]          │     │       [Play →]           │
│                          │     │                          │
└──────────────────────────┘     └──────────────────────────┘
```

**📓 Journal Board** — Trader Dashboard (KPIs, Grade A-F), AI Coach, journal, habits, learning.
**🎮 Trade Arcade** — 20 real games (platformers, rhythm, tycoon, RPG), predictions, leaderboard.

That's it. Two doors. Simple.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth + @supabase/ssr |
| Hosting | Vercel (Hobby) |
| AI | OpenRouter (AI Coach + quiz gen) |
| Charts | Recharts |
| Icons | Lucide React |
| Price Data | Binance API (public) |

**Removed from v1:** Capital Management, Trade Entry, Positions, Risk Engine, AI Chart Analysis, News Analysis, Price Alerts, Live Ticker, Import Engine, Telegram, Admin CMS (12 → 3).

**Added in v2:** Trader Dashboard (KPIs + Grade), AI Coach (OpenRouter), 20 real games with unique mechanics.

---

## 📂 Project Structure

```
VFPilot/
├── .docs/                    # AI build instructions (9 files)
├── src/
│   ├── app/
│   │   ├── (public)/         # Homepage + About
│   │   ├── (auth)/           # Login + Register
│   │   ├── (app)/
│   │   │   ├── home/         # Board selection (2 cards)
│   │   │   ├── journal/      # Journal Board pages
│   │   │   │   ├── page.tsx  # Trader Dashboard (KPIs, Grade, Charts)
│   │   │   │   ├── write/    # New journal entry
│   │   │   │   ├── history/  # Past entries
│   │   │   │   ├── coach/    # AI Coach + Rule Insights
│   │   │   │   ├── habits/   # Trading Habits
│   │   │   │   ├── test/     # Trader Personality
│   │   │   │   └── learn/    # Learning Library
│   │   │   ├── rewards/      # IB programs + earned prizes
│   │   │   └── arcade/       # Trade Arcade pages
│   │   │       ├── games/    # 20 real games
│   │   │       ├── predict/  # Price predictions
│   │   │       ├── board/    # Leaderboard
│   │   │       └── profile/  # XP, badges, streaks
│   │   ├── (admin)/          # Admin CMS (8 entities: articles, users, IB, rewards, banners)
│   │   └── api/              # AI coach + cron + rewards routes
│   ├── components/
│   │   └── arcade/           # TradingHUD, CandleChart, GameShell
│   ├── lib/
│   │   ├── supabase/
│   │   ├── ai-client.ts      # OpenRouter wrapper
│   │   ├── gamification.ts
│   │   ├── coach-insights.ts # 50 rule-based insights
│   │   ├── trader-metrics.ts # Dashboard KPI calculations
│   │   └── arcade/           # Game engines + 20 games
│   │       ├── market-engine.ts
│   │       ├── rhythm-engine.ts
│   │       ├── feedback.ts
│   │       └── games/        # 20 game files
│   └── middleware.ts
├── supabase/migrations/
├── .env.local.example
├── .gitignore
└── vercel.json
```

---

## 📋 Build Phases (15 phases, 1000 steps)

| Phase | Focus | Steps |
|-------|-------|-------|
| 1 | Environment Setup | 0001–0060 |
| 2 | Supabase + Database | 0061–0130 |
| 3 | Next.js Bootstrap | 0131–0200 |
| 4 | Public Website (Homepage + About) | 0201–0270 |
| 5 | Auth (Login + Register) | 0271–0330 |
| 6 | Board Selection Page | 0331–0380 |
| 7 | Journal — Dashboard + Write + History | 0381–0450 |
| 8 | Journal — AI Coach + Insights + Habits | 0451–0530 |
| 9 | Journal — Trader Test & Learn | 0531–0600 |
| 10 | Arcade — Core Foundation (engines, HUD) | 0601–0680 |
| 11 | Arcade — Viral Games 1-10 | 0681–0760 |
| 12 | Arcade — Flow State TA 11-20 (rhythm) | 0761–0840 |
| 13 | Arcade — Predictions & Leaderboard | 0841–0910 |
| 14 | Admin + Rewards + IB + Banners + Settings | 0911–0960 |
| 15 | Testing + Deploy + Polish | 0961–1000 |

---

## 🔑 Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_APP_URL=http://localhost:3000
CRON_SECRET=random-64-chars
AI_API_BASE_URL=https://openrouter.ai/api/v1
AI_API_KEY=sk-or-v1-...
AI_MODEL=z-ai/glm-4.5-air:free
```

---

## 🤖 AI Dev Notes

Built with **Windsurf + Claude Opus**. Read `.docs/` folder first at every session. Follow `BUILD_STEPS.md` one step at a time.
