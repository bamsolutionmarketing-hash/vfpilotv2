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
  absorptionLevel: number // 0-100% absorption
  label?: string
}

interface Obstacle {
  id: number
  x: number
  y: number
  width: number
  height: number
  type: 'resistance' | 'stop_hunt' | 'whale_wall'
  warningTime: number // Frames left before appearing
  active: boolean
  label: string
}

interface LiquidityZone {
  id: number
  x: number
  y: number
  width: number
  height: number
  amount: number // Available liquidity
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
  fuel: number // Liquidity/fuel
  cameraY: number
  currentPlatform: Platform | null
  squeezeStreak: number
  jumpCount: number // Consecutive jumps
  lastJumpTime: number // Last jump frame
  jumpDelay: number // Delay between jumps
  gravityMultiplier: number // Gravity factor (increases when absorbed)
  whaleAction: 'accumulating' | 'distributing' | 'neutral' // Whale behavior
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
const JUMP_DELAY_FRAMES = 45 // ~0.75s delay between 2 air jumps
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
    
    const rand = Math.random()
    let type: Platform['type'] = 'normal'
    let isGreen = Math.random() > 0.4
    let strength = 1
    let absorptionLevel = 0
    let label = ''
    
    if (rand < 0.12) {
      type = 'absorption'
      isGreen = true
      strength = 2
      absorptionLevel = Math.random() * 30 + 50 // 50-80% absorption
      label = '🐋 ACCUM'
    } else if (rand < 0.22) {
      type = 'distribution'
      isGreen = false
      strength = 1
      absorptionLevel = Math.random() * 20 // 0-20% absorption
      label = '🐋 DISTRIB'
    } else if (rand < 0.30) {
      type = 'squeeze'
      isGreen = true
      strength = 4
      label = '⚡ SQUEEZE'
    } else if (rand < 0.40) {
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
      warningTime: 120, // 2s warning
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
            setState(prev => ({ 
              ...prev, 
              velY: JUMP_FORCE * (1 - prev.gravityMultiplier * 0.1),
              onGround: false,
              jumpCount: 1,
              lastJumpTime: now
            }))
          } else if (canJump && state.fuel > 15) {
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
        
        if (jumpDelay > 0) jumpDelay--
        
        if (keysPressed.current.has('ArrowLeft')) velX = -MOVE_SPEED
        else if (keysPressed.current.has('ArrowRight')) velX = MOVE_SPEED
        else velX *= 0.9

        const currentGravity = BASE_GRAVITY * gravityMultiplier * (1 + whaleIntensity / 200)
        velY += currentGravity * dt
        playerY += velY * dt
        playerX += velX * dt

        if (playerX < -PLAYER_SIZE) playerX = VIEW_BOX_WIDTH
        if (playerX > VIEW_BOX_WIDTH) playerX = -PLAYER_SIZE

        const screenY = playerY - cameraY
        if (screenY < 300) cameraY = playerY - 300

        const currentHeight = Math.max(0, Math.floor((VIEW_BOX_HEIGHT - playerY) / 10))
        if (currentHeight > height) {
          height = currentHeight
          onScore(currentHeight - prev.height)
        }

        if (fuel < FUEL_MAX) fuel += 0.08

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
                bounceForce = JUMP_FORCE * (1 - plat.absorptionLevel / 200)
                newGravityMultiplier = 1 + plat.absorptionLevel / 100
                newWhaleIntensity = plat.absorptionLevel
                scoreBonus = Math.floor(plat.absorptionLevel / 2)
                createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE, '#8b5cf6', 8)
                break
                
              case 'distribution':
                bounceForce = JUMP_FORCE * 0.4
                newGravityMultiplier = 1.5
                newWhaleIntensity = 80
                scoreBonus = 5
                createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE, '#ef4444', 10)
                break
                
              case 'squeeze':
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

        for (const obs of obstacles) {
          if (obs.active &&
              playerX + PLAYER_SIZE > obs.x &&
              playerX < obs.x + obs.width &&
              playerY + PLAYER_SIZE > obs.y &&
              playerY < obs.y + obs.height) {
            velY = JUMP_FORCE * 0.3
            fuel = Math.max(0, fuel - 20)
            newGravityMultiplier = 1.3
            createParticles(playerX + PLAYER_SIZE/2, playerY + PLAYER_SIZE/2, '#dc2626', 10)
          }
        }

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

      setLiquidityZones(prevZones => 
        prevZones.filter(zone => zone.y < state.cameraY + VIEW_BOX_HEIGHT + 200)
      )

      setPlatforms(prevPlats => {
        const highestPlat = prevPlats.reduce((min, p) => p.y < min ? p.y : min, prevPlats[0]?.y || 0)
        
        if (highestPlat > state.cameraY - 400) {
          const newPlat = generatePlatform(highestPlat - PLATFORM_GAP_Y)
          
          if (Math.random() < 0.25) {
            setObstacles(prev => [...prev, generateObstacle(newPlat.y - PLATFORM_GAP_Y / 3)])
          }
          
          if (Math.random() < 0.35) {
            setLiquidityZones(prev => [...prev, generateLiquidityZone(newPlat.y)])
          }
          
          return [...prevPlats.slice(-30), newPlat]
        }
        return prevPlats.filter(p => p.y < state.cameraY + VIEW_BOX_HEIGHT + 200)
      })

      setParticles(prev => 
        prev
          .map(p => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, life: p.life - 1 }))
          .filter(p => p.life > 0)
      )

      setWarnings(() => {
        const activeWarnings: {x: number, y: number, text: string, time: number}[] = []
        obstacles.forEach(obs => {
          if (!obs.active && obs.warningTime > 0 && obs.warningTime < 90) {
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
    <div className="relative w-full h-full bg-[#fafafa] overflow-hidden select-none">
      <div className="w-full h-full relative">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 ${state.cameraY} ${VIEW_BOX_WIDTH} ${VIEW_BOX_HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0"
        >
        <defs>
          <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset={50 + state.whaleIntensity / 2 + '%'} stopColor={state.whaleAction === 'accumulating' ? '#f0f9ff' : state.whaleAction === 'distributing' ? '#fff1f2' : '#fafafa'} />
            <stop offset="100%" stopColor="#f8fafc" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#skyGradient)" />

        {Array.from({ length: 15 }).map((_, i) => {
          const y = Math.floor(state.cameraY / 100) * 100 + i * 100
          const opacity = 0.2 - (state.gravityMultiplier - 1) * 0.05
          return (
            <line
              key={i}
              x1={0}
              y1={y}
              x2={VIEW_BOX_WIDTH}
              y2={y}
              stroke="#e2e8f0"
              strokeWidth="0.5"
              strokeDasharray="5,5"
              opacity={Math.max(0.05, opacity)}
            />
          )
        })}

        {liquidityZones.map((zone) => (
          !zone.depleted && (
            <g key={zone.id}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.width}
                height={zone.height}
                fill="rgba(16, 185, 129, 0.05)"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4,4"
                rx="8"
              >
                <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
              </rect>
              <text x={zone.x + zone.width/2} y={zone.y - 5} textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="bold">💧 +{Math.floor(zone.amount)}</text>
            </g>
          )
        ))}

        {platforms.map((plat) => {
          const getColor = () => {
            switch (plat.type) {
              case 'absorption': return '#8b5cf6'
              case 'distribution': return '#f43f5e'
              case 'squeeze': return '#f59e0b'
              case 'liquidity': return '#10b981'
              case 'trap': return '#94a3b8'
              default: return plat.isGreen ? '#10b981' : '#f43f5e'
            }
          }
          const color = getColor()
          const absorptionBarWidth = plat.absorptionLevel / 100 * plat.width
          
          return (
            <g key={plat.id}>
              <rect
                x={plat.x}
                y={plat.y}
                width={plat.width}
                height={plat.height}
                fill={color}
                rx="7"
                opacity={0.85 + (plat.strength / 15)}
              />
              
              {(plat.type === 'absorption' || plat.type === 'distribution') && (
                <>
                  <rect x={plat.x} y={plat.y - 6} width={plat.width} height={4} fill="#f1f5f9" rx="2" />
                  <rect
                    x={plat.x}
                    y={plat.y - 6}
                    width={absorptionBarWidth}
                    height={4}
                    fill={plat.type === 'absorption' ? '#8b5cf6' : '#f43f5e'}
                    rx="2"
                  >
                    <animate attributeName="width" values={`${absorptionBarWidth-5};${absorptionBarWidth+5};${absorptionBarWidth-5}`} dur="1s" repeatCount="indefinite" />
                  </rect>
                </>
              )}
              
              {plat.label && (
                <text x={plat.x + plat.width/2} y={plat.y - 12} textAnchor="middle" fill={color} fontSize="10" fontWeight="black">
                  {plat.label}
                </text>
              )}
            </g>
          )
        })}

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
                  rx="6"
                  opacity={warningOpacity}
                >
                  <animate attributeName="stroke-opacity" values="1;0.2;1" dur="0.4s" repeatCount="indefinite" />
                </rect>
                <text x={obs.x + obs.width/2} y={obs.y - 8} textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold" opacity={warningOpacity}>
                  ⚠️ {obs.label}
                </text>
              </g>
            )
          }
          return null
        })}

        {obstacles.map((obs) => obs.active && (
          <g key={obs.id}>
            <rect
              x={obs.x}
              y={obs.y}
              width={obs.width}
              height={obs.height}
              fill={obs.type === 'stop_hunt' ? '#f43f5e' : obs.type === 'whale_wall' ? '#8b5cf6' : '#f97316'}
              stroke="#fff"
              strokeWidth="2"
              rx="6"
            >
              <animate attributeName="opacity" values="0.9;1;0.9" dur="0.3s" repeatCount="indefinite" />
            </rect>
            <text x={obs.x + obs.width/2} y={obs.y + obs.height/2 + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
              {obs.type === 'stop_hunt' ? '🎯' : obs.type === 'whale_wall' ? '🐋' : '🧱'}
            </text>
          </g>
        ))}

        <g transform={`translate(${state.playerX}, ${state.playerY})`}>
          <rect x="8" y="0" width="12" height="24" fill={state.gravityMultiplier > 1.2 ? '#f43f5e' : '#f97316'} rx="6" />
          <polygon points="14,0 20,10 8,10" fill="#ea580c" />
          <circle cx="14" cy="10" r="4" fill="#bae6fd" />
          
          {state.velY < -2 && (
            <polygon
              points={`8,24 14,${32 + state.jumpCount * 4} 20,24`}
              fill={state.jumpDelay > 0 ? '#cbd5e1' : state.fuel < 20 ? '#f43f5e' : '#f59e0b'}
              opacity="0.9"
            >
              <animate attributeName="points" values={`8,24 14,32 20,24;8,24 14,36 20,24;8,24 14,32 20,24`} dur="0.1s" repeatCount="indefinite" />
            </polygon>
          )}
        </g>

        {particles.map((p) => (
          <circle key={p.id} cx={p.x} cy={p.y} r={p.size} fill={p.color} opacity={p.life / 40} />
        ))}
      </svg>
      </div>

      <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
        <div className="bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm px-4 py-2 rounded-2xl flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Height</span>
            <span className="font-black text-slate-900">{state.height}m</span>
          </div>
          {state.squeezeStreak > 1 && (
            <span className="text-[10px] font-black text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">⚡x{state.squeezeStreak} squeeze!</span>
          )}
        </div>
        
        <div className="flex gap-3">
          <div className="bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm px-4 py-2 rounded-2xl flex flex-col items-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Gravity</span>
            <span className={`font-black ${state.gravityMultiplier > 1.3 ? 'text-red-500' : 'text-slate-900'}`}>
              {state.gravityMultiplier.toFixed(1)}x
            </span>
          </div>
          
          {state.whaleIntensity > 30 && (
            <div className="bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm px-4 py-2 rounded-2xl flex items-center gap-2 animate-in fade-in zoom-in">
              <span className="text-xl">🐋</span>
              <span className={`text-[10px] font-black uppercase tracking-widest ${state.whaleAction === 'accumulating' ? 'text-purple-500' : 'text-red-500'}`}>
                {state.whaleAction === 'accumulating' ? 'ACCUMULATING' : 'DISTRIBUTING'}
              </span>
            </div>
          )}
        </div>
        
        <div className="bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm px-4 py-2 rounded-2xl flex flex-col w-32">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Fuel</span>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${state.fuel < 25 ? 'bg-red-500' : 'bg-emerald-500'}`}
              style={{ width: `${state.fuel}%` }}
            />
          </div>
        </div>
      </div>

      {state.jumpDelay > 0 && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg animate-pulse">
          COOLDOWN: {Math.ceil(state.jumpDelay / 15) / 4}s
        </div>
      )}

      {state.phase === 'ready' && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/95 backdrop-blur-sm z-50 overflow-auto">
          <div className="text-center space-y-6 max-w-sm px-8 py-10 w-full">
            <div className="text-6xl">🚀</div>
            <h2 className="text-3xl font-black text-slate-900">Short Squeeze Jumper</h2>
            <p className="text-sm text-slate-500 font-medium">
              Ride the short squeeze momentum! Avoid whale accumulation and distribution zones.
            </p>
            
            <div className="bg-slate-50 rounded-3xl p-5 space-y-4 text-left border border-slate-100">
              <div className="flex items-start gap-3">
                <span className="text-xl">🐋</span>
                <div>
                  <p className="text-[11px] font-black text-purple-600 uppercase">Accumulation</p>
                  <p className="text-[10px] text-slate-500">Gravity increases, harder to jump high.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl">🐋</span>
                <div>
                  <p className="text-[11px] font-black text-red-600 uppercase">Distribution</p>
                  <p className="text-[10px] text-slate-500">Very heavy gravity, risky area.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl">⚡</span>
                <div>
                  <p className="text-[11px] font-black text-amber-600 uppercase">Short Squeeze</p>
                  <p className="text-[10px] text-slate-500">Massive boost and clears all penalties!</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={startGame}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/30 active:scale-95 uppercase tracking-widest"
            >
              START MISSION →
            </button>
          </div>
        </div>
      )}

      {state.phase === 'gameover' && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/95 backdrop-blur-md z-50">
          <div className="text-center space-y-6 max-w-sm px-8 py-10">
            <div className="text-6xl">💥</div>
            <h2 className="text-3xl font-black text-slate-900 italic">MISSION ENDED</h2>
            <div className="text-5xl font-black text-emerald-500">{state.height}m</div>
            <p className="text-sm text-slate-500 font-medium">
              {state.height > 800 ? 'Absolute short squeeze master! You beat the whales!' : 
               state.height > 400 ? 'Not bad! Watch out for those accumulation zones next time.' : 
               'Try again! Focus on liquidity and wait for the squeeze.'}
            </p>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest animate-pulse">Closing Mission...</p>
          </div>
        </div>
      )}

      {state.phase === 'playing' && (
        <div className="absolute bottom-10 left-6 right-6 flex justify-between items-center md:hidden">
          <button
            onTouchStart={(e) => { e.preventDefault(); handleMoveLeft() }}
            className="w-16 h-16 rounded-full bg-white/90 border border-slate-200 shadow-lg text-2xl active:bg-slate-50 flex items-center justify-center"
          >
            {'<'}
          </button>
          <button
            onTouchStart={(e) => { e.preventDefault(); handleJump() }}
            className="w-20 h-20 rounded-full bg-emerald-500/90 shadow-xl shadow-emerald-500/30 text-sm font-black text-white active:bg-emerald-600 flex items-center justify-center"
          >
            {state.jumpDelay > 0 ? '⏳' : 'BOOST'}
          </button>
          <button
            onTouchStart={(e) => { e.preventDefault(); handleMoveRight() }}
            className="w-16 h-16 rounded-full bg-white/90 border border-slate-200 shadow-lg text-2xl active:bg-slate-50 flex items-center justify-center"
          >
            {'>'}
          </button>
        </div>
      )}
    </div>
  )
}
