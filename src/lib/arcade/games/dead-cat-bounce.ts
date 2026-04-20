// ── Game 1: Dead Cat Bounce ────────────────────────────────────────────────────
// 2D platformer: cat jumps on green candle platforms, avoids red candles (slippery)
// Falls through gaps = game over. Score = distance + coins collected.

import { Candle, generateSimulatedCandles } from '../market-engine'
import { createBody, updateBody, processCollisions, jump, moveHorizontal, clampVelocity, isOutOfBounds, candlesToPlatforms, type PhysicsBody, type Platform } from '../physics2d'

export interface DeadCatState {
  phase: 'ready' | 'playing' | 'over'
  cat: PhysicsBody
  platforms: Platform[]
  coins: { x: number; y: number; collected: boolean }[]
  score: number
  distance: number
  scrollSpeed: number
  chartOffset: number
  candles: Candle[]
  worldWidth: number
  worldHeight: number
}

const CAT_SIZE = 24
const JUMP_FORCE = 420
const MOVE_ACCEL = 600
const MAX_VEL_X = 300
const MAX_VEL_Y = 800
const SCROLL_SPEED = 80
const CHART_WIDTH = 2000
const CHART_HEIGHT = 400

// ── Initialize Game State ────────────────────────────────────────────────────
export function initDeadCatBounce(): DeadCatState {
  const candles = generateSimulatedCandles(60, 100)
  const platforms = candlesToPlatforms(candles, CHART_WIDTH, CHART_HEIGHT)

  // Add ground platform at start
  platforms.unshift({
    x: 0, y: CHART_HEIGHT - 30, width: 200, height: 30, type: 'solid', color: '#334155'
  })

  // Generate coins above green candle platforms
  const coins = platforms
    .filter(p => p.type === 'solid' && p.color === '#10b981')
    .map(p => ({
      x: p.x + p.width / 2 - 6,
      y: p.y - 30,
      collected: false,
    }))

  return {
    phase: 'ready',
    cat: createBody(50, CHART_HEIGHT - 30 - CAT_SIZE, CAT_SIZE, CAT_SIZE, 980, 0.85, 0),
    platforms,
    coins,
    score: 0,
    distance: 0,
    scrollSpeed: SCROLL_SPEED,
    chartOffset: 0,
    candles,
    worldWidth: CHART_WIDTH,
    worldHeight: CHART_HEIGHT + 100,
  }
}

// ── Start Game ───────────────────────────────────────────────────────────────
export function startDeadCatBounce(state: DeadCatState): DeadCatState {
  return { ...initDeadCatBounce(), phase: 'playing' }
}

// ── Update Game Tick ─────────────────────────────────────────────────────────
export function updateDeadCatBounce(state: DeadCatState, dt: number): DeadCatState {
  if (state.phase !== 'playing') return state

  const cat = { ...state.cat }
  updateBody(cat, dt)
  processCollisions(cat, state.platforms)
  clampVelocity(cat, MAX_VEL_X, MAX_VEL_Y)

  // Scroll world
  const chartOffset = state.chartOffset + state.scrollSpeed * dt
  const distance = state.distance + state.scrollSpeed * dt

  // Check coin collection
  const coins = state.coins.map(coin => {
    if (coin.collected) return coin
    const dx = (cat.pos.x + cat.width / 2) - (coin.x + 6 - chartOffset)
    const dy = (cat.pos.y + cat.height / 2) - (coin.y + 6)
    if (Math.abs(dx) < 20 && Math.abs(dy) < 20) {
      return { ...coin, collected: true }
    }
    return coin
  })

  const coinsCollected = coins.filter(c => c.collected).length - state.coins.filter(c => c.collected).length
  const score = state.score + coinsCollected * 50 + Math.floor(distance / 10)

  // Check game over (fell below screen)
  const phase = isOutOfBounds(cat, state.worldWidth, state.worldHeight) ? 'over' : 'playing'

  return {
    ...state,
    cat,
    chartOffset,
    distance,
    coins,
    score,
    phase,
  }
}

// ── Player Actions ───────────────────────────────────────────────────────────
export function deadCatJump(state: DeadCatState): DeadCatState {
  if (state.phase !== 'playing') return state
  const cat = { ...state.cat }
  jump(cat, JUMP_FORCE)
  return { ...state, cat }
}

export function deadCatMoveLeft(state: DeadCatState): DeadCatState {
  if (state.phase !== 'playing') return state
  const cat = { ...state.cat }
  moveHorizontal(cat, -MOVE_ACCEL * 0.016) // Approximate frame
  return { ...state, cat }
}

export function deadCatMoveRight(state: DeadCatState): DeadCatState {
  if (state.phase !== 'playing') return state
  const cat = { ...state.cat }
  moveHorizontal(cat, MOVE_ACCEL * 0.016)
  return { ...state, cat }
}

// ── Get Final Score ──────────────────────────────────────────────────────────
export function getDeadCatFinalScore(state: DeadCatState): { score: number; total: number } {
  return {
    score: state.score,
    total: 1000, // Max possible score reference
  }
}
