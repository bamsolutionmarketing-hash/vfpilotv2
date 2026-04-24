/**
 * Local Historical Data for VFPilot Arcade
 * Pre-defined scenarios to avoid live API calls.
 */

export interface HistoricalCandle {
  open: number
  high: number
  low: number
  close: number
}

export interface NewsEvent {
  index: number
  title: string
  content: string
  type: 'bullish' | 'bearish' | 'neutral'
}

export interface Scenario {
  id: string
  name: string
  asset: string
  period: string
  description: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  data: HistoricalCandle[]
  news?: NewsEvent[]
}

export const HISTORICAL_SCENARIOS: Scenario[] = [
  {
    id: 'moon_mission_2021',
    name: 'Moon Mission 2021',
    asset: 'BTC/USDT',
    period: 'Early 2021',
    description: 'Catch the parabolic trend during the massive institutional adoption phase.',
    difficulty: 'Easy',
    data: [
      { open: 32000, high: 33500, low: 31800, close: 33200 },
      { open: 33200, high: 34800, low: 33000, close: 34500 },
      { open: 34500, high: 34600, low: 33800, close: 34100 },
      { open: 34100, high: 35800, low: 34000, close: 35600 },
      { open: 35600, high: 38500, low: 35400, close: 38200 },
      { open: 38200, high: 41000, low: 37800, close: 40500 },
      { open: 40500, high: 42000, low: 39500, close: 41800 },
      { open: 41800, high: 43500, low: 41000, close: 43000 },
      { open: 43000, high: 44800, low: 42500, close: 44500 },
      { open: 44500, high: 46200, low: 44000, close: 45800 },
      { open: 45800, high: 48500, low: 45200, close: 48200 },
      { open: 48200, high: 49500, low: 47800, close: 49200 },
      { open: 49200, high: 52000, low: 48500, close: 51500 },
      { open: 51500, high: 54000, low: 51000, close: 53800 },
      { open: 53800, high: 56500, low: 53200, close: 56200 },
      { open: 56200, high: 58500, low: 55800, close: 58200 },
      { open: 58200, high: 58800, low: 52500, close: 53500 },
      { open: 53500, high: 55200, low: 53000, close: 54800 },
      { open: 54800, high: 56500, low: 54200, close: 56200 },
      { open: 56200, high: 58500, low: 55800, close: 58100 },
      { open: 58100, high: 61800, low: 57800, close: 61500 },
      { open: 61500, high: 64800, low: 61200, close: 64500 },
      { open: 64500, high: 65000, low: 62800, close: 63200 },
      { open: 63200, high: 64500, low: 62500, close: 64000 },
      { open: 64000, high: 66800, low: 63800, close: 66500 },
    ],
    news: [
      { index: 2, title: "WHALE WATCH", content: "Dormant wallet from 2011 moves 5,000 BTC.", type: 'bullish' },
      { index: 5, title: "TESLA", content: "Elon Musk reveals Tesla bought $1.5B Bitcoin.", type: 'bullish' },
      { index: 12, title: "MICROSTRATEGY", content: "Saylor announces $600M convertible note for BTC.", type: 'bullish' },
    ]
  },
  {
    id: 'luna_death_spiral',
    name: 'LUNA Death Spiral',
    asset: 'LUNA/USDT',
    period: 'May 2022',
    description: 'The collapse of an entire ecosystem. Death spiral into chaos.',
    difficulty: 'Hard',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 85 - i * 2.8,
      high: 86 - i * 2.7,
      low: 82 - i * 3,
      close: 83 - i * 2.9,
    })).map(c => ({ ...c, close: Math.max(c.close, 0.0001), low: Math.max(c.low, 0.0001) })),
    news: [
      { index: 2, title: "DE-PEG", content: "UST stablecoin loses $1.00 peg.", type: 'bearish' },
      { index: 10, title: "LFG", content: "Luna Foundation Guard empty of Bitcoin.", type: 'bearish' },
      { index: 20, title: "HYPERINFLATION", content: "LUNA supply increases by billions.", type: 'bearish' },
    ]
  },
  {
    id: 'ftx_implosion',
    name: 'FTX Implosion',
    asset: 'SOL/USDT',
    period: 'Nov 2022',
    description: 'The fall of a giant exchange. Ethereum killer on sale?',
    difficulty: 'Hard',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 35 - i * 1.2,
      high: 36 - i * 1.1,
      low: 34 - i * 1.3,
      close: 34.5 - i * 1.25,
    })).map(c => ({ ...c, close: Math.max(c.close, 8), low: Math.max(c.low, 8) })),
    news: [
      { index: 2, title: "LEAK", content: "Alameda balance sheet full of illiquid FTT.", type: 'bearish' },
      { index: 15, title: "BANKRUPTCY", content: "SBF resigns. FTX files for Chapter 11.", type: 'bearish' },
    ]
  },
  {
    id: 'ukraine_war_gold',
    name: 'Ukraine Invasion',
    asset: 'XAU/USD',
    period: 'Feb 2022',
    description: 'Safe haven demand as war returns to Europe.',
    difficulty: 'Medium',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 1850 + i * 8,
      high: 1865 + i * 9,
      low: 1845 + i * 7,
      close: 1860 + i * 8.5,
    })),
    news: [
      { index: 5, title: "INVASION", content: "Russian tanks enter Ukraine territory.", type: 'bullish' },
      { index: 15, title: "SANCTIONS", content: "Western nations announce SWIFT ban.", type: 'bullish' },
    ]
  },
  {
    id: 'gamestop_squeeze',
    name: 'GameStop Squeeze',
    asset: 'GME (Stock)',
    period: 'Jan 2021',
    description: 'Retail traders vs Wall Street shorts.',
    difficulty: 'Hard',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 20 + i * 18,
      high: 25 + i * 20,
      low: 18 + i * 15,
      close: 22 + i * 19,
    })),
    news: [
      { index: 5, title: "WSB", content: "WallStreetBets targets GME short sellers.", type: 'bullish' },
      { index: 15, title: "HALT", content: "Robinhood restricts buying of meme stocks.", type: 'bearish' },
    ]
  },
  {
    id: 'nvidia_ai_rally',
    name: 'Nvidia AI Rally',
    asset: 'NVDA (Stock)',
    period: '2023-2024',
    description: 'The GPU king becomes the AI emperor.',
    difficulty: 'Easy',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 150 + i * 28,
      high: 165 + i * 30,
      low: 148 + i * 25,
      close: 162 + i * 29,
    })),
    news: [
      { index: 5, title: "GPT-4", content: "OpenAI release drives insane GPU demand.", type: 'bullish' },
      { index: 20, title: "EARNINGS", content: "Nvidia beats revenue by $2 Billion.", type: 'bullish' },
    ]
  },
  {
    id: 'black_monday_1987',
    name: 'Black Monday 1987',
    asset: 'Dow Jones',
    period: 'Oct 1987',
    description: 'The largest 1-day crash in history.',
    difficulty: 'Hard',
    data: Array.from({ length: 15 }, (_, i) => ({
      open: 2500 - i * 80,
      high: 2550 - i * 70,
      low: 2450 - i * 120,
      close: 2480 - i * 100,
    })),
    news: [
      { index: 5, title: "ALGO SELL", content: "Portfolio insurance triggering sell orders.", type: 'bearish' },
      { index: 10, title: "PANIC", content: "Exchanges overwhelmed by selling volume.", type: 'bearish' },
    ]
  },
  {
    id: 'snb_floor_shock',
    name: 'SNB Floor Removal',
    asset: 'EUR/CHF',
    period: 'Jan 2015',
    description: 'The day the Swiss Bank broke Forex.',
    difficulty: 'Hard',
    data: [
      { open: 1.201, high: 1.202, low: 1.200, close: 1.2005 },
      { open: 1.2005, high: 1.201, low: 0.850, close: 0.920 },
      { open: 0.920, high: 0.950, low: 0.880, close: 0.940 },
      { open: 0.940, high: 1.050, low: 0.920, close: 1.010 },
      { open: 1.010, high: 1.030, low: 0.980, close: 1.000 },
    ],
    news: [
      { index: 1, title: "BREAKING", content: "SNB removes 1.20 floor on EUR/CHF.", type: 'bearish' },
      { index: 2, title: "CRASH", content: "CHF surges 30% against Euro instantly.", type: 'bearish' },
    ]
  },
  {
    id: 'dotcom_burst_2000',
    name: 'Dot-Com Burst',
    asset: 'NASDAQ',
    period: 'Year 2000',
    description: 'The end of the tech euphoria.',
    difficulty: 'Hard',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 5000 - i * 150,
      high: 5130 - i * 140,
      low: 4900 - i * 180,
      close: 5050 - i * 160,
    })),
    news: [
      { index: 5, title: "PETS.COM", content: "Startups burning cash at unsustainable rates.", type: 'bearish' },
    ]
  },
  {
    id: 'negative_oil_2020',
    name: 'Negative Oil',
    asset: 'WTI Oil',
    period: 'April 2020',
    description: 'The day oil prices went below zero.',
    difficulty: 'Hard',
    data: Array.from({ length: 20 }, (_, i) => ({
      open: 20 - i * 3,
      high: 22 - i * 2.5,
      low: 15 - i * 4,
      close: 18 - i * 3.5,
    })),
    news: [
      { index: 10, title: "STORAGE", content: "Cushing storage facilities hit 100% capacity.", type: 'bearish' },
      { index: 15, title: "HISTORIC", content: "WTI Crude trading at negative prices.", type: 'bearish' },
    ]
  },
  {
    id: 'eth_merge',
    name: 'The Merge',
    asset: 'ETH/USDT',
    period: 'Sept 2022',
    description: 'Ethereum transitions to Proof of Stake.',
    difficulty: 'Medium',
    data: Array.from({ length: 20 }, (_, i) => ({
      open: 1500 + i * 25,
      high: 1550 + i * 30,
      low: 1480 + i * 20,
      close: 1540 + i * 25,
    })),
    news: [
      { index: 10, title: "MERGE", content: "The transition to PoS is successful.", type: 'bullish' },
    ]
  },
  {
    id: 'xrp_sec_win',
    name: 'XRP vs SEC Win',
    asset: 'XRP/USDT',
    period: 'July 2023',
    description: 'Court rules XRP is not a security.',
    difficulty: 'Easy',
    data: Array.from({ length: 20 }, (_, i) => ({
      open: 0.45 + i * 0.04,
      high: 0.48 + i * 0.05,
      low: 0.44 + i * 0.03,
      close: 0.47 + i * 0.045,
    })),
    news: [
      { index: 5, title: "JUDGEMENT", content: "Judge Torres rules XRP is not a security.", type: 'bullish' },
    ]
  },
  {
    id: 'iphone_launch',
    name: 'iPhone Revolution',
    asset: 'AAPL (Stock)',
    period: '2007',
    description: 'Steve Jobs reveals the future.',
    difficulty: 'Easy',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 10 + i * 2,
      high: 12 + i * 2.5,
      low: 9 + i * 1.8,
      close: 11 + i * 2.2,
    })),
    news: [
      { index: 5, title: "IPHONE", content: "Apple reveals a phone, an iPod, and a browser.", type: 'bullish' },
    ]
  },
  {
    id: 'nikkei_2024',
    name: 'Nikkei Flash Crash',
    asset: 'Nikkei 225',
    period: 'Aug 2024',
    description: 'Yen carry trade unwind panic.',
    difficulty: 'Hard',
    data: Array.from({ length: 15 }, (_, i) => ({
      open: 38000 - i * 1200,
      high: 38500 - i * 1000,
      low: 36000 - i * 1500,
      close: 37000 - i * 1300,
    })),
    news: [
      { index: 5, title: "YEN", content: "BOJ raises rates, Yen surges, stocks dump.", type: 'bearish' },
    ]
  },
  {
    id: 'svb_bank_run',
    name: 'SVB Bank Run',
    asset: 'US Tech Stocks',
    period: 'March 2023',
    description: 'The collapse of Silicon Valley Bank.',
    difficulty: 'Hard',
    data: Array.from({ length: 20 }, (_, i) => ({
      open: 200 - i * 10,
      high: 205 - i * 8,
      low: 180 - i * 15,
      close: 190 - i * 12,
    })),
    news: [
      { index: 5, title: "FDIC", content: "SVB shut down by California regulators.", type: 'bearish' },
    ]
  },
  {
    id: 'tesla_entry',
    name: 'Tesla S&P 500',
    asset: 'TSLA (Stock)',
    period: 'Dec 2020',
    description: 'The ultimate index front-run.',
    difficulty: 'Medium',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 400 + i * 15,
      high: 420 + i * 18,
      low: 390 + i * 12,
      close: 410 + i * 16,
    })),
    news: [
      { index: 10, title: "INDEX", content: "TSLA officially enters the S&P 500.", type: 'bullish' },
    ]
  },
  {
    id: 'pound_crash',
    name: 'Pound Mini-Budget',
    asset: 'GBP/USD',
    period: 'Sept 2022',
    description: 'Sterling drops to historic lows.',
    difficulty: 'Hard',
    data: Array.from({ length: 20 }, (_, i) => ({
      open: 1.15 - i * 0.015,
      high: 1.16 - i * 0.01,
      low: 1.10 - i * 0.025,
      close: 1.12 - i * 0.02,
    })),
    news: [
      { index: 5, title: "TRUSS", content: "Tax cuts announcement sends Pound spiraling.", type: 'bearish' },
    ]
  },
  {
    id: 'copper_spike',
    name: 'Copper Boom',
    asset: 'Copper',
    period: '2021',
    description: 'Supply shock drives red metal higher.',
    difficulty: 'Easy',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 4.0 + i * 0.08,
      high: 4.1 + i * 0.1,
      low: 3.9 + i * 0.06,
      close: 4.05 + i * 0.09,
    })),
    news: [
      { index: 5, title: "SUPPLY", content: "Chilean mines facing major disruptions.", type: 'bullish' },
    ]
  },
  {
    id: 'silver_squeeze',
    name: 'Silver Squeeze',
    asset: 'Silver',
    period: '2011',
    description: 'The hunt for the $50 silver.',
    difficulty: 'Medium',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 30 + i * 1.5,
      high: 32 + i * 1.8,
      low: 29 + i * 1.2,
      close: 31 + i * 1.6,
    })),
    news: [
      { index: 20, title: "PEAK", content: "Silver touches $49.50. Margin hikes begin.", type: 'bearish' },
    ]
  },
  {
    id: 'shiba_moon',
    name: 'SHIB Moonshot',
    asset: 'SHIB/USDT',
    period: 'Oct 2021',
    description: 'Retail FOMO drives SHIB to moon.',
    difficulty: 'Easy',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 0.000008 + i * 0.000003,
      high: 0.000009 + i * 0.000004,
      low: 0.000007 + i * 0.000002,
      close: 0.0000085 + i * 0.0000035,
    })),
    news: [
      { index: 15, title: "LISTING", content: "Major exchange announces SHIB listing.", type: 'bullish' },
    ]
  },
  {
    id: 'facebook_crash',
    name: 'Meta Rebrand Fall',
    asset: 'META (Stock)',
    period: 'Feb 2022',
    description: 'First user decline in history.',
    difficulty: 'Hard',
    data: Array.from({ length: 20 }, (_, i) => ({
      open: 320 - i * 15,
      high: 325 - i * 12,
      low: 240 - i * 20,
      close: 250 - i * 18,
    })),
    news: [
      { index: 5, title: "EARNINGS", content: "Facebook reports decline in daily active users.", type: 'bearish' },
    ]
  },
  {
    id: 'gold_2k',
    name: 'Gold $2,000 Return',
    asset: 'XAU/USD',
    period: '2023',
    description: 'Banking crisis drives safe haven.',
    difficulty: 'Medium',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 1800 + i * 12,
      high: 1820 + i * 15,
      low: 1790 + i * 10,
      close: 1810 + i * 13,
    })),
    news: [
      { index: 10, title: "CRISIS", content: "Banking sector fears drive Gold to $2000.", type: 'bullish' },
    ]
  },
  {
    id: 'turkey_lira',
    name: 'Lira Collapse',
    asset: 'USD/TRY',
    period: '2021',
    description: 'Historic inflation in Turkey.',
    difficulty: 'Easy',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 8 + i * 0.4,
      high: 8.5 + i * 0.5,
      low: 7.8 + i * 0.3,
      close: 8.2 + i * 0.45,
    })),
    news: [
      { index: 15, title: "RATE CUT", content: "Central Bank cuts rates despite 20% inflation.", type: 'bullish' },
    ]
  },
  {
    id: 'lithium_boom',
    name: 'Lithium Rush',
    asset: 'Lithium',
    period: '2022',
    description: 'EV batteries drive prices parabolic.',
    difficulty: 'Medium',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 40000 + i * 2500,
      high: 43000 + i * 2800,
      low: 38000 + i * 2200,
      close: 41000 + i * 2600,
    })),
    news: [
      { index: 10, title: "EV", content: "Global EV sales double in a single year.", type: 'bullish' },
    ]
  },
  {
    id: 'south_sea',
    name: 'South Sea Bubble',
    asset: 'South Sea Co.',
    period: '1720',
    description: 'The original financial mania.',
    difficulty: 'Hard',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 100 + i * 40,
      high: 150 + i * 45,
      low: 90 + i * 35,
      close: 130 + i * 42,
    })).concat(Array.from({ length: 15 }, (_, i) => ({
      open: 1000 - i * 80,
      high: 1050 - i * 70,
      low: 200 - i * 150,
      close: 300 - i * 130,
    }))),
    news: [
      { index: 15, title: "PEAK", content: "Stock hits £1,000. Everyone is buying.", type: 'bullish' },
      { index: 26, title: "CRASH", content: "Confidence evaporates. Parliament investigates.", type: 'bearish' },
    ]
  },
  {
    id: 'yen_unwind',
    name: 'Yen Carry Unwind',
    asset: 'USD/JPY',
    period: '2024',
    description: 'The end of cheap Yen borrowing.',
    difficulty: 'Medium',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 161 - i * 0.8,
      high: 162 - i * 0.6,
      low: 155 - i * 1.2,
      close: 160 - i * 1,
    })),
    news: [
      { index: 5, title: "HIKE", content: "Bank of Japan officially ends ZIRP policy.", type: 'bearish' },
    ]
  },
  {
    id: 'netflix_squid',
    name: 'Squid Game Rally',
    asset: 'NFLX (Stock)',
    period: '2021',
    description: 'A global hit drives subscriber growth.',
    difficulty: 'Easy',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 500 + i * 12,
      high: 515 + i * 15,
      low: 495 + i * 10,
      close: 510 + i * 13,
    })),
    news: [
      { index: 10, title: "HIT", content: "Squid Game becomes most watched show ever.", type: 'bullish' },
    ]
  },
  {
    id: 'wheat_crisis',
    name: 'Wheat Crisis',
    asset: 'Wheat',
    period: '2022',
    description: 'Breadbasket of Europe under fire.',
    difficulty: 'Medium',
    data: Array.from({ length: 25 }, (_, i) => ({
      open: 800 + i * 25,
      high: 830 + i * 30,
      low: 780 + i * 20,
      close: 810 + i * 28,
    })),
    news: [
      { index: 10, title: "EXPORT", content: "Black Sea ports blocked. Wheat supply cut.", type: 'bullish' },
    ]
  },
  {
    id: 'apple_3t',
    name: 'Apple $3 Trillion',
    asset: 'AAPL (Stock)',
    period: '2022',
    description: 'First company to hit $3,000,000,000,000.',
    difficulty: 'Easy',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 150 + i * 1.5,
      high: 155 + i * 1.8,
      low: 148 + i * 1.2,
      close: 152 + i * 1.6,
    })),
    news: [
      { index: 25, title: "MILESTONE", content: "Apple officially crosses $3T market cap.", type: 'bullish' },
    ]
  },
  {
    id: 'bitcoin_20k_2017',
    name: '20k Mania (2017)',
    asset: 'BTC/USDT',
    period: 'Late 2017',
    description: 'The original Bitcoin bubble.',
    difficulty: 'Hard',
    data: Array.from({ length: 30 }, (_, i) => ({
      open: 5000 + i * 600,
      high: 5500 + i * 700,
      low: 4800 + i * 400,
      close: 5200 + i * 650,
    })),
    news: [
      { index: 25, title: "FUTURES", content: "CME Bitcoin futures go live. Price at $19k.", type: 'bullish' },
    ]
  }
]
