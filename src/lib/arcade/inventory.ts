// ── Arcade Inventory & Loot Engine ───────────────────────────────────────────
// Handles item drops, rarity, and user inventory management.

export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary'

export interface ArcadeItem {
  id: string
  name: string
  rarity: Rarity
  icon: string
  description: string
  basePrice: number
  color: string
  bg: string
  dynamicPrice?: number
}

export interface InventoryItem extends ArcadeItem {
  instanceId: string
  acquiredAt: number
}

// ── Item Database ─────────────────────────────────────────────────────────────
export const LOOT_POOL: ArcadeItem[] = [
  { 
    id: 'whale-map', 
    name: 'Whale Liquidity Map', 
    rarity: 'Rare', 
    icon: '🗺️', 
    description: 'Bản đồ các vùng thanh khoản của cá mập. Giúp phát hiện bẫy giá.',
    basePrice: 15000,
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  { 
    id: 'alpha-report', 
    name: 'Sentiment Alpha Report', 
    rarity: 'Epic', 
    icon: '📊', 
    description: 'Báo cáo tâm lý thị trường cực kỳ chi tiết, dự báo xu hướng tiếp theo.',
    basePrice: 45000,
    color: 'text-purple-500',
    bg: 'bg-purple-50'
  },
  { 
    id: 'neural-signal', 
    name: 'Neural Signal Direct', 
    rarity: 'Legendary', 
    icon: '🧠', 
    description: 'Tín hiệu trực tiếp từ lõi AI Core. Độ chính xác chiến thuật cao nhất.',
    basePrice: 180000,
    color: 'text-amber-500',
    bg: 'bg-amber-50'
  },
  { 
    id: 'sector-intel', 
    name: 'Sector Intelligence', 
    rarity: 'Common', 
    icon: '📂', 
    description: 'Dữ liệu sơ cấp về các ngành hàng đang có dòng tiền chảy vào.',
    basePrice: 2500,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50'
  }
]

// ── Dynamic Pricing Engine ──────────────────────────────────────────────────
// Hidden logic: Uses BTC 24h volatility to set price multipliers
// Multiplier is large but capped at 2x base price.

let cachedVolatility = 1.0

export async function fetchBTCVolatility(): Promise<number> {
  try {
    // Simple fetch from public API (fallback if fails)
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true')
    const data = await res.json()
    const change = Math.abs(data.bitcoin.usd_24h_change || 1.5)
    
    // Scale the change (e.g., 2% change -> 20% price move)
    // multiplier = 1 + (change * 5 / 100)
    cachedVolatility = 1 + (change * 8 / 100)
    return cachedVolatility
  } catch (e) {
    // Fallback to random volatility [0.8 - 1.5]
    cachedVolatility = 0.8 + Math.random() * 0.7
    return cachedVolatility
  }
}

export function getDynamicPrice(basePrice: number, type: 'buy' | 'sell' = 'buy'): number {
  // Add a small individual random spread (+/- 2%)
  const randomFactor = 0.98 + Math.random() * 0.04
  const marketPrice = basePrice * cachedVolatility * randomFactor
  
  // Bid-Ask Spread & Fees:
  // - Buy: +5% markup from market price
  // - Sell: -10% markdown (fee + spread) from market price
  let finalPrice = marketPrice
  if (type === 'buy') {
    finalPrice = marketPrice * 1.05
  } else {
    finalPrice = marketPrice * 0.85
  }
  
  // Clamp: Min 50% of base, Max 200% of base (Anti-inflation)
  return Math.round(Math.max(basePrice * 0.5, Math.min(basePrice * 2.0, finalPrice)))
}

// ── Drop Logic ───────────────────────────────────────────────────────────────
export function rollForDrop(accuracy: number, difficulty: 'easy' | 'medium' | 'hard'): ArcadeItem | null {
  // Base drop chance
  let dropChance = 0.1 // 10% base
  
  if (accuracy >= 90) dropChance += 0.2 // +20% for perfect play
  else if (accuracy >= 70) dropChance += 0.1 // +10% for good play
  
  if (difficulty === 'hard') dropChance *= 1.5
  if (difficulty === 'medium') dropChance *= 1.2

  if (Math.random() > dropChance) return null

  // Rarity roll
  const roll = Math.random() * 100
  
  if (roll > 98) return LOOT_POOL.find(i => i.rarity === 'Legendary') || LOOT_POOL[0]
  if (roll > 85) return LOOT_POOL.find(i => i.rarity === 'Epic') || LOOT_POOL[0]
  if (roll > 60) return LOOT_POOL.find(i => i.rarity === 'Rare') || LOOT_POOL[0]
  return LOOT_POOL.find(i => i.rarity === 'Common') || LOOT_POOL[0]
}

// ── Inventory Management ─────────────────────────────────────────────────────
const INVENTORY_KEY = 'vf_arcade_inventory'

export function getInventory(userId: string): InventoryItem[] {
  try {
    const all = JSON.parse(localStorage.getItem(INVENTORY_KEY) || '{}')
    return all[userId] || []
  } catch {
    return []
  }
}

export function addItemToInventory(userId: string, item: ArcadeItem): InventoryItem {
  const inventoryItem: InventoryItem = {
    ...item,
    instanceId: Math.random().toString(36).substring(7),
    acquiredAt: Date.now()
  }

  try {
    const all = JSON.parse(localStorage.getItem(INVENTORY_KEY) || '{}')
    if (!all[userId]) all[userId] = []
    all[userId].push(inventoryItem)
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(all))
  } catch (e) {
    console.error('Failed to save to inventory', e)
  }

  return inventoryItem
}
