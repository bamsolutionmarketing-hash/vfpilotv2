// ── Arcade Wallet Engine — VFC (Virtual Finance Coins) ─────────────────────────
// Shared capital pool used across ALL Trade Arcade games.
// When bankrupt, users must earn XP in other sections to convert back to VFC.

// ── Constants ──────────────────────────────────────────────────────────────────
// Design Goal:
// - Non-journaling player: runs out in ~15-25 games (~1.5 hrs active play)
// - Journal once (20 XP): earns back ~1,300 VFC ≈ 2-3 easy games
// - Full day routine (50 XP cap): earns ~1,650 VFC ≈ 3-4 easy games
export const VFC_STARTING_BALANCE = 3_000    // enough for ~6-20 games depending on skill
export const VFC_MIN_BET = 50               // Easy bet minimum
export const XP_TO_VFC_RATE = 1_000 / 30   // 30 XP = 1,000 VFC (1 journal write ≈ 667 VFC)
export const VFC_CURRENCY = 'VFC'
export const DAILY_XP_CAP = 50             // Max XP/day → max 1,667 VFC/day from journaling

// ── Bet Configuration by Difficulty ───────────────────────────────────────────
// House edge: players need 75%+ accuracy to win (not 80%)
// At average 40% win rate:
//   Easy  → net ≈ -190 VFC/game  → 3,000 drains in ~16 games
//   Medium → net ≈ -430 VFC/game → 3,000 drains in ~7 games  
//   Hard  → net ≈ -950 VFC/game → 3,000 drains in ~3 games
export const BET_CONFIG = {
  easy:   { bet: 50,  winPayout: 80,   label: 'Dễ' },           // net +30 on win
  medium: { bet: 100, winPayout: 170,  label: 'Trung bình' },   // net +70 on win
  hard:   { bet: 200, winPayout: 350,  label: 'Khó' },          // net +150 on win
} as const

export type GameDifficulty = keyof typeof BET_CONFIG

// ── Payout Multiplier by Accuracy ─────────────────────────────────────────────
// 75%+   → full win payout  (threshold reduced to 75% from 80% to feel more attainable)
// 50-74% → break-even only  (get bet back, no profit)
// <50%   → full loss
export function calculatePayout(
  difficulty: GameDifficulty,
  accuracy: number
): { outcome: 'win' | 'partial' | 'loss'; vfcDelta: number; label: string } {
  const config = BET_CONFIG[difficulty]
  const netWin = config.winPayout - config.bet

  if (accuracy >= 75) {
    return {
      outcome: 'win',
      vfcDelta: netWin,
      label: `+${netWin} VFC`,
    }
  } else if (accuracy >= 50) {
    return {
      outcome: 'partial',
      vfcDelta: 0,
      label: '±0 VFC (Hòa vốn)',
    }
  } else {
    return {
      outcome: 'loss',
      vfcDelta: -config.bet,
      label: `-${config.bet} VFC`,
    }
  }
}

// ── Storage Keys ───────────────────────────────────────────────────────────────
const WALLET_KEY = 'vf_arcade_wallet'
const XP_BALANCE_KEY = 'vf_xp_balance' // mirror of the real XP system for arcade use

// ── Wallet Interface ───────────────────────────────────────────────────────────
export interface ArcadeWallet {
  userId: string
  balance: number
  totalWon: number
  totalLost: number
  gamesPlayed: number
  lastUpdated: number
}

// ── Get Wallet ─────────────────────────────────────────────────────────────────
export function getWallet(userId: string): ArcadeWallet {
  try {
    const raw = localStorage.getItem(WALLET_KEY)
    if (!raw) return createWallet(userId)
    const wallets: Record<string, ArcadeWallet> = JSON.parse(raw)
    return wallets[userId] ?? createWallet(userId)
  } catch {
    return createWallet(userId)
  }
}

function createWallet(userId: string): ArcadeWallet {
  const wallet: ArcadeWallet = {
    userId,
    balance: VFC_STARTING_BALANCE,
    totalWon: 0,
    totalLost: 0,
    gamesPlayed: 0,
    lastUpdated: Date.now(),
  }
  saveWallet(wallet)
  return wallet
}

function saveWallet(wallet: ArcadeWallet): void {
  try {
    const raw = localStorage.getItem(WALLET_KEY)
    const wallets: Record<string, ArcadeWallet> = raw ? JSON.parse(raw) : {}
    wallets[wallet.userId] = { ...wallet, lastUpdated: Date.now() }
    localStorage.setItem(WALLET_KEY, JSON.stringify(wallets))
  } catch {}
}

// ── Deduct Bet (call before game starts) ──────────────────────────────────────
export function deductBet(
  userId: string,
  difficulty: GameDifficulty
): { success: boolean; newBalance: number; betAmount: number } {
  const wallet = getWallet(userId)
  const betAmount = BET_CONFIG[difficulty].bet

  // Admin bypass - unlimited play
  if (userId.startsWith('admin-')) {
    return { success: true, newBalance: wallet.balance, betAmount: 0 }
  }

  if (wallet.balance < betAmount) {
    return { success: false, newBalance: wallet.balance, betAmount }
  }

  wallet.balance -= betAmount
  wallet.gamesPlayed += 1
  saveWallet(wallet)

  return { success: true, newBalance: wallet.balance, betAmount }
}

// ── Credit Win / Record Loss (call after game ends) ────────────────────────────
export function settleGame(
  userId: string,
  difficulty: GameDifficulty,
  accuracy: number
): { outcome: 'win' | 'partial' | 'loss'; vfcDelta: number; newBalance: number; label: string } {
  const wallet = getWallet(userId)
  const { outcome, vfcDelta, label } = calculatePayout(difficulty, accuracy)

  // Bet was already deducted, now credit winnings
  // On win: credit back bet + profit (net = winPayout - bet)
  // On partial: credit back bet (net = 0, already deducted)
  // On loss: nothing more to do

  if (outcome === 'win') {
    wallet.balance += BET_CONFIG[difficulty].winPayout // full payout credited
    wallet.totalWon += BET_CONFIG[difficulty].winPayout - BET_CONFIG[difficulty].bet
  } else if (outcome === 'partial') {
    wallet.balance += BET_CONFIG[difficulty].bet // refund bet
  } else {
    wallet.totalLost += BET_CONFIG[difficulty].bet
  }

  saveWallet(wallet)

  return { outcome, vfcDelta, newBalance: wallet.balance, label }
}

// ── Bankruptcy Check ───────────────────────────────────────────────────────────
export function isBankrupt(userId: string): boolean {
  if (userId.startsWith('admin-')) return false
  return getWallet(userId).balance < VFC_MIN_BET
}

// ── XP → VFC Conversion ────────────────────────────────────────────────────────
export function getAvailableXP(): number {
  try {
    return parseInt(localStorage.getItem(XP_BALANCE_KEY) || '0')
  } catch {
    return 0
  }
}

export function convertXPtoVFC(
  userId: string,
  xpAmount: number
): { success: boolean; vfcReceived: number; newBalance: number; error?: string } {
  // Minimum 30 XP per conversion (= 1 journal write = 1,000 VFC)
  if (xpAmount < 30) {
    return { success: false, vfcReceived: 0, newBalance: getWallet(userId).balance, error: 'Cần ít nhất 30 XP để đổi.' }
  }

  const available = getAvailableXP()
  if (available < xpAmount) {
    return { success: false, vfcReceived: 0, newBalance: getWallet(userId).balance, error: `Không đủ XP. Hiện có: ${available} XP.` }
  }

  const vfcReceived = Math.floor(xpAmount * XP_TO_VFC_RATE)
  const wallet = getWallet(userId)
  wallet.balance += vfcReceived

  saveWallet(wallet)

  // Deduct XP
  localStorage.setItem(XP_BALANCE_KEY, String(available - xpAmount))

  return { success: true, vfcReceived, newBalance: wallet.balance }
}

// ── Award XP to arcade pool (call from other sections) ──────────────────────────
export function awardXPToPool(xpAmount: number): void {
  try {
    const current = getAvailableXP()
    localStorage.setItem(XP_BALANCE_KEY, String(current + xpAmount))
  } catch {}
}

// ── Format VFC display ─────────────────────────────────────────────────────────
export function formatVFC(amount: number): string {
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(1)}K`
  return amount.toString()
}

// ── Reset (dev only) ──────────────────────────────────────────────────────────
export function resetWallet(userId: string): void {
  try {
    const raw = localStorage.getItem(WALLET_KEY)
    const wallets: Record<string, ArcadeWallet> = raw ? JSON.parse(raw) : {}
    delete wallets[userId]
    localStorage.setItem(WALLET_KEY, JSON.stringify(wallets))
  } catch {}
}
