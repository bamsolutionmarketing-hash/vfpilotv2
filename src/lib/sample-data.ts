// Sample Data for VFPilot Demo/Testimonials
// This file provides realistic mock data for showcasing the application

import type {
  UserProfile,
  PersonalityData,
  Journal,
  PreTradeContent,
  PostTradeContent,
  DailyReviewContent,
  HabitsLog,
  GamificationState,
  CommunityPrediction,
  AIConversation,
  AIReview,
  BadgeAward,
} from '@/types/database'

// ============================================
// USER PROFILE
// ============================================

export const SAMPLE_USER: UserProfile = {
  id: 'demo-user-001',
  display_name: 'Alex Trader',
  avatar_url: null,
  role: 'user',
  personality: {
    archetype: 'The Strategist',
    scores: {
      analytical: 85,
      emotional: 45,
      risk_tolerance: 70,
      discipline: 78,
    },
    date: '2024-01-15',
  },
  preferred_board: 'journal',
  notification_email: true,
  created_at: '2023-12-01T00:00:00Z',
  updated_at: '2024-04-20T00:00:00Z',
}

// ============================================
// JOURNAL ENTRIES
// ============================================

export const SAMPLE_JOURNALS: Journal[] = [
  // Pre-Trade Entries
  {
    id: 'journal-001',
    user_id: 'demo-user-001',
    type: 'pre_trade',
    emotion: 'confident',
    content: {
      thesis: 'BTC đang ở vùng hỗ trợ $42,000 sau khi test lại trendline. Volume giảm cho thấy selling pressure yếu. Cấu trúc higher low vẫn còn.',
      invalidation: 'Nếu BTC phá dưới $41,500 với volume cao, plan sẽ bị vô hiệu. Cần đóng lệnh ngay lập tức.',
      fits_rules: true,
    } as PreTradeContent,
    symbol: 'BTCUSDT',
    direction: 'LONG',
    entry_price: 42500,
    sl_price: 41400,
    tp_price: 44500,
    rr_ratio: 1.8,
    close_price: null,
    actual_rr: null,
    result: null,
    plan_followed: null,
    tags: ['crypto', 'trend_following', 'support_test'],
    created_at: '2024-04-18T08:30:00Z',
  },
  {
    id: 'journal-002',
    user_id: 'demo-user-001',
    type: 'pre_trade',
    emotion: 'neutral',
    content: {
      thesis: 'EUR/USD test lại broken resistance turned support ở 1.0850. DXY đang yếu. Fundamentals ủng hộ USD giảm.',
      invalidation: 'Phá dưới 1.0820 với nến 4H đóng cửa.',
      fits_rules: true,
    } as PreTradeContent,
    symbol: 'EURUSD',
    direction: 'LONG',
    entry_price: 1.0855,
    sl_price: 1.0820,
    tp_price: 1.0920,
    rr_ratio: 2.1,
    close_price: null,
    actual_rr: null,
    result: null,
    plan_followed: null,
    tags: ['forex', 'breakout', 'fundamental'],
    created_at: '2024-04-19T14:15:00Z',
  },
  // Post-Trade Entries
  {
    id: 'journal-003',
    user_id: 'demo-user-001',
    type: 'post_trade',
    emotion: 'in_the_zone',
    content: {
      went_well: 'Vào đúng vùng plan, không FOMO. Giữ lệnh qua consolidation vì tin tưởng plan. Chốt 50% ở TP1, trail SL cho 50% còn lại.',
      would_change: 'Có thể tăng position size vì setup rõ ràng. SL đặt hơi rộng.',
      lesson: 'Khi setup A+ xuất hiện, confidence cao = có thể size up. Nhưng luôn giữ nguyên tắc 1% risk max.',
    } as PostTradeContent,
    symbol: 'BTCUSDT',
    direction: 'LONG',
    entry_price: 42500,
    sl_price: 41400,
    tp_price: 44500,
    rr_ratio: 1.8,
    close_price: 44200,
    actual_rr: 1.5,
    result: 'win',
    plan_followed: 'yes',
    tags: ['crypto', 'win', 'discipline'],
    created_at: '2024-04-19T02:00:00Z',
  },
  {
    id: 'journal-004',
    user_id: 'demo-user-001',
    type: 'post_trade',
    emotion: 'frustrated',
    content: {
      went_well: 'Plan logic tốt. Entry đúng vùng.',
      would_change: 'Không nên vào trước tin NFP. Thị trường biến động mạnh, SL hunt ngay lập tức.',
      lesson: 'Luôn check economic calendar trước khi vào lệnh. Tránh giao dịch 2 giờ trước và sau tin quan trọng.',
    } as PostTradeContent,
    symbol: 'EURUSD',
    direction: 'LONG',
    entry_price: 1.0855,
    sl_price: 1.0820,
    tp_price: 1.0920,
    rr_ratio: 2.1,
    close_price: 1.0815,
    actual_rr: -1.0,
    result: 'loss',
    plan_followed: 'partial',
    tags: ['forex', 'loss', 'news_spike'],
    created_at: '2024-04-20T16:30:00Z',
  },
  // Daily Review Entries
  {
    id: 'journal-005',
    user_id: 'demo-user-001',
    type: 'daily_review',
    emotion: 'confident',
    content: {
      markets: 'Crypto sideway với biên độ hẹp. Forex volatile do tin USD. Chờ breakout BTC để có trend rõ ràng.',
      setups: '2 setup valid: 1 win (BTC), 1 loss (EUR/USD do news). Win rate 50% nhưng net positive nhờ RR tốt.',
      trades_vs_missed: 'Có thể đã bỏ lỡ setup GOLD test support $2,015. Cần theo dõi nhiều cặp hơn.',
      tomorrow_focus: 'Watchlist: BTC breakout, GOLD retest, EUR/USD post-NFP. Không trade trước tin.',
    } as DailyReviewContent,
    symbol: null,
    direction: null,
    entry_price: null,
    sl_price: null,
    tp_price: null,
    rr_ratio: null,
    close_price: null,
    actual_rr: null,
    result: null,
    plan_followed: null,
    tags: ['daily_review', 'analysis'],
    created_at: '2024-04-19T21:00:00Z',
  },
  {
    id: 'journal-006',
    user_id: 'demo-user-001',
    type: 'daily_review',
    emotion: 'neutral',
    content: {
      markets: 'Thị trường chậm cuối tuần. Không có setup A+. Chấp nhận không trade.',
      setups: 'Không có lệnh nào. Quan sát và học tập từ price action.',
      trades_vs_missed: 'Không bỏ lỡ gì vì không có setup đủ chất lượng.',
      tomorrow_focus: 'Chuẩn bị cho tuần mới. Review lại plan và update watchlist.',
    } as DailyReviewContent,
    symbol: null,
    direction: null,
    entry_price: null,
    sl_price: null,
    tp_price: null,
    rr_ratio: null,
    close_price: null,
    actual_rr: null,
    result: null,
    plan_followed: null,
    tags: ['daily_review', 'no_trade'],
    created_at: '2024-04-14T20:00:00Z',
  },
]

// ============================================
// HABITS LOG (Last 14 days)
// ============================================

export const SAMPLE_HABITS: HabitsLog[] = [
  // Pre-trade routine
  { id: 'h1', user_id: 'demo-user-001', habit_id: 'pre_trade_checklist', completed_date: '2024-04-20', created_at: '2024-04-20T08:00:00Z' },
  { id: 'h2', user_id: 'demo-user-001', habit_id: 'pre_trade_checklist', completed_date: '2024-04-19', created_at: '2024-04-19T08:15:00Z' },
  { id: 'h3', user_id: 'demo-user-001', habit_id: 'pre_trade_checklist', completed_date: '2024-04-18', created_at: '2024-04-18T08:30:00Z' },
  { id: 'h4', user_id: 'demo-user-001', habit_id: 'pre_trade_checklist', completed_date: '2024-04-17', created_at: '2024-04-17T08:00:00Z' },
  { id: 'h5', user_id: 'demo-user-001', habit_id: 'pre_trade_checklist', completed_date: '2024-04-16', created_at: '2024-04-16T08:45:00Z' },
  { id: 'h6', user_id: 'demo-user-001', habit_id: 'pre_trade_checklist', completed_date: '2024-04-15', created_at: '2024-04-15T08:00:00Z' },
  { id: 'h7', user_id: 'demo-user-001', habit_id: 'pre_trade_checklist', completed_date: '2024-04-14', created_at: '2024-04-14T08:20:00Z' },
  
  // Journal logging
  { id: 'h8', user_id: 'demo-user-001', habit_id: 'journal_post_trade', completed_date: '2024-04-20', created_at: '2024-04-20T17:00:00Z' },
  { id: 'h9', user_id: 'demo-user-001', habit_id: 'journal_post_trade', completed_date: '2024-04-19', created_at: '2024-04-19T03:00:00Z' },
  { id: 'h10', user_id: 'demo-user-001', habit_id: 'journal_daily_review', completed_date: '2024-04-19', created_at: '2024-04-19T22:00:00Z' },
  { id: 'h11', user_id: 'demo-user-001', habit_id: 'journal_daily_review', completed_date: '2024-04-14', created_at: '2024-04-14T21:00:00Z' },
  
  // Risk management
  { id: 'h12', user_id: 'demo-user-001', habit_id: 'risk_calculate_before_trade', completed_date: '2024-04-20', created_at: '2024-04-20T08:30:00Z' },
  { id: 'h13', user_id: 'demo-user-001', habit_id: 'risk_calculate_before_trade', completed_date: '2024-04-19', created_at: '2024-04-19T14:00:00Z' },
  { id: 'h14', user_id: 'demo-user-001', habit_id: 'risk_calculate_before_trade', completed_date: '2024-04-18', created_at: '2024-04-18T08:30:00Z' },
  { id: 'h15', user_id: 'demo-user-001', habit_id: 'risk_calculate_before_trade', completed_date: '2024-04-17', created_at: '2024-04-17T09:00:00Z' },
  { id: 'h16', user_id: 'demo-user-001', habit_id: 'risk_calculate_before_trade', completed_date: '2024-04-16', created_at: '2024-04-16T08:15:00Z' },
  { id: 'h17', user_id: 'demo-user-001', habit_id: 'risk_calculate_before_trade', completed_date: '2024-04-15', created_at: '2024-04-15T08:30:00Z' },
  
  // Market analysis
  { id: 'h18', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-20', created_at: '2024-04-20T07:00:00Z' },
  { id: 'h19', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-19', created_at: '2024-04-19T07:30:00Z' },
  { id: 'h20', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-18', created_at: '2024-04-18T07:15:00Z' },
  { id: 'h21', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-17', created_at: '2024-04-17T07:00:00Z' },
  { id: 'h22', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-16', created_at: '2024-04-16T07:45:00Z' },
  { id: 'h23', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-15', created_at: '2024-04-15T07:00:00Z' },
  { id: 'h24', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-14', created_at: '2024-04-14T08:00:00Z' },
  { id: 'h25', user_id: 'demo-user-001', habit_id: 'market_htf_analysis', completed_date: '2024-04-13', created_at: '2024-04-13T07:30:00Z' },
  
  // No trading overtrading days
  { id: 'h26', user_id: 'demo-user-001', habit_id: 'no_trade_overtrading', completed_date: '2024-04-14', created_at: '2024-04-14T20:00:00Z' },
  { id: 'h27', user_id: 'demo-user-001', habit_id: 'no_trade_overtrading', completed_date: '2024-04-13', created_at: '2024-04-13T21:00:00Z' },
  { id: 'h28', user_id: 'demo-user-001', habit_id: 'no_trade_overtrading', completed_date: '2024-04-12', created_at: '2024-04-12T20:30:00Z' },
]

// ============================================
// GAMIFICATION STATE
// ============================================

export const SAMPLE_GAMIFICATION: GamificationState = {
  user_id: 'demo-user-001',
  xp: 2840,
  level: 7,
  streak: 12,
  longest_streak: 21,
  last_activity_at: '2024-04-20T17:00:00Z',
  games_played: 45,
  predictions_made: 32,
}

// ============================================
// PREDICTIONS
// ============================================

export const SAMPLE_PREDICTIONS: CommunityPrediction[] = [
  {
    id: 'pred-001',
    user_id: 'demo-user-001',
    symbol: 'BTCUSDT',
    prediction_date: '2024-04-19',
    predicted_price: 44500,
    reasoning: 'Consolidation trên $42k, breakout khỏi triangle, target $44.5k hợp lý.',
    actual_price: 44200,
    accuracy: 99.3,
    rank: 3,
    xp_earned: 25,
    created_at: '2024-04-19T00:00:00Z',
  },
  {
    id: 'pred-002',
    user_id: 'demo-user-001',
    symbol: 'ETHUSDT',
    prediction_date: '2024-04-18',
    predicted_price: 2380,
    reasoning: 'Support $2,200 giữ vững, retest vùng $2,380 là có thể.',
    actual_price: 2365,
    accuracy: 99.4,
    rank: 5,
    xp_earned: 20,
    created_at: '2024-04-18T00:00:00Z',
  },
  {
    id: 'pred-003',
    user_id: 'demo-user-001',
    symbol: 'XAUUSD',
    prediction_date: '2024-04-17',
    predicted_price: 2025,
    reasoning: 'Đà tăng mạnh, có thể retest $2,025 trước khi tiếp tục lên.',
    actual_price: 2015,
    accuracy: 99.5,
    rank: 8,
    xp_earned: 15,
    created_at: '2024-04-17T00:00:00Z',
  },
]

// ============================================
// AI COACH CONVERSATIONS
// ============================================

export const SAMPLE_AI_CONVERSATIONS: AIConversation[] = [
  {
    id: 'chat-001',
    user_id: 'demo-user-001',
    role: 'user',
    content: 'Tôi vừa bị SL hunt trong lệnh EUR/USD. Cảm thấy rất frustrated.',
    tab: 'emotion',
    created_at: '2024-04-20T16:35:00Z',
  },
  {
    id: 'chat-002',
    user_id: 'demo-user-001',
    role: 'assistant',
    content: 'Tôi hiểu cảm giác frustrated của bạn. SL hunt là một phần của trading, đặc biệt khi có tin tức. Điều quan trọng là bạn đã tuân thủ plan và risk management. Bài học cho lần sau: check economic calendar trước khi vào lệnh. 1 loss không định nghĩa bạn là trader tệ. Hãy tập trung vào process, không phải outcome.',
    tab: 'emotion',
    created_at: '2024-04-20T16:36:00Z',
  },
  {
    id: 'chat-003',
    user_id: 'demo-user-001',
    role: 'user',
    content: 'Làm sao để cải thiện win rate?',
    tab: 'quick_ask',
    created_at: '2024-04-19T10:00:00Z',
  },
  {
    id: 'chat-004',
    user_id: 'demo-user-001',
    role: 'assistant',
    content: 'Win rate chỉ là một phần. Quan trọng hơn là Risk:Reward và position sizing. Để cải thiện:\n\n1. Chỉ trade khi setup A+ xuất hiện\n2. Đợi confirm trước khi vào lệnh\n3. Đặt SL logic, không quá chặt/quá rộng\n4. Chốt dần position, trail SL\n5. Review mỗi loss để tìm pattern\n\nWin rate 40% với RR 2:1 vẫn profitable.',
    tab: 'quick_ask',
    created_at: '2024-04-19T10:01:00Z',
  },
]

// ============================================
// AI WEEKLY REVIEW
// ============================================

export const SAMPLE_AI_REVIEW: AIReview = {
  id: 'review-001',
  user_id: 'demo-user-001',
  review_type: 'weekly',
  period_start: '2024-04-14',
  period_end: '2024-04-20',
  content: `Tuần này bạn có 4 trades: 2 wins, 2 losses. Net P&L: +1.2R.

Điểm mạnh:
- Tuân thủ pre-trade checklist 100%
- Risk management tốt, không over-risk
- Daily review đầy đủ

Điểm cần cải thiện:
- Tránh giao dịch trước tin tức quan trọng
- Có thể bỏ lỡ setup GOLD, cần expand watchlist

Tâm lý: Ổn định, không có emotional decisions đáng kể.

Recommendation: Tiếp tục maintain discipline. Focus vào chất lượng setup, không phải số lượng.`,
  metrics: {
    win_rate: 50,
    plan_adherence: 100,
    emotion_avg: 7.2,
    grade: 'B+',
  },
  generated_at: '2024-04-20T22:00:00Z',
}

// ============================================
// BADGES
// ============================================

export const SAMPLE_BADGES: BadgeAward[] = [
  { user_id: 'demo-user-001', badge_id: 'first_journal', awarded_at: '2023-12-02T00:00:00Z' },
  { user_id: 'demo-user-001', badge_id: 'streak_7_days', awarded_at: '2023-12-10T00:00:00Z' },
  { user_id: 'demo-user-001', badge_id: 'streak_21_days', awarded_at: '2024-01-15T00:00:00Z' },
  { user_id: 'demo-user-001', badge_id: 'win_5_trades', awarded_at: '2024-01-20T00:00:00Z' },
  { user_id: 'demo-user-001', badge_id: 'prediction_top_3', awarded_at: '2024-04-19T00:00:00Z' },
  { user_id: 'demo-user-001', badge_id: 'completed_personality_test', awarded_at: '2023-12-15T00:00:00Z' },
  { user_id: 'demo-user-001', badge_id: 'first_lesson_read', awarded_at: '2023-12-05T00:00:00Z' },
  { user_id: 'demo-user-001', badge_id: '10_lessons_read', awarded_at: '2024-02-01T00:00:00Z' },
]

// ============================================
// TESTIMONIAL QUOTES
// ============================================

export const SAMPLE_TESTIMONIALS = [
  {
    name: 'Alex Trader',
    role: 'Day Trader',
    avatar: 'A',
    quote: 'VFPilot đã giúp tôi từ một trader impulsive trở thành người tuân thủ kỷ luật. Journal có cấu trúc và AI Coach là game changer.',
    metric: 'Win rate tăng từ 35% lên 52%',
    since: '6 tháng',
  },
  {
    name: 'Sarah Chen',
    role: 'Swing Trader',
    avatar: 'S',
    quote: 'Tôi thích phần gamification. Việc kiếm XP từ journal và arcade games khiến quá trình học trở nên thú vị hơn rất nhiều.',
    metric: 'Streak 45 ngày journaling',
    since: '3 tháng',
  },
  {
    name: 'Mike Ross',
    role: 'Forex Trader',
    avatar: 'M',
    quote: 'Daily review và habit tracking giúp tôi nhận ra mình hay overtrade vào thứ 6. Giờ tôi có quy tắc "No new trades after Thursday".',
    metric: 'Giảm overtrading 70%',
    since: '4 tháng',
  },
  {
    name: 'Emma Wilson',
    role: 'Crypto Trader',
    avatar: 'E',
    quote: 'Tính năng dự đoán giá rất hay! Cộng đồng tại đây active và có nhiều trader giỏi để học hỏi.',
    metric: 'Top 5 dự đoán tuần liên tiếp',
    since: '2 tháng',
  },
]

// ============================================
// UTILITY FUNCTIONS
// ============================================

export function getSampleUser() {
  return SAMPLE_USER
}

export function getSampleJournals(type?: 'pre_trade' | 'post_trade' | 'daily_review') {
  if (type) {
    return SAMPLE_JOURNALS.filter(j => j.type === type)
  }
  return SAMPLE_JOURNALS
}

export function getSampleHabits(habitId?: string) {
  if (habitId) {
    return SAMPLE_HABITS.filter(h => h.habit_id === habitId)
  }
  return SAMPLE_HABITS
}

export function getSampleGamification() {
  return SAMPLE_GAMIFICATION
}

export function getSamplePredictions() {
  return SAMPLE_PREDICTIONS
}

export function getSampleTestimonials() {
  return SAMPLE_TESTIMONIALS
}

export function getWinRate(): number {
  const trades = SAMPLE_JOURNALS.filter(j => j.type === 'post_trade' && j.result)
  const wins = trades.filter(j => j.result === 'win').length
  return trades.length > 0 ? Math.round((wins / trades.length) * 100) : 0
}

export function getTotalTrades(): number {
  return SAMPLE_JOURNALS.filter(j => j.type === 'post_trade').length
}

export function getAverageRR(): number {
  const trades = SAMPLE_JOURNALS.filter(j => j.type === 'post_trade' && j.actual_rr !== null)
  if (trades.length === 0) return 0
  const sum = trades.reduce((acc, j) => acc + (j.actual_rr || 0), 0)
  return Math.round((sum / trades.length) * 100) / 100
}
