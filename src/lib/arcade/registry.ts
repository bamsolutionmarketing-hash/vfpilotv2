// ── Arcade Game Registry ────────────────────────────────────────────────────────

export type GameCategory = 'platformer' | 'arcade' | 'tycoon' | 'rpg' | 'rhythm'

export interface GameConfig {
  slug: string
  name: string
  nameVi: string
  description: string
  category: GameCategory
  icon: string
  emoji: string
  xpRange: [number, number]
  rounds: number
  difficulty: 'easy' | 'medium' | 'hard'
  requiresLevel: number
}

export interface GameRound {
  id: number
  type: 'jump' | 'hold' | 'tap' | 'choose' | 'drag'
  data: unknown
}

// ── GAME REGISTRY ─────────────────────────────────────────────────────────────

export const IMPLEMENTED_GAMES = [
  'dead-cat-bounce',
  'short-squeeze-jumper',
  'trend-rider',
  'candle-match',
  'margin-sweeper',
  'time-traveler'
]

export const GAME_REGISTRY: Map<string, GameConfig> = new Map()

export function registerGame(config: GameConfig): void {
  GAME_REGISTRY.set(config.slug, config)
}

export function getGame(slug: string): GameConfig | undefined {
  return GAME_REGISTRY.get(slug)
}

export function getGamesByCategory(category: GameCategory): GameConfig[] {
  return Array.from(GAME_REGISTRY.values())
    .filter(g => g.category === category)
    .sort((a, b) => a.requiresLevel - b.requiresLevel)
}

export function getAllGames(): GameConfig[] {
  return Array.from(GAME_REGISTRY.values())
    .sort((a, b) => a.requiresLevel - b.requiresLevel)
}

export function getCategoryLabel(category: GameCategory): string {
  const labels: Record<GameCategory, string> = {
    platformer: '🎮 Platformer',
    arcade: '🕹️ Arcade',
    tycoon: '🏭 Tycoon',
    rpg: '⚔️ RPG',
    rhythm: '🎵 Rhythm',
  }
  return labels[category]
}

// ── Register 20 Games ──────────────────────────────────────────────────────────
// Phase 11: Viral Games (1-10)
registerGame({
  slug: 'dead-cat-bounce',
  name: 'Dead Cat Bounce',
  nameVi: 'Mèo Chết Nảy',
  description: 'Nhảy trên nến xanh, tránh nến đỏ. Một platformer kinh điển.',
  category: 'platformer',
  icon: '🐱',
  emoji: '🐱',
  xpRange: [8, 15],
  rounds: 1,
  difficulty: 'easy',
  requiresLevel: 1,
})

registerGame({
  slug: 'short-squeeze-jumper',
  name: 'Short Squeeze Jumper',
  nameVi: 'Nhảy Short Cover',
  description: 'Bay cao theo đà short covering, tránh rơi xuống.',
  category: 'platformer',
  icon: '🚀',
  emoji: '🚀',
  xpRange: [8, 15],
  rounds: 1,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'trend-rider',
  name: 'Trend Rider',
  nameVi: 'Cưỡi Sóng Xu Hướng',
  description: 'Chạy trên trend line, đổi trend khi có tín hiệu reversal.',
  category: 'platformer',
  icon: '📈',
  emoji: '📈',
  xpRange: [10, 18],
  rounds: 1,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'vix-coaster',
  name: 'VIX Coaster',
  nameVi: 'Tàu Lượn VIX',
  description: 'Điều khiển tốc độ trên biểu đồ VIX gai góc.',
  category: 'platformer',
  icon: '🎢',
  emoji: '🎢',
  xpRange: [8, 15],
  rounds: 1,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'balloon-pop',
  name: 'Balloon Pop',
  nameVi: 'Bóng Bay Nổ',
  description: 'Giữ để bơm bóng, thả để bank điểm. Bóng có thể nổ bất cứ lúc nào!',
  category: 'arcade',
  icon: '🎈',
  emoji: '🎈',
  xpRange: [10, 20],
  rounds: 10,
  difficulty: 'medium',
  requiresLevel: 1,
})

registerGame({
  slug: 'candle-match',
  name: 'Candle Match',
  nameVi: 'Xếp Nến Nhật',
  description: 'Xếp 3 nến cùng loại để phá vỡ chúng. Tạo combo siêu tăng trưởng!',
  category: 'arcade',
  icon: '🕯️',
  emoji: '🕯️',
  xpRange: [12, 22],
  rounds: 1,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'falling-knife',
  name: 'Falling Knife',
  nameVi: 'Dao Rơi',
  description: 'Chạm đúng lúc dao chạm đáy. Quá sớm = cắt, quá muộn = lỡ.',
  category: 'arcade',
  icon: '🔪',
  emoji: '🔪',
  xpRange: [8, 15],
  rounds: 10,
  difficulty: 'hard',
  requiresLevel: 3,
})

registerGame({
  slug: 'time-traveler',
  name: 'Time Traveler',
  nameVi: 'Du Hành Thời Gian',
  description: 'Giao dịch qua các kịch bản lịch sử thực tế. Bạn có bắt kịp con sóng?',
  category: 'arcade',
  icon: '⏳',
  emoji: '⏳',
  xpRange: [15, 25],
  rounds: 1,
  difficulty: 'medium',
  requiresLevel: 1,
})

registerGame({
  slug: 'order-kitchen',
  name: 'Order Kitchen',
  nameVi: 'Nhà Bếp Lệnh',
  description: 'Kéo lệnh BUY/SELL/HOLD đúng pattern trong thời gian.',
  category: 'arcade',
  icon: '👨‍🍳',
  emoji: '👨‍🍳',
  xpRange: [10, 20],
  rounds: 5,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'crypto-farmville',
  name: 'Staking Farm',
  nameVi: 'Trang Trại Staking',
  description: 'Trồng cây, staking token, thu hoạch lợi nhuận. Tránh thời tiết xấu!',
  category: 'tycoon',
  icon: '🌾',
  emoji: '🌾',
  xpRange: [10, 20],
  rounds: 1,
  difficulty: 'easy',
  requiresLevel: 1,
})

registerGame({
  slug: 'margin-sweeper',
  name: 'Margin Sweeper',
  nameVi: 'Dò Mìn Ký Quỹ',
  description: 'Tránh các lệnh thanh lý và tìm kiếm lợi nhuận với đòn bẩy cực cao.',
  category: 'tycoon',
  icon: '💣',
  emoji: '💣',
  xpRange: [15, 30],
  rounds: 1,
  difficulty: 'hard',
  requiresLevel: 1,
})

registerGame({
  slug: 'fomo-quest',
  name: 'FOMO Quest',
  nameVi: 'Hành Trình FOMO',
  description: 'Câu chuyện tương tác: chọn kỷ luật hay FOMO. Nhiều kết thúc khác nhau.',
  category: 'rpg',
  icon: '📖',
  emoji: '📖',
  xpRange: [15, 25],
  rounds: 15,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'scam-slayer',
  name: 'Scam Slayer',
  nameVi: 'Diệt Scam',
  description: 'Nhận diện dấu hiệu scam: Rug Pull, Ponzi, Pump Group.',
  category: 'rpg',
  icon: '⚔️',
  emoji: '⚔️',
  xpRange: [15, 25],
  rounds: 10,
  difficulty: 'hard',
  requiresLevel: 3,
})

// Phase 12: Rhythm Games (11-20)
registerGame({
  slug: 'doji-drumbeat',
  name: 'Doji Drumbeat',
  nameVi: 'Nhịp Doji',
  description: 'Đánh nhịp theo nến doji. Rhythm game cơ bản.',
  category: 'rhythm',
  icon: '🥁',
  emoji: '🥁',
  xpRange: [10, 20],
  rounds: 20,
  difficulty: 'easy',
  requiresLevel: 1,
})

registerGame({
  slug: 'bull-run-beat',
  name: 'Bull Run Beat',
  nameVi: 'Nhịp Bull Run',
  description: 'Chạy theo nhịp uptrend. BPM tăng dần.',
  category: 'rhythm',
  icon: '🐂',
  emoji: '🐂',
  xpRange: [10, 20],
  rounds: 30,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'bear-trap-dodge',
  name: 'Bear Trap Dodge',
  nameVi: 'Tránh Bẫy Gấu',
  description: 'Nhảy tránh bẫy gấu trên chart. Rhythm + platformer.',
  category: 'rhythm',
  icon: '🐻',
  emoji: '🐻',
  xpRange: [12, 22],
  rounds: 25,
  difficulty: 'hard',
  requiresLevel: 3,
})

registerGame({
  slug: 'ema-sync',
  name: 'EMA Sync',
  nameVi: 'Đồng Bộ EMA',
  description: 'Đánh nhịp khi giá chạm EMA. Timing chính xác.',
  category: 'rhythm',
  icon: '📊',
  emoji: '📊',
  xpRange: [10, 20],
  rounds: 20,
  difficulty: 'medium',
  requiresLevel: 2,
})

registerGame({
  slug: 'fibonacci-flow',
  name: 'Fibonacci Flow',
  nameVi: 'Dòng Fibonacci',
  description: 'Rhythm game theo các mức Fibonacci retracement.',
  category: 'rhythm',
  icon: '🌀',
  emoji: '🌀',
  xpRange: [12, 22],
  rounds: 25,
  difficulty: 'hard',
  requiresLevel: 4,
})

registerGame({
  slug: 'volume-spike-rush',
  name: 'Volume Spike Rush',
  nameVi: 'Rượt Đuổi Volume',
  description: 'Đánh nhịp khi volume bùng nổ. Phản xạ nhanh.',
  category: 'rhythm',
  icon: '📈',
  emoji: '📈',
  xpRange: [10, 20],
  rounds: 20,
  difficulty: 'medium',
  requiresLevel: 3,
})

registerGame({
  slug: 'support-bounce',
  name: 'Support Bounce',
  nameVi: 'Nảy Hỗ Trợ',
  description: 'Nhảy theo nhịp khi giá nảy từ hỗ trợ.',
  category: 'rhythm',
  icon: '⚡',
  emoji: '⚡',
  xpRange: [10, 20],
  rounds: 20,
  difficulty: 'easy',
  requiresLevel: 2,
})

registerGame({
  slug: 'resistance-break',
  name: 'Resistance Break',
  nameVi: 'Phá Kháng Cự',
  description: 'Đánh nhịp khi giá phá kháng cự. Breakout moment.',
  category: 'rhythm',
  icon: '💥',
  emoji: '💥',
  xpRange: [12, 22],
  rounds: 20,
  difficulty: 'medium',
  requiresLevel: 3,
})

registerGame({
  slug: 'pattern-parade',
  name: 'Pattern Parade',
  nameVi: 'Diễu Hành Pattern',
  description: 'Nhận diện pattern và đánh nhịp: Head & Shoulders, Triangles, Flags.',
  category: 'rhythm',
  icon: '🎭',
  emoji: '🎭',
  xpRange: [15, 25],
  rounds: 15,
  difficulty: 'hard',
  requiresLevel: 5,
})

registerGame({
  slug: 'zen-master',
  name: 'Zen Master',
  nameVi: 'Bậc Thầy Zen',
  description: 'Tổng hợp tất cả: rhythm + pattern + volume. Master level.',
  category: 'rhythm',
  icon: '🧘',
  emoji: '🧘',
  xpRange: [20, 30],
  rounds: 40,
  difficulty: 'hard',
  requiresLevel: 6,
})



// ── Export Categories ─────────────────────────────────────────────────────────
export const ALL_CATEGORIES: GameCategory[] = ['platformer', 'arcade', 'tycoon', 'rpg', 'rhythm']

export function getGamesForUserLevel(level: number): GameConfig[] {
  return getAllGames().filter(g => g.requiresLevel <= level)
}

// ── High Score Tracking ────────────────────────────────────────────────────────
const HIGH_SCORE_KEY = 'vf_game_high_scores'

interface HighScore {
  score: number
  total: number
  accuracy: number
  date: string
}

export function getHighScore(userId: string, slug: string): { score: number; total: number; accuracy: number } | null {
  try {
    const scores = JSON.parse(localStorage.getItem(HIGH_SCORE_KEY) || '{}')
    const key = `${userId}:${slug}`
    const high = scores[key] as HighScore | undefined
    if (!high) return null
    return {
      score: high.score,
      total: high.total,
      accuracy: high.accuracy,
    }
  } catch {
    return null
  }
}

export function saveHighScore(userId: string, slug: string, score: number, total: number, accuracy: number): void {
  try {
    const scores = JSON.parse(localStorage.getItem(HIGH_SCORE_KEY) || '{}')
    const key = `${userId}:${slug}`
    const existing = scores[key] as HighScore | undefined
    
    if (!existing || score > existing.score) {
      scores[key] = { score, total, accuracy, date: new Date().toISOString() }
      localStorage.setItem(HIGH_SCORE_KEY, JSON.stringify(scores))
    }
  } catch {}
}
