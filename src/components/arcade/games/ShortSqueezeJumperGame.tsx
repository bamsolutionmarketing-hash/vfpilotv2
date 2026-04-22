'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

// Types
interface Platform {
  id: number
  x: number
  y: number
  width: number
  height: number
  type: 'normal' | 'squeeze' | 'liquidity' | 'absorption' | 'distribution' | 'trap'
  isGreen: boolean
  strength: number // 1-5
  absorptionLevel: number // 0-100% quỹ đang hấp thụ
  label?: string
}

interface Obstacle {
  id: number
  x: number
  y: number
  width: number
  height: number
  type: 'resistance' | 'stop_hunt' | 'whale_wall'
  warningTime: number // Frames còn lại trước khi xuất hiện
  active: boolean
  label: string
}

interface LiquidityZone {
  id: number
  x: number
  y: number
  width: number
  height: number
  amount: number // Thanh khoản có sẵn
  depleted: boolean
}

interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
  size: number
}

interface GameState {
  phase: 'ready' | 'playing' | 'gameover'
  playerX: number
  playerY: number
  velX: number
  velY: number
  onGround: boolean
  score: number
  height: number
  fuel: number // Thanh khoản/fuel
  cameraY: number
  currentPlatform: Platform | null
  squeezeStreak: number
  jumpCount: number // Số lần nhảy liên tiếp
  lastJumpTime: number // Thời điểm nhảy cuối
  jumpDelay: number // Delay giữa các lần nhảy
  gravityMultiplier: number // Hệ số gravity (tăng khi bị hấp thụ)
  whaleAction: 'accumulating' | 'distributing' | 'neutral' // Hành động của quỹ lớn
  whaleIntensity: number // 0-100
}

// Constants
const PLAYER_SIZE = 36
const BASE_GRAVITY = 0.35
const JUMP_FORCE = -9
const MOVE_SPEED = 5
const BOOST_FORCE = -14
const FUEL_MAX = 100
const VIEW_BOX_WIDTH = 900
const VIEW_BOX_HEIGHT = 900
const JUMP_DELAY_FRAMES = 45 // ~0.75s delay giữa 2 lần nhảy
const PLATFORM_WIDTH = 90
const PLATFORM_HEIGHT = 14
const PLATFORM_GAP_Y = 80

export default function ShortSqueezeJumperGame({
  onScore,
  onComplete,
  isPaused,
}: {
  onScore: (points: number) => void
  onComplete: (finalScore: number) => void
  isPaused: boolean
}) {
  const [state, setState] = useState<GameState>({
    phase: 'ready',
    playerX: VIEW_BOX_WIDTH / 2 - PLAYER_SIZE / 2,
    playerY: VIEW_BOX_HEIGHT / 2 + 100,
    velX: 0,
    velY: 0,
    onGround: true,
    score: 0,
    height: 0,
    fuel: FUEL_MAX,
    cameraY: 0,
    currentPlatform: null,
    squeezeStreak: 0,
    jumpCount: 0,
    lastJumpTime: 0,
    jumpDelay: 0,
    gravityMultiplier: 1,
    whaleAction: 'neutral',
    whaleIntensity: 0,
  })

  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [obstacles, setObstacles] = useState<Obstacle[]>([])
  const [liquidityZones, setLiquidityZones] = useState<LiquidityZone[]>([])
  const [particles, setParticles] = useState<Particle[]>([])
  const [warnings, setWarnings] = useState<{x: number, y: number, text: string, time: number}[]>([])
  
  const platformCounter = useRef(0)
  const obstacleCounter = useRef(0)
  const liquidityCounter = useRef(0)
  const keysPressed = useRef<Set<string>>(new Set())
  const animationRef = useRef<number>()
  const lastTimeRef = useRef<number>(0)
  const frameCount = useRef(0)

  // Generate platform with whale accumulation/distribution mechanics
  const generatePlatform = useCallback((y: number): Platform => {
    platformCounter.current++
    const id = platformCounter.current
    const x = Math.random() * (VIEW_BOX_WIDTH - PLATFORM_WIDTH - 40) + 20
    
    // Whale behavior affects platform generation
    const rand = Math.random()
    let type: Platform['type'] = 'normal'
    let isGreen = Math.random() > 0.4
    let strength = 1
    let absorptionLevel = 0
    let label = ''
    
    if (rand < 0.12) {
      // Accumulation zone - quỹ đang hấp thụ (giá sideway nhưng tích lũy)
      type = 'absorption'
      isGreen = true
      strength = 2
      absorptionLevel = Math.random() * 30 + 50 // 50-80% absorption
      label = '🐋 ACCUM'
    } else if (rand < 0.22) {
      // Distribution zone - quỹ đang phân phối (bán ra)
      type = 'distribution'
      isGreen = false
      strength = 1
      absorptionLevel = Math.random() * 20 // 0-20% absorption
      label = '🐋 DISTRIB'
    } else if (rand < 0.30) {
      // Short squeeze zone
      type = 'squeeze'
      isGreen = true
      strength = 4
      label = '⚡ SQUEEZE'
    } else if (rand < 0.40) {
      // Liquidity pool - vùng thanh khoản dày
      type = 'liquidity'
      isGreen = true
      strength = 3
      label = '💧 LIQUID'
    } else if (rand < 0.48) {
      type = 'trap'
      isGreen = false
      strength = 0.6
      label = '⚠️ TRAP'
    }
    
    return {
      id, x, y, width: PLATFORM_WIDTH, height: PLATFORM_HEIGHT,
      type, isGreen, strength, absorptionLevel, label
    }
  }, [])

  // Generate obstacle with warning
  const generateObstacle = useCallback((y: number): Obstacle => {
    obstacleCounter.current++
    const id = obstacleCounter.current
    const rand = Math.random()
    let type: Obstacle['type'] = 'resistance'
    let label = ''
    
    if (rand < 0.33) {
      type = 'resistance'
      label = '🧱 RESIST'
    } else if (rand < 0.66) {
      type = 'stop_hunt'
      label = '🎯 STOP HUNT'
    } else {
      type = 'whale_wall'
      label = '🐋 WALL'
    }
    
    return {
      id,
      x: Math.random() * (VIEW_BOX_WIDTH - 100) + 50,
      y,
      width: 70,
      height: 18,
      type,
      warningTime: 120, // 2s warning (60fps)
      active: false,
      label
    }
  }, [])

  // Generate liquidity zone
  const generateLiquidityZone = useCallback((y: number): LiquidityZone => {
    liquidityCounter.current++
    return {
      id: liquidityCounter.current,
      x: Math.random() * (VIEW_BOX_WIDTH - 80) + 40,
      y: y + PLATFORM_GAP_Y / 2,
      width: 45,
      height: 30,
      amount: Math.random() * 50 + 30,
      depleted: false
    }
  }, [])

  // Initialize game world
  const initGameWorld = useCallback(() => {
    const initialPlatforms: Platform[] = []
    const initialObstacles: Obstacle[] = []
    const initialLiquidity: LiquidityZone[] = []
    
    let y = VIEW_BOX_HEIGHT / 2 + 120
    
    for (let i = 0; i < 12; i++) {
      initialPlatforms.push(generatePlatform(y))
      if (Math.random() < 0.3) {
        initialObstacles.push(generateObstacle(y - PLATFORM_GAP_Y / 2))
      }
      if (Math.random() < 0.4) {
        initialLiquidity.push(generateLiquidityZone(y))
      }
      y -= PLATFORM_GAP_Y
    }
    
    setPlatforms(initialPlatforms)
    setObstacles(initialObstacles)
    setLiquidityZones(initialLiquidity)
  }, [generatePlatform, generateObstacle, generateLiquidityZone])

  // Create particles
  const createParticles = useCallback((x: number, y: number, color: string, count: number = 5) => {
    const newParticles: Particle[] = []
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Math.random(),
        x,
        y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 40,
        color,
        size: Math.random() * 3 + 2
      })
    }
    setParticles(prev => [...prev, ...newParticles])
  }, [])

  // Start game
  const startGame = useCallback(() => {
    initGameWorld()
    setState(prev => ({
      ...prev,
      phase: 'playing',
      playerX: VIEW_BOX_WIDTH / 2 - PLAYER_SIZE / 2,
      playerY: VIEW_BOX_HEIGHT / 2 + 100,
      velX: 0,
      velY: 0,
      onGround: true,
      score: 0,
      height: 0,
      fuel: FUEL_MAX,
      cameraY: 0,
      currentPlatform: null,
      squeezeStreak: 0,
      jumpCount: 0,
      lastJumpTime: 0,
      jumpDelay: 0,
      gravityMultiplier: 1,
      whaleAction: 'neutral',
      whaleIntensity: 0,
    }))
    frameCount.current = 0
    lastTimeRef.current = performance.now()
  }, [initGameWorld])

  // Handle input with jump delay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current.add(e.key)
      
      if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault()
        
        if (state.phase === 'ready') {
          startGame()
        } else if (state.phase === 'playing') {
          const now = frameCount.current
          const canJump = state.jumpDelay <= 0
          
          if (state.onGround) {
            // Ground jump - reset counter
            setState(prev => ({ 
              ...prev, 
              velY: JUMP_FORCE * (1 - prev.gravityMultiplier * 0.1),
              onGround: false,
              jumpCount: 1,
              lastJumpTime: now
            }))
          } else if (canJump && state.fuel > 15) {
            // Air jump with delay and fuel
            const jumpNum = state.jumpCount + 1
            setState(prev => ({
              ...prev,
              velY: BOOST_FORCE * (0.8 + jumpNum * 0.1),
              fuel: prev.fuel - 15,
              jumpCount: jumpNum,
              lastJumpTime: now,
              jumpDelay: JUMP_DELAY_FRAMES
            }))
            createParticles(state.playerX + PLAYER_SIZE/2, state.playerY + PLAYER_SIZE, '#f59e0b', 6)
          }
        }
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [state.phase, state.onGround, state.fuel, state.jumpCount, state.jumpDelay, state.gravityMultiplier, state.playerX, state.playerY, startGame, createParticles])

  // Game loop
  useEffect(() => {
    if (state.phase !== 'playing' || isPaused) return

    const gameLoop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTimeRef.current) / 16.67, 2)
      lastTimeRef.current = currentTime
      frameCount.current++

      setState(prev => {
        let { 
          playerX, playerY, velX, velY, onGround, height, fuel, cameraY, 
          squeezeStreak, jumpDelay, gravityMultiplier, whaleIntensity 
        } = prev
        
        // Countdown jump delay
        if (jumpDelay > 0) jumpDelay--
        
        // Horizontal movement
        if (keysPressed.current.has('ArrowLeft')) velX = -MOVE_SPEED
        else if (keysPressed.current.has('ArrowRight')) velX = MOVE_SPEED
        else velX *= 0.9

        // Calculate gravity with absorption effect
        // When absorption is high, gravity increases (harder to go up)
        const currentGravity = BASE_GRAVITY * gravityMultiplier * (1 + whaleIntensity / 200)
        velY += currentGravity * dt
        playerY += velY * dt
        playerX += velX * dt

        // Wrap screen
        if (playerX < -PLAYER_SIZE) playerX = VIEW_BOX_WIDTH
        if (playerX > VIEW_BOX_WIDTH) playerX = -PLAYER_SIZE

        // Camera follow
        const screenY = playerY - cameraY
        if (screenY < 300) cameraY = playerY - 300

        // Update height
        const currentHeight = Math.max(0, Math.floor((VIEW_BOX_HEIGHT - playerY) / 10))
        if (currentHeight > height) {
          height = currentHeight
          onScore(currentHeight - prev.height)
        }

        // Regenerate fuel
        if (fuel < FUEL_MAX) fuel += 0.08

        // Check liquidity zone collision
        setLiquidityZones(prevZones => {
          return prevZones.map(zone => {
            if (!zone.depleted &&
                playerX + PLAYER_SIZE > zone.x &&
                playerX < zone.x + zone.width &&
                playerY + PLAYER_SIZE > zone.y &&
                playerY < zone.y + zone.height) {
              fuel = Math.min(FUEL_MAX, fuel + zone.amount)
              createParticles(zone.x + zone.width/2, zone.y + zone.height/2, '#10b981', 8)
              return { ...zone, depleted: true }
            }
            return zone
          })
        })

        // Collision with platforms
        onGround = false
        let landedPlatform: Platform | null = null
        let newGravityMultiplier = gravityMultiplier
        let newWhaleIntensity = whaleIntensity
        
        for (const plat of platforms) {
          if (
            velY > 0 &&
            playerX + PLAYER_SIZE > plat.x &&
            playerX < plat.x + plat.width &&
            playerY + PLAYER_SIZE > plat.y &&
            playerY + PLAYER_SIZE < plat.y + plat.height + 10
          ) {
            let bounceForce = JUMP_FORCE
            let scoreBonus = 0
            
            switch (plat.type) {
              case 'absorption':
                // Quỹ đang hấp thụ - giảm lực nhảy nhưng tích accumulation
                bounceForce = JUMP_FORCE * (1 - plat.absorptionLevel / 200)
                newGravityMultiplier = 1 + plat.absorptionLevel / 100
                newWhaleIntensity = plat.absorptionLevel
                scoreBonus = Math.floor(plat.absorptionLevel / 2)
                createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE, '#8b5cf6', 8)
                break
                
              case 'distribution':
                // Quỹ phân phối - rất khó nhảy, gravity tăng mạnh
                bounceForce = JUMP_FORCE * 0.4
                newGravityMultiplier = 1.5
                newWhaleIntensity = 80
                scoreBonus = 5
                createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE, '#ef4444', 10)
                break
                
              case 'squeeze':
                // Short squeeze - boost mạnh, xóa gravity penalty
                bounceForce = BOOST_FORCE
                newGravityMultiplier = 1
                newWhaleIntensity = 0
                scoreBonus = 100
                squeezeStreak++
                createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE, '#f59e0b', 12)
                break
                
              case 'liquidity':
                bounceForce = JUMP_FORCE * 1.2
                fuel = Math.min(FUEL_MAX, fuel + 25)
                scoreBonus = 30
                createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE, '#10b981', 6)
                break
                
              case 'trap':
                bounceForce = JUMP_FORCE * 0.6
                squeezeStreak = 0
                createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE, '#64748b', 4)
                break
                
              default:
                newGravityMultiplier = Math.max(1, gravityMultiplier - 0.02)
                newWhaleIntensity = Math.max(0, whaleIntensity - 1)
            }

            playerY = plat.y - PLAYER_SIZE
            velY = bounceForce
            onGround = true
            landedPlatform = plat
            
            if (scoreBonus > 0) onScore(scoreBonus)
            break
          }
        }

        // Check obstacle collision
        for (const obs of obstacles) {
          if (obs.active &&
              playerX + PLAYER_SIZE > obs.x &&
              playerX < obs.x + obs.width &&
              playerY + PLAYER_SIZE > obs.y &&
              playerY < obs.y + obs.height) {
            // Hit obstacle - knockback and penalty
            velY = JUMP_FORCE * 0.3
            fuel = Math.max(0, fuel - 20)
            newGravityMultiplier = 1.3
            createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE/2, '#dc2626', 10)
          }
        }

        // Game over check
        if (playerY - cameraY > VIEW_BOX_HEIGHT + 250) {
          onComplete(height)
          return { ...prev, phase: 'gameover' }
        }

        return {
          ...prev,
          playerX, playerY, velX, velY, onGround, height, fuel, cameraY,
          squeezeStreak, jumpDelay,
          gravityMultiplier: newGravityMultiplier,
          whaleIntensity: newWhaleIntensity,
          currentPlatform: landedPlatform,
          whaleAction: newWhaleIntensity > 50 ? 'accumulating' : newWhaleIntensity > 30 ? 'distributing' : 'neutral'
        }
      })

      // Update obstacles - countdown warnings then activate
      setObstacles(prevObs => {
        return prevObs.map(obs => {
          if (!obs.active && obs.warningTime > 0) {
            return { ...obs, warningTime: obs.warningTime - 1 }
          } else if (!obs.active && obs.warningTime <= 0) {
            return { ...obs, active: true }
          }
          return obs
        }).filter(obs => obs.y < state.cameraY + VIEW_BOX_HEIGHT + 300)
      })

      // Cleanup liquidity zones too far below
      setLiquidityZones(prevZones => 
        prevZones.filter(zone => zone.y < state.cameraY + VIEW_BOX_HEIGHT + 200)
      )

      // Generate new world elements
      setPlatforms(prevPlats => {
        const highestPlat = prevPlats.reduce((min, p) => p.y < min ? p.y : min, prevPlats[0]?.y || 0)
        
        if (highestPlat > state.cameraY - 400) {
          const newPlat = generatePlatform(highestPlat - PLATFORM_GAP_Y)
          
          // Occasionally add obstacle ahead
          if (Math.random() < 0.25) {
            setObstacles(prev => [...prev, generateObstacle(newPlat.y - PLATFORM_GAP_Y / 3)])
          }
          
          // Occasionally add liquidity zone
          if (Math.random() < 0.35) {
            setLiquidityZones(prev => [...prev, generateLiquidityZone(newPlat.y)])
          }
          
          return [...prevPlats.slice(-30), newPlat]
        }
        return prevPlats.filter(p => p.y < state.cameraY + VIEW_BOX_HEIGHT + 200)
      })

      // Update particles
      setParticles(prev => 
        prev
          .map(p => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, life: p.life - 1 }))
          .filter(p => p.life > 0)
      )

      // Update warnings display
      setWarnings(() => {
        const activeWarnings: {x: number, y: number, text: string, time: number}[] = []
        obstacles.forEach(obs => {
          if (!obs.active && obs.warningTime > 0 && obs.warningTime < 90) {
            // Show warning when close to appearing
            activeWarnings.push({
              x: obs.x,
              y: obs.y,
              text: obs.label,
              time: obs.warningTime
            })
          }
        })
        return activeWarnings
      })

      animationRef.current = requestAnimationFrame(gameLoop)
    }

    animationRef.current = requestAnimationFrame(gameLoop)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [state.phase, state.cameraY, isPaused, platforms, obstacles, generatePlatform, generateObstacle, generateLiquidityZone, createParticles, onScore, onComplete])

  // Touch controls
  const handleJump = () => {
    if (state.phase === 'ready') {
      startGame()
    } else if (state.phase === 'playing') {
      const now = frameCount.current
      const canJump = state.jumpDelay <= 0
      
      if (state.onGround) {
        setState(prev => ({ 
          ...prev, 
          velY: JUMP_FORCE * (1 - prev.gravityMultiplier * 0.1),
          onGround: false,
          jumpCount: 1,
          lastJumpTime: now
        }))
      } else if (canJump && state.fuel > 15 && state.velY < 8 && state.velY > -10) {
        const jumpNum = state.jumpCount + 1
        setState(prev => ({
          ...prev,
          velY: BOOST_FORCE * (0.8 + jumpNum * 0.1),
          fuel: prev.fuel - 15,
          jumpCount: jumpNum,
          lastJumpTime: now,
          jumpDelay: JUMP_DELAY_FRAMES
        }))
      }
    }
  }

  const handleMoveLeft = () => setState(prev => ({ ...prev, velX: -MOVE_SPEED }))
  const handleMoveRight = () => setState(prev => ({ ...prev, velX: MOVE_SPEED }))

  return (
    <div className="flex w-full h-full bg-surface-900 overflow-hidden select-none">
      {/* Left Banner */}
      <div className="w-28 flex-shrink-0 bg-surface-800 border-r border-surface-700 p-3 flex flex-col items-center justify-center z-20">
        <div className="h-full w-full bg-surface-700/50 rounded-xl border-2 border-dashed border-surface-600 flex items-center justify-center">
          <span className="text-surface-500 text-xs -rotate-90 whitespace-nowrap">🏦 Broker A</span>
        </div>
      </div>
      
      {/* Center Game Area */}
      <div className="flex-1 relative">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 ${state.cameraY} ${VIEW_BOX_WIDTH} ${VIEW_BOX_HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0"
        >
        {/* Background */}
        <defs>
          <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset={50 + state.whaleIntensity / 2 + '%'} stopColor={state.whaleAction === 'accumulating' ? '#1e1b4b' : state.whaleAction === 'distributing' ? '#2a1818' : '#1e293b'} />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#skyGradient)" />

        {/* Grid lines with absorption effect */}
        {Array.from({ length: 15 }).map((_, i) => {
          const y = Math.floor(state.cameraY / 100) * 100 + i * 100
          const opacity = 0.3 - (state.gravityMultiplier - 1) * 0.1
          return (
            <line
              key={i}
              x1={0}
              y1={y}
              x2={VIEW_BOX_WIDTH}
              y2={y}
              stroke="#334155"
              strokeWidth="0.5"
              strokeDasharray="5,5"
              opacity={Math.max(0.1, opacity)}
            />
          )
        })}

        {/* Liquidity Zones */}
        {liquidityZones.map((zone) => (
          !zone.depleted && (
            <g key={zone.id}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.width}
                height={zone.height}
                fill="rgba(16, 185, 129, 0.2)"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4,4"
                rx="4"
              >
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
              </rect>
              <text x={zone.x + zone.width/2} y={zone.y - 5} textAnchor="middle" fill="#10b981" fontSize="10">💧 +{Math.floor(zone.amount)}</text>
            </g>
          )
        ))}

        {/* Platforms */}
        {platforms.map((plat) => {
          const getColor = () => {
            switch (plat.type) {
              case 'absorption': return '#8b5cf6' // Purple for accumulation
              case 'distribution': return '#ef4444' // Red for distribution
              case 'squeeze': return '#f59e0b'
              case 'liquidity': return '#10b981'
              case 'trap': return '#64748b'
              default: return plat.isGreen ? '#10b981' : '#ef4444'
            }
          }
          const color = getColor()
          const absorptionBarWidth = plat.absorptionLevel / 100 * plat.width
          
          return (
            <g key={plat.id}>
              {/* Platform shadow */}
              <rect
                x={plat.x + 2}
                y={plat.y + 2}
                width={plat.width}
                height={plat.height}
                fill="rgba(0,0,0,0.3)"
                rx="2"
              />
              
              {/* Platform body */}
              <rect
                x={plat.x}
                y={plat.y}
                width={plat.width}
                height={plat.height}
                fill={color}
                stroke={color}
                strokeWidth="2"
                rx="2"
                opacity={0.8 + (plat.strength / 10)}
              />
              
              {/* Absorption level indicator (for accumulation/distribution) */}
              {(plat.type === 'absorption' || plat.type === 'distribution') && (
                <>
                  <rect
                    x={plat.x}
                    y={plat.y - 6}
                    width={plat.width}
                    height={4}
                    fill="#334155"
                    rx="2"
                  />
                  <rect
                    x={plat.x}
                    y={plat.y - 6}
                    width={absorptionBarWidth}
                    height={4}
                    fill={plat.type === 'absorption' ? '#22c55e' : '#ef4444'}
                    rx="2"
                  >
                    <animate attributeName="width" values={`${absorptionBarWidth-5};${absorptionBarWidth+5};${absorptionBarWidth-5}`} dur="1s" repeatCount="indefinite" />
                  </rect>
                </>
              )}
              
              {/* Label */}
              {plat.label && (
                <text x={plat.x + plat.width/2} y={plat.y - 12} textAnchor="middle" fill={color} fontSize="9" fontWeight="bold">
                  {plat.label}
                </text>
              )}
            </g>
          )
        })}

        {/* Obstacle warnings (before they appear) */}
        {obstacles.map((obs) => {
          if (!obs.active && obs.warningTime > 0 && obs.warningTime < 90) {
            const warningOpacity = obs.warningTime / 90
            return (
              <g key={`warning-${obs.id}`}>
                <rect
                  x={obs.x}
                  y={obs.y}
                  width={obs.width}
                  height={obs.height}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity={warningOpacity}
                >
                  <animate attributeName="stroke-opacity" values="1;0.3;1" dur="0.5s" repeatCount="indefinite" />
                </rect>
                <text x={obs.x + obs.width/2} y={obs.y - 8} textAnchor="middle" fill="#f59e0b" fontSize="10" opacity={warningOpacity}>
                  ⚠️ {obs.label} ({Math.ceil(obs.warningTime / 60)}s)
                </text>
              </g>
            )
          }
          return null
        })}

        {/* Active obstacles */}
        {obstacles.map((obs) => obs.active && (
          <g key={obs.id}>
            <rect
              x={obs.x}
              y={obs.y}
              width={obs.width}
              height={obs.height}
              fill={obs.type === 'stop_hunt' ? '#dc2626' : obs.type === 'whale_wall' ? '#7c3aed' : '#ea580c'}
              stroke="#fff"
              strokeWidth="2"
              rx="4"
            >
              <animate attributeName="opacity" values="0.8;1;0.8" dur="0.3s" repeatCount="indefinite" />
            </rect>
            <text x={obs.x + obs.width/2} y={obs.y + obs.height/2 + 4} textAnchor="middle" fill="#fff" fontSize="10">
              {obs.type === 'stop_hunt' ? '🎯' : obs.type === 'whale_wall' ? '🐋' : '🧱'}
            </text>
          </g>
        ))}

        {/* Player (Rocket) */}
        <g transform={`translate(${state.playerX}, ${state.playerY})`}>
          {/* Rocket body */}
          <rect x="8" y="0" width="8" height="20" fill={state.gravityMultiplier > 1.2 ? '#ef4444' : '#f97316'} rx="4" />
          <polygon points="12,0 16,8 8,8" fill="#ea580c" />
          <circle cx="12" cy="8" r="3" fill="#38bdf8" />
          <polygon points="4,14 8,14 8,20" fill="#ea580c" />
          <polygon points="16,14 20,14 16,20" fill="#ea580c" />
          
          {/* Flame */}
          {state.velY < -2 && (
            <polygon
              points={`8,20 12,${28 + state.jumpCount * 3} 16,20`}
              fill={state.jumpDelay > 0 ? '#64748b' : state.fuel < 20 ? '#ef4444' : '#f59e0b'}
              opacity="0.8"
            >
              <animate attributeName="points" values={`8,20 12,28 16,20;8,20 12,32 16,20;8,20 12,28 16,20`} dur="0.15s" repeatCount="indefinite" />
            </polygon>
          )}
          
          {/* Jump delay indicator */}
          {state.jumpDelay > 0 && (
            <circle cx="12" cy="-8" r="4" fill="#f59e0b" opacity={state.jumpDelay / JUMP_DELAY_FRAMES}>
              <animate attributeName="r" values="4;6;4" dur="0.3s" repeatCount="indefinite" />
            </circle>
          )}
        </g>

        {/* Particles */}
        {particles.map((p) => (
          <circle
            key={p.id}
            cx={p.x}
            cy={p.y}
            r={p.size}
            fill={p.color}
            opacity={p.life / 40}
          />
        ))}
      </svg>

      {/* HUD */}
      <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
        <div className="glass px-2 py-1 rounded-lg">
          <span className="text-xs text-surface-400">Độ cao:</span>
          <span className="ml-1 font-bold text-amber-400">{state.height}m</span>
          {state.squeezeStreak > 1 && (
            <span className="ml-1 text-xs text-orange-400">⚡x{state.squeezeStreak}</span>
          )}
        </div>
        
        <div className="flex gap-2">
          {/* Gravity indicator */}
          <div className="glass px-2 py-1 rounded-lg">
            <span className="text-xs text-surface-400">Trọng lực:</span>
            <span className={`ml-1 text-xs font-bold ${state.gravityMultiplier > 1.3 ? 'text-red-400' : state.gravityMultiplier > 1.1 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {state.gravityMultiplier.toFixed(1)}x
            </span>
          </div>
          
          {/* Whale indicator */}
          {state.whaleIntensity > 30 && (
            <div className="glass px-2 py-1 rounded-lg">
              <span className="text-xs text-surface-400">Quỹ lớn:</span>
              <span className={`ml-1 text-xs font-bold ${state.whaleAction === 'accumulating' ? 'text-purple-400' : 'text-red-400'}`}>
                {state.whaleAction === 'accumulating' ? '🐋 Hấp thụ' : '🐋 Phân phối'}
              </span>
            </div>
          )}
        </div>
        
        <div className="glass px-2 py-1 rounded-lg">
          <span className="text-xs text-surface-400">Nhiên liệu:</span>
          <div className="w-16 h-2 bg-surface-700 rounded-full mt-0.5">
            <div 
              className={`h-full rounded-full transition-all ${state.fuel < 20 ? 'bg-red-500' : 'bg-emerald-500'}`}
              style={{ width: `${state.fuel}%` }}
            />
          </div>
        </div>
      </div>

      {/* Jump delay warning */}
      {state.jumpDelay > 0 && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center">
          <span className="text-xs text-amber-400">⏳ Chờ nhảy... {Math.ceil(state.jumpDelay / 60)}s</span>
        </div>
      )}

      {/* Platform info */}
      {state.currentPlatform && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 glass px-3 py-1 rounded-xl animate-in fade-in">
          <div className="text-xs text-center">
            {state.currentPlatform.type === 'absorption' && (
              <span className="text-purple-400">🐋 Quỹ hấp thụ {Math.floor(state.currentPlatform.absorptionLevel)}% - Gravity tăng!</span>
            )}
            {state.currentPlatform.type === 'distribution' && (
              <span className="text-red-400">🐋 Quỹ bán ra - Rất khó nhảy!</span>
            )}
            {state.currentPlatform.type === 'squeeze' && (
              <span className="text-amber-400">⚡ SHORT SQUEEZE! Boost mạnh!</span>
            )}
          </div>
        </div>
      )}

      {/* Ready Screen */}
      {state.phase === 'ready' && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-900/90 backdrop-blur-sm z-50 overflow-auto">
          <div className="text-center space-y-3 max-w-sm px-4 py-4">
            <div className="text-4xl">🚀</div>
            <h2 className="text-lg font-bold">Short Squeeze Jumper</h2>
            <p className="text-xs text-surface-400">
              Nhảy lên theo đà short covering. Tránh vùng quỹ lớn đang hấp thụ/phân phối.
            </p>
            
            <div className="glass rounded-xl p-3 space-y-2 text-left text-xs">
              <p className="text-surface-400 font-bold">📊 Cơ chế:</p>
              <p className="text-purple-400">🐋 Accumulation - Hấp thụ, gravity tăng</p>
              <p className="text-red-400">🐋 Distribution - Phân phối, rất khó nhảy</p>
              <p className="text-amber-400">⚡ Squeeze - Boost mạnh, xóa penalty</p>
              <p className="text-emerald-400">💧 Liquidity - Nạp nhiên liệu</p>
              <p className="text-surface-400 mt-2">⏳ Nhảy 2 lần có delay 0.75s</p>
              <p className="text-surface-400">⚠️ Vật cản được cảnh báo trước</p>
            </div>
            
            <button
              onClick={startGame}
              className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors"
            >
              BẮT ĐẦU NHẢY →
            </button>
          </div>
        </div>
      )}

      {/* Game Over */}
      {state.phase === 'gameover' && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-900/95 backdrop-blur-sm z-50">
          <div className="text-center space-y-3">
            <div className="text-4xl">💥</div>
            <h2 className="text-lg font-bold">Rơi xuống!</h2>
            <div className="text-2xl font-bold text-amber-400">{state.height}m</div>
            <p className="text-xs text-surface-400">
              {state.height > 800 ? 'Short squeeze master! Bạn đã vượt qua cả quỹ lớn!' : 
               state.height > 400 ? 'Không tệ! Cần tránh accumulation zones tốt hơn.' : 
               'Thử lại! Tích nhiên liệu và chờ đúng thời điểm squeeze.'}
            </p>
            <button
              onClick={startGame}
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl"
            >
              Chơi lại ↻
            </button>
          </div>
        </div>
      )}

      {/* Mobile Controls */}
      {state.phase === 'playing' && (
        <div className="absolute bottom-20 left-4 right-4 flex justify-between items-center md:hidden">
          <button
            onTouchStart={handleMoveLeft}
            className="w-14 h-14 rounded-full bg-surface-700/80 text-xl active:bg-surface-600"
          >
            ⬅️
          </button>
          <button
            onTouchStart={handleJump}
            className="w-18 h-18 rounded-full bg-emerald-500/80 text-xl font-bold active:bg-emerald-600"
          >
            {state.jumpDelay > 0 ? '⏳' : '⬆️'}
          </button>
          <button
            onTouchStart={handleMoveRight}
            className="w-14 h-14 rounded-full bg-surface-700/80 text-xl active:bg-surface-600"
          >
            ➡️
          </button>
        </div>
      )}
      </div>
      
      {/* Right Banner */}
      <div className="w-28 flex-shrink-0 bg-surface-800 border-l border-surface-700 p-3 flex flex-col items-center justify-center z-20">
        <div className="h-full w-full bg-surface-700/50 rounded-xl border-2 border-dashed border-surface-600 flex items-center justify-center">
          <span className="text-surface-500 text-xs rotate-90 whitespace-nowrap">🏦 Broker B</span>
        </div>
      </div>
    </div>
  )
}
