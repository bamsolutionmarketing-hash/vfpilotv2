// ── Arcade Feedback System — Flash, Shake, Sound, Particles ──────────────────────

export type FeedbackType = 'perfect' | 'good' | 'ok' | 'miss' | 'combo'

// ── Flash Screen ────────────────────────────────────────────────────────────────
export function flashScreen(color: string, duration: number = 300): void {
  if (typeof window === 'undefined') return
  
  const overlay = document.createElement('div')
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: ${color};
    opacity: 0.3;
    pointer-events: none;
    z-index: 9999;
    transition: opacity ${duration}ms ease-out;
  `
  document.body.appendChild(overlay)
  
  requestAnimationFrame(() => {
    overlay.style.opacity = '0'
    setTimeout(() => overlay.remove(), duration)
  })
}

// ── Shake Screen ───────────────────────────────────────────────────────────────
export function shakeScreen(intensity: number = 10, duration: number = 300): void {
  if (typeof window === 'undefined') return
  
  const start = Date.now()
  const originalTransform = document.body.style.transform
  
  function shake() {
    const elapsed = Date.now() - start
    if (elapsed >= duration) {
      document.body.style.transform = originalTransform
      return
    }
    
    const dx = (Math.random() - 0.5) * intensity
    const dy = (Math.random() - 0.5) * intensity
    document.body.style.transform = `translate(${dx}px, ${dy}px)`
    requestAnimationFrame(shake)
  }
  
  shake()
}

// ── Web Audio Sound ────────────────────────────────────────────────────────────
let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  }
  return audioCtx
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine'): void {
  const ctx = getAudioContext()
  if (!ctx) return
  
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  
  osc.frequency.value = freq
  osc.type = type
  
  gain.gain.setValueAtTime(0.3, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
  
  osc.connect(gain)
  gain.connect(ctx.destination)
  
  osc.start()
  osc.stop(ctx.currentTime + duration)
}

export function playSound(type: 'chime' | 'buzz' | 'swoosh' | 'cash' | 'click'): void {
  switch (type) {
    case 'chime':
      playTone(880, 0.3, 'sine') // A5
      setTimeout(() => playTone(1100, 0.2, 'sine'), 50) // C#6
      break
    case 'buzz':
      playTone(150, 0.4, 'sawtooth')
      break
    case 'swoosh':
      playTone(400, 0.2, 'triangle')
      break
    case 'cash':
      playTone(1200, 0.1, 'sine')
      setTimeout(() => playTone(1500, 0.2, 'sine'), 50)
      break
    case 'click':
      playTone(2000, 0.05, 'square')
      break
  }
}

// ── Spawn Particles ────────────────────────────────────────────────────────────
export function spawnParticles(type: FeedbackType, x: number, y: number): void {
  if (typeof window === 'undefined') return
  
  const colors: Record<FeedbackType, string> = {
    perfect: '#10b981',
    good: '#3b82f6',
    ok: '#6b7280',
    miss: '#ef4444',
    combo: '#f59e0b',
  }
  
  const count = type === 'combo' ? 20 : 8
  const color = colors[type]
  
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div')
    const angle = (Math.PI * 2 * i) / count
    const velocity = 50 + Math.random() * 50
    
    particle.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${type === 'combo' ? 8 : 6}px;
      height: ${type === 'combo' ? 8 : 6}px;
      background: ${color};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
    `
    
    document.body.appendChild(particle)
    
    const destX = x + Math.cos(angle) * velocity
    const destY = y + Math.sin(angle) * velocity
    
    particle.animate([
      { transform: 'translate(0, 0)', opacity: 1 },
      { transform: `translate(${destX - x}px, ${destY - y}px)`, opacity: 0 },
    ], {
      duration: 600,
      easing: 'ease-out',
    }).onfinish = () => particle.remove()
  }
}

// ── Animate Combo ──────────────────────────────────────────────────────────────
export function animateCombo(count: number, x: number, y: number): void {
  if (typeof window === 'undefined') return
  
  // Flash intensity increases with combo
  const intensity = Math.min(count * 2, 20)
  flashScreen('#f59e0b', 200 + count * 50)
  
  // More particles with higher combo
  spawnParticles('combo', x, y)
  
  // Pitch increases with combo
  if (count > 0) {
    const baseFreq = 440
    const freq = baseFreq + count * 50
    playTone(freq, 0.15, 'sine')
    setTimeout(() => playTone(freq + 200, 0.15, 'sine'), 100)
  }
}

// ── Feedback Mapping ───────────────────────────────────────────────────────────
export function triggerFeedback(
  accuracy: 'perfect' | 'good' | 'ok' | 'miss',
  combo: number = 0,
  position?: { x: number; y: number }
): void {
  const centerX = position?.x ?? window.innerWidth / 2
  const centerY = position?.y ?? window.innerHeight / 2
  
  switch (accuracy) {
    case 'perfect':
      flashScreen('#10b981', 200)
      playSound('chime')
      spawnParticles('perfect', centerX, centerY)
      if (combo > 1) animateCombo(combo, centerX, centerY)
      break
    case 'good':
      flashScreen('#3b82f6', 150)
      playSound('swoosh')
      spawnParticles('good', centerX, centerY)
      break
    case 'ok':
      playSound('click')
      break
    case 'miss':
      flashScreen('#ef4444', 300)
      shakeScreen(5, 200)
      playSound('buzz')
      spawnParticles('miss', centerX, centerY)
      break
  }
}
