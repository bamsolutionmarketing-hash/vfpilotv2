// ── Rhythm Engine for Beat-Based Trading Games ─────────────────────────────────

import { Candle } from './market-engine'

export interface Beat {
  time: number      // milliseconds from start
  type: 'normal' | 'accent' | 'break' | 'drop'
  intensity: number  // 0-1
  candle: Candle
  index: number
}

export type Accuracy = 'perfect' | 'good' | 'ok' | 'miss'

interface EngineState {
  bpm: number
  beats: Beat[]
  startTime: number | null
  pausedAt: number | null
  listeners: Set<(beat: Beat) => void>
  rafId: number | null
  isRunning: boolean
}

const state: EngineState = {
  bpm: 60,
  beats: [],
  startTime: null,
  pausedAt: null,
  listeners: new Set(),
  rafId: null,
  isRunning: false,
}

// ── Set BPM (60-180) ──────────────────────────────────────────────────────────
export function setBPM(bpm: number): void {
  state.bpm = Math.max(60, Math.min(180, bpm))
}

// ── Map Candles to Beats ───────────────────────────────────────────────────────
export function mapCandlesToBeats(candles: Candle[]): Beat[] {
  const beats: Beat[] = []
  const beatDuration = 60000 / state.bpm // ms per beat
  
  for (let i = 0; i < candles.length; i++) {
    const c = candles[i]
    const prev = i > 0 ? candles[i - 1] : null
    const next = i < candles.length - 1 ? candles[i + 1] : null
    
    // Determine beat type based on candle characteristics
    let type: Beat['type'] = 'normal'
    let intensity = 0.5
    
    if (prev && next) {
      const range = c.high - c.low
      const prevRange = prev.high - prev.low
      const bodySize = Math.abs(c.close - c.open)
      
      // Volume spike = accent
      if (c.volume > prev.volume * 1.5) {
        type = 'accent'
        intensity = 0.8
      }
      
      // Reversal = break
      const prevTrend = prev.close - prev.open
      const currTrend = c.close - c.open
      if (prevTrend * currTrend < 0 && bodySize > range * 0.5) {
        type = 'break'
        intensity = 0.9
      }
      
      // Breakout = drop
      if (c.high > prev.high && c.low < prev.low && bodySize > range * 0.6) {
        type = 'drop'
        intensity = 1.0
      }
    }
    
    beats.push({
      time: i * beatDuration,
      type,
      intensity,
      candle: c,
      index: i,
    })
  }
  
  state.beats = beats
  return beats
}

// ── Register Beat Listener ───────────────────────────────────────────────────
export function onBeat(callback: (beat: Beat) => void): () => void {
  state.listeners.add(callback)
  return () => state.listeners.delete(callback)
}

// ── Get Accuracy for Hit Timing ───────────────────────────────────────────────
export function getAccuracy(hitTime: number, beatTime: number): Accuracy {
  const diff = Math.abs(hitTime - beatTime)
  
  if (diff <= 50) return 'perfect'   // ±50ms
  if (diff <= 100) return 'good'     // ±100ms
  if (diff <= 200) return 'ok'       // ±200ms
  return 'miss'                        // >200ms
}

// ── Get Accuracy Points ───────────────────────────────────────────────────────
export function getAccuracyPoints(accuracy: Accuracy): number {
  switch (accuracy) {
    case 'perfect': return 100
    case 'good': return 70
    case 'ok': return 40
    case 'miss': return 0
  }
}

// ── Start Engine ──────────────────────────────────────────────────────────────
export function start(): void {
  if (state.isRunning) return
  
  if (state.pausedAt && state.startTime) {
    // Resume: adjust start time to account for pause
    const pausedDuration = Date.now() - state.pausedAt
    state.startTime += pausedDuration
    state.pausedAt = null
  } else {
    state.startTime = Date.now()
  }
  
  state.isRunning = true
  state.rafId = requestAnimationFrame(tick)
}

// ── Stop Engine ───────────────────────────────────────────────────────────────
export function stop(): void {
  state.isRunning = false
  state.startTime = null
  state.pausedAt = null
  if (state.rafId) {
    cancelAnimationFrame(state.rafId)
    state.rafId = null
  }
}

// ── Pause Engine ──────────────────────────────────────────────────────────────
export function pause(): void {
  if (!state.isRunning || !state.startTime) return
  state.isRunning = false
  state.pausedAt = Date.now()
  if (state.rafId) {
    cancelAnimationFrame(state.rafId)
    state.rafId = null
  }
}

// ── Resume Engine ─────────────────────────────────────────────────────────────
export function resume(): void {
  if (state.isRunning || !state.pausedAt) return
  start()
}

// ── Is Running ────────────────────────────────────────────────────────────────
export function isRunning(): boolean {
  return state.isRunning
}

// ── Get Current Time (from start) ───────────────────────────────────────────────
export function getCurrentTime(): number {
  if (!state.startTime) return 0
  if (state.pausedAt) return state.pausedAt - state.startTime
  return Date.now() - state.startTime
}

// ── Get Beats ─────────────────────────────────────────────────────────────────
export function getBeats(): Beat[] {
  return state.beats
}

// ── Animation Frame Tick ───────────────────────────────────────────────────────
function tick(): void {
  if (!state.isRunning || !state.startTime) return
  
  const currentTime = getCurrentTime()
  const beatDuration = 60000 / state.bpm
  const currentBeatIndex = Math.floor(currentTime / beatDuration)
  
  // Check if we hit a new beat
  if (currentBeatIndex >= 0 && currentBeatIndex < state.beats.length) {
    const beat = state.beats[currentBeatIndex]
    const beatStart = beat.time
    const beatEnd = beatStart + beatDuration * 0.5 // Beat window: first half
    
    // Trigger once per beat (when entering the beat window)
    if (currentTime >= beatStart && currentTime < beatStart + 16) {
      // Within first 16ms of beat - trigger
      state.listeners.forEach(cb => {
        try { cb(beat) } catch {}
      })
    }
  }
  
  state.rafId = requestAnimationFrame(tick)
}

// ── Reset Engine ──────────────────────────────────────────────────────────────
export function reset(): void {
  stop()
  state.beats = []
  state.listeners.clear()
}
