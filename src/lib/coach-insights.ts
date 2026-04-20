// Rule-Based Coaching Insights for VFPilot
// 50 rules across 5 categories: Behavior (15), Discipline (10), Positive (10), Tips (10), Reminders (5)

export type InsightCategory = 'behavior' | 'discipline' | 'positive' | 'tips' | 'reminders'
export type InsightPriority = 'critical' | 'warning' | 'info' | 'success'

export interface SmartConfig {
  // Show insight max X times total
  maxShowCount?: number
  // Don't show again for X days after dismissal
  cooldownDays?: number
  // Reset dismissal when condition becomes false (user fixed the issue)
  resetOnConditionFalse?: boolean
  // Auto-reset after X days regardless
  autoResetDays?: number
}

export interface CoachInsight {
  id: string
  category: InsightCategory
  priority: InsightPriority
  message: string
  condition: (data: UserInsightData) => boolean
  actionLabel?: string
  actionLink?: string
  // Smart dismissal configuration
  smartConfig?: SmartConfig
}

// Track dismissed insights with metadata
export interface DismissedInsight {
  id: string
  dismissedAt: string // ISO date
  showCount: number
  lastShownAt?: string
}

export interface UserInsightData {
  journals: number
  postTrades: number
  winRate: number
  planAdherence: number
  emotionScore: number
  streak: number
  habitScore: number
  level: number
  recentEmotions: string[]
  avgRR: number
  daysSinceLastEntry: number
  overtradingFlag: boolean
  // For smart insight tracking
  dismissedInsights?: DismissedInsight[]
}

const PRIORITY_CONFIG: Record<InsightPriority, { pill: string; color: string }> = {
  critical: { pill: '🔴', color: 'border-red-500/30 bg-red-500/5' },
  warning:  { pill: '🟡', color: 'border-amber-500/30 bg-amber-500/5' },
  info:     { pill: '🔵', color: 'border-cyan-500/30 bg-cyan-500/5' },
  success:  { pill: '🟢', color: 'border-emerald-500/30 bg-emerald-500/5' },
}

export { PRIORITY_CONFIG }

// 50 Rule-Based Insights
const INSIGHTS: CoachInsight[] = [
  // === BEHAVIOR (15) ===
  { id: 'beh_01', category: 'behavior', priority: 'critical', message: 'Bạn chưa viết nhật ký nào. Bắt đầu ghi lại để cải thiện.', condition: d => d.journals === 0, actionLabel: 'Viết nhật ký', actionLink: '/journal/write', smartConfig: { maxShowCount: 3, cooldownDays: 7, resetOnConditionFalse: true } },
  { id: 'beh_02', category: 'behavior', priority: 'warning', message: 'Đã 3 ngày không ghi nhật ký. Kỷ luật là chìa khóa.', condition: d => d.daysSinceLastEntry >= 3, actionLabel: 'Viết ngay', actionLink: '/journal/write', smartConfig: { cooldownDays: 3, resetOnConditionFalse: true } },
  { id: 'beh_03', category: 'behavior', priority: 'critical', message: 'Đã 7 ngày không hoạt động! Streak đã bị mất.', condition: d => d.daysSinceLastEntry >= 7 },
  { id: 'beh_04', category: 'behavior', priority: 'warning', message: 'Bạn có vẻ overtrading — nhiều lệnh trong thời gian ngắn.', condition: d => d.overtradingFlag, smartConfig: { cooldownDays: 1, resetOnConditionFalse: true } },
  { id: 'beh_05', category: 'behavior', priority: 'warning', message: 'Cảm xúc 😤😰 xuất hiện thường xuyên trước lệnh thua. Chú ý quản lý cảm xúc.', condition: d => d.recentEmotions.filter(e => e === '😤' || e === '😰').length > d.recentEmotions.length * 0.4 },
  { id: 'beh_06', category: 'behavior', priority: 'info', message: 'Bạn đang giao dịch khi cảm xúc không tốt. Hãy nghỉ khi 😤😰.', condition: d => d.recentEmotions.length > 0 && d.recentEmotions[d.recentEmotions.length - 1] === '😤' || d.recentEmotions[d.recentEmotions.length - 1] === '😰' },
  { id: 'beh_07', category: 'behavior', priority: 'warning', message: 'Win rate đang giảm. Xem lại các lệnh thua gần đây.', condition: d => d.postTrades >= 5 && d.winRate < 40, actionLabel: 'Xem lịch sử', actionLink: '/journal/history' },
  { id: 'beh_08', category: 'behavior', priority: 'info', message: 'R:R trung bình thấp. Cần tìm setup có R:R >= 2.', condition: d => d.avgRR > 0 && d.avgRR < 1.5 },
  { id: 'beh_09', category: 'behavior', priority: 'info', message: 'Bạn ít ghi post-trade. Phản ánh sau giao dịch rất quan trọng.', condition: d => d.journals > 5 && d.postTrades < d.journals * 0.3, actionLabel: 'Ghi post-trade', actionLink: '/journal/write' },
  { id: 'beh_10', category: 'behavior', priority: 'info', message: 'Thử ghi daily review để có cái nhìn tổng quan hơn.', condition: d => d.journals >= 3 && d.journals < 20 },
  { id: 'beh_11', category: 'behavior', priority: 'warning', message: 'FOMO detected — nhiều lệnh không theo kế hoạch.', condition: d => d.postTrades >= 5 && d.planAdherence < 40 },
  { id: 'beh_12', category: 'behavior', priority: 'info', message: 'Hãy thử Trader Test để hiểu rõ tính cách giao dịch của bạn.', condition: d => d.level >= 2, actionLabel: 'Làm test', actionLink: '/journal/test' },
  { id: 'beh_13', category: 'behavior', priority: 'info', message: 'Sử dụng AI Coach để phân tích mẫu hình giao dịch.', condition: d => d.journals >= 10, actionLabel: 'Chat với Coach', actionLink: '/journal/coach' },
  { id: 'beh_14', category: 'behavior', priority: 'warning', message: 'Tilt risk — cảm xúc tiêu cực liên tiếp. Nghỉ ngơi đi.', condition: d => d.recentEmotions.filter(e => e === '😤' || e === '😰').length >= 3 },
  { id: 'beh_15', category: 'behavior', priority: 'info', message: 'Ghi chú invalidation point cho mọi lệnh để bảo vệ vốn.', condition: d => d.journals > 0 && d.journals < 10, actionLabel: 'Viết pre-trade', actionLink: '/journal/write' },

  // === DISCIPLINE (10) ===
  { id: 'dis_01', category: 'discipline', priority: 'critical', message: 'Plan adherence rất thấp! Bạn đang giao dịch theo cảm tính.', condition: d => d.postTrades >= 3 && d.planAdherence < 30, smartConfig: { maxShowCount: 5, cooldownDays: 7, resetOnConditionFalse: true } },
  { id: 'dis_02', category: 'discipline', priority: 'warning', message: 'Chỉ 50% lệnh theo kế hoạch. Cần cải thiện kỷ luật.', condition: d => d.postTrades >= 5 && d.planAdherence >= 30 && d.planAdherence < 60 },
  { id: 'dis_03', category: 'discipline', priority: 'success', message: 'Kỷ luật tốt! 80%+ lệnh theo kế hoạch.', condition: d => d.postTrades >= 5 && d.planAdherence >= 80 },
  { id: 'dis_04', category: 'discipline', priority: 'success', message: 'Kỷ luật xuất sắc! Gần như mọi lệnh đều theo kế hoạch.', condition: d => d.postTrades >= 5 && d.planAdherence >= 95 },
  { id: 'dis_05', category: 'discipline', priority: 'warning', message: 'Streak đã mất. Bắt đầu lại từ hôm nay!', condition: d => d.streak === 0 && d.journals > 0, actionLabel: 'Viết nhật ký', actionLink: '/journal/write' },
  { id: 'dis_06', category: 'discipline', priority: 'info', message: 'Chỉ cần thêm 1 ngày nữa để đạt streak 7 ngày!', condition: d => d.streak === 6 },
  { id: 'dis_07', category: 'discipline', priority: 'info', message: 'Habit score thấp. Hoàn thành thói quen hàng ngày để cải thiện.', condition: d => d.habitScore < 40, actionLabel: 'Check habits', actionLink: '/journal/habits' },
  { id: 'dis_08', category: 'discipline', priority: 'success', message: 'Habit score tuyệt vời! Bạn đang xây dựng thói quen tốt.', condition: d => d.habitScore >= 80 },
  { id: 'dis_09', category: 'discipline', priority: 'warning', message: 'Không có pre-trade journal cho lệnh gần đây. Luôn lập kế hoạch trước.', condition: d => d.postTrades > d.journals * 0.7 && d.postTrades >= 3 },
  { id: 'dis_10', category: 'discipline', priority: 'info', message: 'Thử thách 30 ngày đang chờ bạn. Tham gia để xây kỷ luật!', condition: d => d.level >= 2, actionLabel: 'Xem thử thách', actionLink: '/journal/habits' },

  // === POSITIVE (10) ===
  { id: 'pos_01', category: 'positive', priority: 'success', message: '🎉 Nhật ký đầu tiên! Hành trình bắt đầu.', condition: d => d.journals === 1 },
  { id: 'pos_02', category: 'positive', priority: 'success', message: '🔥 Streak 7 ngày! Bạn đang duy trì tốt.', condition: d => d.streak >= 7 && d.streak < 30 },
  { id: 'pos_03', category: 'positive', priority: 'success', message: '💥 Streak 30 ngày! Kỷ luật phi thường!', condition: d => d.streak >= 30 },
  { id: 'pos_04', category: 'positive', priority: 'success', message: 'Win rate trên 60% — bạn đang làm rất tốt!', condition: d => d.postTrades >= 5 && d.winRate >= 60 },
  { id: 'pos_05', category: 'positive', priority: 'success', message: 'Cảm xúc ổn định — bạn đang kiểm soát tốt tâm lý.', condition: d => d.emotionScore >= 70 },
  { id: 'pos_06', category: 'positive', priority: 'success', message: '10 nhật ký rồi! Bạn đang xây thói quen ghi chép.', condition: d => d.journals >= 10 && d.journals < 25 },
  { id: 'pos_07', category: 'positive', priority: 'success', message: '50 nhật ký! Bạn là người ghi chép tận tâm.', condition: d => d.journals >= 50 },
  { id: 'pos_08', category: 'positive', priority: 'success', message: 'R:R trung bình tốt — bạn đang quản lý rủi ro khôn ngoan.', condition: d => d.avgRR >= 2 },
  { id: 'pos_09', category: 'positive', priority: 'success', message: 'Level lên! Bạn đang phát triển nhanh.', condition: d => d.level >= 3 },
  { id: 'pos_10', category: 'positive', priority: 'success', message: 'Kỷ luật + Win rate tốt = Công thức thành công!', condition: d => d.postTrades >= 5 && d.winRate >= 55 && d.planAdherence >= 70 },

  // === TIPS (10) ===
  { id: 'tip_01', category: 'tips', priority: 'info', message: 'Mẹo: Ghi pre-trade trước khi vào lệnh để tránh FOMO.', condition: d => d.journals < 5, actionLabel: 'Thử ngay', actionLink: '/journal/write', smartConfig: { maxShowCount: 2, autoResetDays: 30 } },
  { id: 'tip_02', category: 'tips', priority: 'info', message: 'Mẹo: Đặt invalidation point rõ ràng cho mọi lệnh.', condition: d => d.journals >= 1 && d.journals < 10 },
  { id: 'tip_03', category: 'tips', priority: 'info', message: 'Mẹo: Ghi cảm xúc trước và sau giao dịch để phát hiện pattern.', condition: d => d.journals >= 3 },
  { id: 'tip_04', category: 'tips', priority: 'info', message: 'Mẹo: Chỉ giao dịch khi R:R >= 2 để tối ưu lợi nhuận dài hạn.', condition: d => d.avgRR > 0 && d.avgRR < 2 },
  { id: 'tip_05', category: 'tips', priority: 'info', message: 'Mẹo: Daily review giúp tổng kết và chuẩn bị cho ngày mới.', condition: d => d.journals >= 5, actionLabel: 'Viết daily', actionLink: '/journal/write' },
  { id: 'tip_06', category: 'tips', priority: 'info', message: 'Mẹo: Nghỉ ngơi khi cảm xúc 😤😰 — thị trường luôn có cơ hội khác.', condition: d => d.recentEmotions.some(e => e === '😤' || e === '😰') },
  { id: 'tip_07', category: 'tips', priority: 'info', message: 'Mẹo: Theo dõi thói quen hàng ngày để xây kỷ luật trading.', condition: d => d.level >= 1, actionLabel: 'Check habits', actionLink: '/journal/habits' },
  { id: 'tip_08', category: 'tips', priority: 'info', message: 'Mẹo: Chơi game trong Arcade để luyện tập kỹ năng không rủi ro.', condition: d => d.level >= 2, actionLabel: 'Vào Arcade', actionLink: '/arcade' },
  { id: 'tip_09', category: 'tips', priority: 'info', message: 'Mẹo: Dự đoán giá hàng ngày để rèn intuition về thị trường.', condition: d => d.level >= 2, actionLabel: 'Dự đoán', actionLink: '/arcade/predict' },
  { id: 'tip_10', category: 'tips', priority: 'info', message: 'Mẹo: Xem lại lịch sử journal hàng tuần để tìm pattern.', condition: d => d.journals >= 10, actionLabel: 'Xem lịch sử', actionLink: '/journal/history' },

  // === REMINDERS (5) ===
  { id: 'rem_01', category: 'reminders', priority: 'info', message: 'Nhắc: Viết nhật ký hôm nay nếu chưa viết!', condition: d => d.daysSinceLastEntry >= 1, actionLabel: 'Viết ngay', actionLink: '/journal/write', smartConfig: { cooldownDays: 1 } },
  { id: 'rem_02', category: 'reminders', priority: 'info', message: 'Nhắc: Check thói quen hàng ngày của bạn.', condition: d => d.habitScore < 100, actionLabel: 'Check habits', actionLink: '/journal/habits' },
  { id: 'rem_03', category: 'reminders', priority: 'info', message: 'Nhắc: Xem lại Weekly Review từ AI Coach.', condition: d => d.journals >= 5, actionLabel: 'Xem review', actionLink: '/journal/coach' },
  { id: 'rem_04', category: 'reminders', priority: 'info', message: 'Nhắc: Chưa có dự đoán giá hôm nay.', condition: d => d.level >= 2, actionLabel: 'Dự đoán', actionLink: '/arcade/predict' },
  { id: 'rem_05', category: 'reminders', priority: 'info', message: 'Nhắc: Cập nhật profile và cài đặt.', condition: d => d.level >= 1, actionLabel: 'Cài đặt', actionLink: '/settings' },
]

// Helper: Check if insight should be shown based on smart config
function shouldShowInsight(
  insight: CoachInsight,
  dismissed: DismissedInsight[] = [],
  conditionNow: boolean
): boolean {
  const dismissedRecord = dismissed.find(d => d.id === insight.id)
  
  // Not dismissed → show it
  if (!dismissedRecord) return true
  
  const config = insight.smartConfig
  if (!config) {
    // No smart config → respect permanent dismissal
    return false
  }
  
  const now = new Date()
  const dismissedAt = new Date(dismissedRecord.dismissedAt)
  const daysSinceDismissed = (now.getTime() - dismissedAt.getTime()) / (1000 * 60 * 60 * 24)
  
  // Check max show count
  if (config.maxShowCount && dismissedRecord.showCount >= config.maxShowCount) {
    return false
  }
  
  // Check cooldown period
  if (config.cooldownDays && daysSinceDismissed < config.cooldownDays) {
    return false
  }
  
  // Check auto reset
  if (config.autoResetDays && daysSinceDismissed >= config.autoResetDays) {
    return true // Auto-reset after X days
  }
  
  // Check reset when condition fixed
  if (config.resetOnConditionFalse && !conditionNow) {
    return true // User fixed the issue, show again if it happens
  }
  
  return false
}

// Helper: Get days to next show for an insight
export function getCooldownRemaining(
  insight: CoachInsight,
  dismissed: DismissedInsight[] = []
): number | null {
  const record = dismissed.find(d => d.id === insight.id)
  if (!record || !insight.smartConfig?.cooldownDays) return null
  
  const dismissedAt = new Date(record.dismissedAt)
  const cooldownEnd = new Date(dismissedAt.getTime() + insight.smartConfig.cooldownDays * 24 * 60 * 60 * 1000)
  const daysRemaining = Math.ceil((cooldownEnd.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  
  return daysRemaining > 0 ? daysRemaining : null
}

// Evaluate all insights with smart dismissal logic
export function evaluateInsights(
  data: UserInsightData,
  useSmartFiltering: boolean = true
): CoachInsight[] {
  const priorityOrder: Record<InsightPriority, number> = {
    critical: 0,
    warning: 1,
    info: 2,
    success: 3,
  }

  return INSIGHTS
    .filter(insight => {
      const conditionMet = insight.condition(data)
      if (!conditionMet) return false
      
      if (useSmartFiltering) {
        return shouldShowInsight(insight, data.dismissedInsights, conditionMet)
      }
      return true
    })
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
}

// Get default insights for new user (no data)
export function getNewUserInsights(): CoachInsight[] {
  return INSIGHTS.filter(i => 
    i.id === 'beh_01' || i.id === 'tip_01' || i.id === 'tip_07' || i.id === 'rem_01'
  )
}
