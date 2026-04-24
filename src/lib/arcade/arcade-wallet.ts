// ── Arcade Wallet Engine — VFC (Virtual Finance Coins) ─────────────────────────
// Shared capital pool used across ALL Trade Arcade games.
// Now backed by Supabase for secure P2P transfers and global sync.

import { supabase } from '@/lib/supabase/client'

// ── Constants ──────────────────────────────────────────────────────────────────
export const VFC_STARTING_BALANCE = 2_000
export const VFC_MIN_BET = 100
export const XP_TO_VFC_RATE = 20
export const VFC_CURRENCY = 'VFC'
export const DAILY_XP_CAP = 50

export const BET_CONFIG = {
  easy:   { bet: 100, winPayout: 150,  label: 'Dễ' },
  medium: { bet: 250, winPayout: 400,  label: 'Trung bình' },
  hard:   { bet: 500, winPayout: 850,  label: 'Khó' },
} as const

export type GameDifficulty = keyof typeof BET_CONFIG

// ── Payout Multiplier by Accuracy ─────────────────────────────────────────────
export function calculatePayout(
  difficulty: GameDifficulty,
  accuracy: number
): { outcome: 'win' | 'partial' | 'loss'; vfcDelta: number; label: string } {
  const config = BET_CONFIG[difficulty]
  const netWin = config.winPayout - config.bet

  if (accuracy >= 75) {
    return { outcome: 'win', vfcDelta: netWin, label: `+${netWin} VFC` }
  } else if (accuracy >= 50) {
    return { outcome: 'partial', vfcDelta: 0, label: '±0 VFC (Hòa vốn)' }
  } else {
    return { outcome: 'loss', vfcDelta: -config.bet, label: `-${config.bet} VFC` }
  }
}

// ── Storage Keys (Fallback) ───────────────────────────────────────────────────
const XP_BALANCE_KEY = 'vf_xp_balance'

export interface ArcadeWallet {
  userId: string
  balance: number
  totalWon: number
  totalLost: number
  gamesPlayed: number
  lastUpdated: number
}

// ── Get Wallet (Async) ─────────────────────────────────────────────────────────
export async function getWallet(userId: string): Promise<ArcadeWallet> {
  // 1. Try Supabase
  const { data, error } = await supabase
    .from('arcade_wallets')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (data) {
    return {
      userId: data.user_id,
      balance: data.balance ?? VFC_STARTING_BALANCE,
      totalWon: data.total_won ?? 0,
      totalLost: data.total_lost ?? 0,
      gamesPlayed: data.games_played ?? 0,
      lastUpdated: data.updated_at ? new Date(data.updated_at).getTime() : Date.now(),
    }
  }

  // 2. Create if not exists
  const newWallet: ArcadeWallet = {
    userId,
    balance: VFC_STARTING_BALANCE,
    totalWon: 0,
    totalLost: 0,
    gamesPlayed: 0,
    lastUpdated: Date.now(),
  }

  try {
    await supabase.from('arcade_wallets').insert({
      user_id: userId,
      balance: VFC_STARTING_BALANCE,
      total_won: 0,
      total_lost: 0,
      games_played: 0
    })
  } catch (e) {
    // Already exists or network error
  }

  return newWallet
}

// ── Deduct Bet (Async) ────────────────────────────────────────────────────────
export async function deductBet(
  userId: string,
  difficulty: GameDifficulty
): Promise<{ success: boolean; newBalance: number; betAmount: number }> {
  const betAmount = BET_CONFIG[difficulty].bet

  // Admin bypass
  if (userId.startsWith('admin-')) {
    return { success: true, newBalance: 999999, betAmount: 0 }
  }

  // We use a transaction-like update with a filter to ensure balance doesn't go negative
  const { data, error } = await supabase.rpc('deduct_vfc_safe', {
    p_user_id: userId,
    p_amount: betAmount
  })

  if (error || !data) {
    // Fallback or detailed error
    const wallet = await getWallet(userId)
    return { success: false, newBalance: wallet.balance, betAmount }
  }

  return { success: true, newBalance: data as number, betAmount }
}

// ── Spend VFC (Generic) ────────────────────────────────────────────────────────
export async function spendVFC(userId: string, amount: number): Promise<{ success: boolean; newBalance: number }> {
  if (userId.startsWith('admin-')) return { success: true, newBalance: 999999 }

  const { data, error } = await supabase.rpc('deduct_vfc_safe', {
    p_user_id: userId,
    p_amount: amount
  })

  if (error || !data) {
    const wallet = await getWallet(userId)
    return { success: false, newBalance: wallet.balance }
  }

  return { success: true, newBalance: data as number }
}

// ── Settle Game (Async) ────────────────────────────────────────────────────────
export async function settleGame(
  userId: string,
  difficulty: GameDifficulty,
  accuracy: number
): Promise<{ outcome: 'win' | 'partial' | 'loss'; vfcDelta: number; newBalance: number; label: string }> {
  const { outcome, vfcDelta, label } = calculatePayout(difficulty, accuracy)
  const config = BET_CONFIG[difficulty]

  let payout = 0
  let winDelta = 0
  let lossDelta = 0

  if (outcome === 'win') {
    payout = config.winPayout
    winDelta = config.winPayout - config.bet
  } else if (outcome === 'partial') {
    payout = config.bet
  } else {
    lossDelta = config.bet
  }

  const { data, error } = await supabase.rpc('settle_vfc_game', {
    p_user_id: userId,
    p_payout: payout,
    p_win_delta: winDelta,
    p_loss_delta: lossDelta
  })

  return { 
    outcome, 
    vfcDelta, 
    newBalance: (data as number) || 0, 
    label 
  }
}

// ── Bankruptcy Check (Async) ───────────────────────────────────────────────────
export async function isBankrupt(userId: string): Promise<boolean> {
  if (userId.startsWith('admin-')) return false
  const wallet = await getWallet(userId)
  return wallet.balance < VFC_MIN_BET
}

// ── XP → VFC Conversion (Async) ────────────────────────────────────────────────
export function getAvailableXP(): number {
  try {
    return parseInt(localStorage.getItem(XP_BALANCE_KEY) || '0')
  } catch { return 0 }
}

export async function convertXPtoVFC(
  userId: string,
  xpAmount: number
): Promise<{ success: boolean; vfcReceived: number; newBalance: number; error?: string }> {
  if (xpAmount < 30) {
    const wallet = await getWallet(userId)
    return { success: false, vfcReceived: 0, newBalance: wallet.balance, error: 'Cần ít nhất 30 XP.' }
  }

  const available = getAvailableXP()
  const isAdmin = userId.startsWith('admin-')
  const vfcReceived = Math.floor(xpAmount * XP_TO_VFC_RATE)

  if (isAdmin) {
    return { success: true, vfcReceived, newBalance: 999999 }
  }

  if (available < xpAmount) {
    const wallet = await getWallet(userId)
    return { success: false, vfcReceived: 0, newBalance: wallet.balance, error: 'Không đủ XP.' }
  }
  
  const { data, error } = await supabase.rpc('add_vfc_safe', {
    p_user_id: userId,
    p_amount: vfcReceived
  })

  if (error) {
    const wallet = await getWallet(userId)
    return { success: false, vfcReceived: 0, newBalance: wallet.balance, error: 'Lỗi hệ thống.' }
  }

  // Deduct XP locally (only for non-admins)
  if (!isAdmin) {
    localStorage.setItem(XP_BALANCE_KEY, String(available - xpAmount))
  }

  return { success: true, vfcReceived, newBalance: data as number }
}

export async function addVFC(userId: string, amount: number): Promise<number> {
  const { data } = await supabase.rpc('add_vfc_safe', {
    p_user_id: userId,
    p_amount: amount
  })
  return (data as number) || 0
}

export function awardXPToPool(xpAmount: number): void {
  try {
    const current = getAvailableXP()
    localStorage.setItem(XP_BALANCE_KEY, String(current + xpAmount))
  } catch {}
}

export function formatVFC(amount: number): string {
  if (amount === undefined || amount === null || isNaN(amount)) return '0'
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(1)}K`
  return amount.toString()
}
