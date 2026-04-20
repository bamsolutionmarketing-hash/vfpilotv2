// ── Shared 2D Physics Engine for Arcade Platformer Games ────────────────────────

export interface Vec2 {
  x: number
  y: number
}

export interface PhysicsBody {
  pos: Vec2
  vel: Vec2
  width: number
  height: number
  onGround: boolean
  gravity: number
  friction: number
  bounciness: number
}

export interface Platform {
  x: number
  y: number
  width: number
  height: number
  type: 'solid' | 'pass-through' | 'slippery' | 'bounce'
  color?: string
}

export interface CollisionResult {
  collided: boolean
  side: 'top' | 'bottom' | 'left' | 'right' | 'none'
  overlap: number
}

// ── Create a physics body ─────────────────────────────────────────────────────
export function createBody(
  x: number, y: number,
  width: number, height: number,
  gravity: number = 980,
  friction: number = 0.85,
  bounciness: number = 0
): PhysicsBody {
  return {
    pos: { x, y },
    vel: { x: 0, y: 0 },
    width,
    height,
    onGround: false,
    gravity,
    friction,
    bounciness,
  }
}

// ── Update body physics ──────────────────────────────────────────────────────
export function updateBody(body: PhysicsBody, dt: number): void {
  // Apply gravity
  body.vel.y += body.gravity * dt

  // Apply friction (horizontal)
  body.vel.x *= body.friction

  // Update position
  body.pos.x += body.vel.x * dt
  body.pos.y += body.vel.y * dt

  // Reset ground state
  body.onGround = false
}

// ── AABB Collision Detection ─────────────────────────────────────────────────
export function checkCollision(body: PhysicsBody, platform: Platform): CollisionResult {
  const bLeft = body.pos.x
  const bRight = body.pos.x + body.width
  const bTop = body.pos.y
  const bBottom = body.pos.y + body.height

  const pLeft = platform.x
  const pRight = platform.x + platform.width
  const pTop = platform.y
  const pBottom = platform.y + platform.height

  // No overlap
  if (bRight <= pLeft || bLeft >= pRight || bBottom <= pTop || bTop >= pBottom) {
    return { collided: false, side: 'none', overlap: 0 }
  }

  // Calculate overlaps on each side
  const overlapLeft = bRight - pLeft
  const overlapRight = pRight - bLeft
  const overlapTop = bBottom - pTop
  const overlapBottom = pBottom - bTop

  // Find minimum overlap to determine collision side
  const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom)

  let side: CollisionResult['side'] = 'none'
  if (minOverlap === overlapTop && body.vel.y >= 0) side = 'top'
  else if (minOverlap === overlapBottom && body.vel.y < 0) side = 'bottom'
  else if (minOverlap === overlapLeft) side = 'left'
  else if (minOverlap === overlapRight) side = 'right'

  return { collided: true, side, overlap: minOverlap }
}

// ── Resolve collision ────────────────────────────────────────────────────────
export function resolveCollision(body: PhysicsBody, platform: Platform, collision: CollisionResult): void {
  if (!collision.collided) return

  if (platform.type === 'pass-through' && collision.side !== 'top') return

  switch (collision.side) {
    case 'top':
      body.pos.y = platform.y - body.height
      if (platform.type === 'bounce') {
        body.vel.y = -body.vel.y * body.bounciness
      } else if (platform.type === 'slippery') {
        body.vel.y = 0
        body.onGround = true
        // Extra slide friction
        body.vel.x *= 0.98
      } else {
        body.vel.y = 0
        body.onGround = true
      }
      break
    case 'bottom':
      body.pos.y = platform.y + platform.height
      body.vel.y = Math.abs(body.vel.y) * body.bounciness
      break
    case 'left':
      body.pos.x = platform.x - body.width
      body.vel.x = 0
      break
    case 'right':
      body.pos.x = platform.x + platform.width
      body.vel.x = 0
      break
  }
}

// ── Process all collisions for a body ────────────────────────────────────────
export function processCollisions(body: PhysicsBody, platforms: Platform[]): void {
  for (const platform of platforms) {
    const collision = checkCollision(body, platform)
    resolveCollision(body, platform, collision)
  }
}

// ── Apply jump ───────────────────────────────────────────────────────────────
export function jump(body: PhysicsBody, force: number): boolean {
  if (!body.onGround) return false
  body.vel.y = -force
  body.onGround = false
  return true
}

// ── Apply horizontal movement ────────────────────────────────────────────────
export function moveHorizontal(body: PhysicsBody, acceleration: number): void {
  body.vel.x += acceleration
}

// ── Check if body is out of bounds ───────────────────────────────────────────
export function isOutOfBounds(body: PhysicsBody, worldWidth: number, worldHeight: number): boolean {
  return (
    body.pos.y > worldHeight ||
    body.pos.x + body.width < 0 ||
    body.pos.x > worldWidth
  )
}

// ── Clamp velocity ──────────────────────────────────────────────────────────
export function clampVelocity(body: PhysicsBody, maxVelX: number, maxVelY: number): void {
  body.vel.x = Math.max(-maxVelX, Math.min(maxVelX, body.vel.x))
  body.vel.y = Math.max(-maxVelY, Math.min(maxVelY, body.vel.y))
}

// ── Convert candles to platforms ─────────────────────────────────────────────
import { Candle } from './market-engine'

export function candlesToPlatforms(
  candles: Candle[],
  chartWidth: number,
  chartHeight: number,
  padding: { top: number; bottom: number } = { top: 40, bottom: 40 }
): Platform[] {
  if (candles.length === 0) return []

  const minPrice = Math.min(...candles.map(c => c.low))
  const maxPrice = Math.max(...candles.map(c => c.high))
  const priceRange = maxPrice - minPrice || 1
  const drawHeight = chartHeight - padding.top - padding.bottom

  const candleSpacing = chartWidth / candles.length
  const candleWidth = candleSpacing * 0.7

  return candles.map((c, i) => {
    const isGreen = c.close >= c.open
    const bodyTop = padding.top + (1 - (Math.max(c.open, c.close) - minPrice) / priceRange) * drawHeight
    const bodyBottom = padding.top + (1 - (Math.min(c.open, c.close) - minPrice) / priceRange) * drawHeight
    const bodyHeight = Math.max(4, bodyBottom - bodyTop)

    return {
      x: i * candleSpacing + (candleSpacing - candleWidth) / 2,
      y: bodyTop,
      width: candleWidth,
      height: bodyHeight,
      type: isGreen ? 'solid' as const : 'slippery' as const,
      color: isGreen ? '#10b981' : '#ef4444',
    }
  })
}
