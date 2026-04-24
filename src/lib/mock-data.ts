// Mock Data for Development
// Simple, ready-to-use mock data for testing components

export const MOCK_USER = {
  id: 'dev-user-001',
  name: 'Dev Trader',
  email: 'dev@example.com',
  xp: 1500,
  level: 5,
  streak: 7,
  avatar: 'D',
}

export const MOCK_JOURNALS = [
  // April 20, 2024 - Today
  {
    id: 'j1',
    type: 'pre_trade',
    symbol: 'BTCUSDT',
    direction: 'LONG',
    emotion: 'confident',
    entry: 42500,
    sl: 41400,
    tp: 44500,
    rr: 1.8,
    createdAt: '2024-04-20T08:30:00Z',
    content: {
      thesis: 'BTC test support tại $42,500, volume giảm cho thấy selling pressure yếu đi. Structure vẫn bullish với higher highs và higher lows.',
      invalidation: 'Phá dưới $41,500 với volume cao',
      fitsRules: true,
      confidence: 8,
    },
  },
  {
    id: 'j2',
    type: 'post_trade',
    symbol: 'BTCUSDT',
    result: 'win',
    emotion: 'in_the_zone',
    entry: 42500,
    exit: 44200,
    actualRR: 1.5,
    planFollowed: 'yes',
    createdAt: '2024-04-20T14:00:00Z',
    content: {
      wentWell: 'Vào đúng plan, giữ lệnh tốt, không chốt non khi giá pullback',
      lesson: 'Size up khi setup A+, entry tại support mạnh',
      emotions: 'Tự tin, không FOMO',
    },
  },
  {
    id: 'j3',
    type: 'pre_trade',
    symbol: 'ETHUSDT',
    direction: 'SHORT',
    emotion: 'neutral',
    entry: 2280,
    sl: 2320,
    tp: 2150,
    rr: 3.25,
    createdAt: '2024-04-20T15:30:00Z',
    content: {
      thesis: 'ETH reject tại resistance $2,280, bearish divergence trên RSI 1H',
      invalidation: 'Break trên $2,320',
      fitsRules: true,
      confidence: 7,
    },
  },
  {
    id: 'j4',
    type: 'post_trade',
    symbol: 'ETHUSDT',
    result: 'loss',
    emotion: 'frustrated',
    entry: 2280,
    exit: 2325,
    actualRR: -1.1,
    planFollowed: 'yes',
    createdAt: '2024-04-20T20:00:00Z',
    content: {
      wentWell: 'Follow plan, SL đúng chỗ',
      lesson: 'Đừng short khi BTC đang bullish mạnh, ETH lag nhưng vẫn follow BTC',
      emotions: 'Hơi frustrated nhưng accept loss',
    },
  },
  
  // April 19, 2024
  {
    id: 'j5',
    type: 'post_trade',
    symbol: 'EURUSD',
    result: 'loss',
    emotion: 'frustrated',
    entry: 1.0855,
    exit: 1.0815,
    actualRR: -1,
    planFollowed: 'partial',
    createdAt: '2024-04-19T16:30:00Z',
    content: {
      thesis: 'EURUSD test support, kỳ vọng bounce',
      wentWell: 'Đặt SL chặt',
      lesson: 'Không trade trước tin NFP 30 phút',
      emotions: 'Frustrated vì biết rule nhưng vẫn vi phạm',
    },
  },
  {
    id: 'j6',
    type: 'daily_review',
    emotion: 'neutral',
    createdAt: '2024-04-19T21:00:00Z',
    content: {
      markets: 'Crypto sideway, Forex volatile do NFP. Gold break ATH.',
      setups: '2 trades: 1 win BTC, 1 loss EURUSD. Net +0.5R',
      focus: 'Watch BTC breakout khỏi range $41k-$44k',
      mood: 'Khá ổn, cần kiên nhẫn hơn',
    },
  },
  
  // April 18, 2024
  {
    id: 'j7',
    type: 'pre_trade',
    symbol: 'SOLUSDT',
    direction: 'LONG',
    emotion: 'excited',
    entry: 145.5,
    sl: 138,
    tp: 165,
    rr: 2.8,
    createdAt: '2024-04-18T09:00:00Z',
    content: {
      thesis: 'SOL break out of consolidation, volume spike, BTC đang bullish',
      invalidation: 'Close dưới $140',
      fitsRules: true,
      confidence: 9,
    },
  },
  {
    id: 'j8',
    type: 'post_trade',
    symbol: 'SOLUSDT',
    result: 'win',
    emotion: 'confident',
    entry: 145.5,
    exit: 162,
    actualRR: 2.4,
    planFollowed: 'yes',
    createdAt: '2024-04-18T18:30:00Z',
    content: {
      wentWell: 'Bắt đúng momentum, partial profit tại 1:2RR',
      lesson: 'Khi setup A+ và trend rõ ràng, hold thêm',
      emotions: 'Confident, tuân thủ plan',
    },
  },
  
  // April 17, 2024
  {
    id: 'j9',
    type: 'post_trade',
    symbol: 'XAUUSD',
    direction: 'LONG',
    result: 'win',
    emotion: 'calm',
    entry: 2375,
    exit: 2395,
    actualRR: 1.8,
    planFollowed: 'yes',
    createdAt: '2024-04-17T14:00:00Z',
    content: {
      thesis: 'Gold break ATH, momentum bullish mạnh',
      wentWell: 'Vào lệnh nhỏ nhưng đúng trend',
      lesson: 'Size nhỏ khi ở ATH, không FOMO',
      emotions: 'Calm, patient',
    },
  },
  {
    id: 'j10',
    type: 'daily_review',
    emotion: 'confident',
    createdAt: '2024-04-17T22:00:00Z',
    content: {
      markets: 'Gold bullish mạnh, ATH mới. Crypto tích lũy.',
      setups: '1 trade Gold win +1.8R. Không trade crypto do sideway.',
      focus: 'Wait for BTC breakout',
      mood: 'Tốt, kiên nhẫn chờ setup',
    },
  },
  
  // April 16, 2024
  {
    id: 'j11',
    type: 'pre_trade',
    symbol: 'BTCUSDT',
    direction: 'SHORT',
    emotion: 'nervous',
    entry: 63800,
    sl: 64500,
    tp: 61500,
    rr: 3.2,
    createdAt: '2024-04-16T10:00:00Z',
    content: {
      thesis: 'BTC reject tại resistance $64k, bearish pin bar trên 4H',
      invalidation: 'Close trên $64,500',
      fitsRules: true,
      confidence: 6,
    },
  },
  {
    id: 'j12',
    type: 'post_trade',
    symbol: 'BTCUSDT',
    result: 'win',
    emotion: 'relieved',
    entry: 63800,
    exit: 62200,
    actualRR: 2.8,
    planFollowed: 'yes',
    createdAt: '2024-04-16T22:00:00Z',
    content: {
      wentWell: 'Đặt SL chặt, chốt lời tại support',
      lesson: 'Khi có bearish reversal pattern ở key resistance, trust it',
      emotions: 'Relieved, đúng lúc chốt trước khi bounce',
    },
  },
  
  // April 15, 2024 - No trades, just daily review
  {
    id: 'j13',
    type: 'daily_review',
    emotion: 'neutral',
    createdAt: '2024-04-15T21:00:00Z',
    content: {
      markets: 'BTC sideway trong range hẹp. Không có setup rõ ràng.',
      setups: 'No trade today. Quality over quantity.',
      focus: 'Wait for breakout hoặc better setup',
      mood: 'Bình tĩnh, không FOMO',
    },
  },
  
  // April 14, 2024
  {
    id: 'j14',
    type: 'pre_trade',
    symbol: 'ETHUSDT',
    direction: 'LONG',
    emotion: 'confident',
    entry: 3050,
    sl: 2980,
    tp: 3250,
    rr: 2.8,
    createdAt: '2024-04-14T08:00:00Z',
    content: {
      thesis: 'ETH retest support sau breakout, healthy pullback',
      invalidation: 'Close dưới $2,950',
      fitsRules: true,
      confidence: 8,
    },
  },
  {
    id: 'j15',
    type: 'post_trade',
    symbol: 'ETHUSDT',
    result: 'loss',
    emotion: 'disappointed',
    entry: 3050,
    exit: 2975,
    actualRR: -1,
    planFollowed: 'no',
    createdAt: '2024-04-14T16:00:00Z',
    content: {
      wentWell: 'Vào đúng lúc retest',
      lesson: 'Không nên entry trước khi confirm support hold. Chờ rejection candle.',
      emotions: 'Disappointed vì cháy SL nhưng là setup đúng',
    },
  },
]

export const MOCK_HABITS = [
  { id: 'h1', name: 'Pre-trade Checklist', streak: 12, completed: true, today: true, xp: 10 },
  { id: 'h2', name: 'Journal Post-Trade', streak: 8, completed: true, today: true, xp: 15 },
  { id: 'h3', name: 'Risk Calculate', streak: 15, completed: true, today: true, xp: 10 },
  { id: 'h4', name: 'Daily Review', streak: 7, completed: false, today: false, xp: 20 },
  { id: 'h5', name: 'HTF Analysis', streak: 20, completed: true, today: true, xp: 15 },
  { id: 'h6', name: 'No Overtrading', streak: 5, completed: true, today: true, xp: 25 },
]

export const MOCK_STATS = {
  totalTrades: 24,
  winRate: 54,
  profitFactor: 1.8,
  avgRR: 1.6,
  bestStreak: 8,
  worstStreak: 3,
  thisMonth: {
    trades: 8,
    wins: 5,
    losses: 3,
    pnl: '+3.2R',
  },
}

export const MOCK_BADGES = [
  { id: 'b1', name: 'First Journal', icon: '📝', unlocked: true },
  { id: 'b2', name: '7 Day Streak', icon: '🔥', unlocked: true },
  { id: 'b3', name: '5 Wins', icon: '🏆', unlocked: true },
  { id: 'b4', name: 'Personality Test', icon: '🧠', unlocked: true },
  { id: 'b5', name: 'Top Predictor', icon: '🔮', unlocked: false },
  { id: 'b6', name: '21 Day Streak', icon: '⚡', unlocked: false },
]

export const MOCK_PREDICTIONS = [
  { symbol: 'BTC', prediction: 44500, actual: 44200, accuracy: 99.3, rank: 3 },
  { symbol: 'ETH', prediction: 2380, actual: 2365, accuracy: 99.4, rank: 5 },
  { symbol: 'XAU', prediction: 2025, actual: 2015, accuracy: 99.5, rank: 8 },
]

export const MOCK_LEADERBOARD = [
  { rank: 1, name: 'ProTrader99', xp: 5200, accuracy: 94 },
  { rank: 2, name: 'CryptoKing', xp: 4850, accuracy: 91 },
  { rank: 3, name: 'Dev Trader', xp: 1500, accuracy: 85, isMe: true },
  { rank: 4, name: 'ForexMaster', xp: 1200, accuracy: 82 },
  { rank: 5, name: 'Newbie2024', xp: 850, accuracy: 78 },
]

export const MOCK_AI_CHAT = [
  { role: 'user', message: 'Tôi vừa bị SL hunt, cảm thấy frustrated' },
  { role: 'assistant', message: 'Tôi hiểu cảm giác của bạn. SL hunt là bình thường, quan trọng là bạn tuân thủ plan. Hãy check economic calendar trước khi vào lệnh lần sau.' },
]

export const MOCK_LESSONS = [
  { id: 1, title: 'Risk Management Cơ Bản', completed: true, category: 'beginner' },
  { id: 2, title: 'Trading Psychology', completed: true, category: 'beginner' },
  { id: 3, title: 'Position Sizing', completed: false, category: 'intermediate' },
  { id: 4, title: 'Drawdown Recovery', completed: false, category: 'advanced' },
]

// Helper functions
export const getMockUser = () => MOCK_USER
export const getMockJournals = () => MOCK_JOURNALS
export const getMockHabits = () => MOCK_HABITS
export const getMockStats = () => MOCK_STATS
export const getMockBadges = () => MOCK_BADGES
export const getMockPredictions = () => MOCK_PREDICTIONS
export const getMockLeaderboard = () => MOCK_LEADERBOARD
export const getMockAiChat = () => MOCK_AI_CHAT
export const getMockLessons = () => MOCK_LESSONS
