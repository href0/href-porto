export type SfxKind =
  | 'click'
  | 'flip'
  | 'season'
  | 'siege'
  | 'dispatch'
  | 'page'
  | 'levelup'
  | 'blip'
  | 'wave'

// Every sound here is synthesised on the fly from original note choices:
// no samples, no files, nothing borrowed from any game.

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => undefined)
  }
  return audioCtx
}

function tone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
) {
  const now = ctx.currentTime + startOffset
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, now)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.01)
}

let noiseBuffer: AudioBuffer | null = null

/** Short filtered noise burst, like a page being turned. */
function rustle(ctx: AudioContext, duration: number, freq: number, gainPeak: number) {
  if (!noiseBuffer || noiseBuffer.sampleRate !== ctx.sampleRate) {
    const length = Math.floor(ctx.sampleRate * 0.2)
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1
  }
  const now = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(freq, now)
  filter.frequency.exponentialRampToValueAtTime(freq * 2.2, now + duration)
  filter.Q.value = 0.9
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  src.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  src.start(now)
  src.stop(now + duration + 0.02)
}

export function playSfx(kind: SfxKind, enabled: boolean) {
  if (!enabled) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    if (kind === 'click') {
      tone(ctx, 520, 0, 0.045, 'triangle', 0.045)
      return
    }

    if (kind === 'flip') {
      tone(ctx, 360, 0, 0.055, 'triangle', 0.04)
      tone(ctx, 540, 0.04, 0.065, 'triangle', 0.035)
      return
    }

    if (kind === 'season') {
      tone(ctx, 440, 0, 0.07, 'triangle', 0.04)
      tone(ctx, 660, 0.06, 0.1, 'triangle', 0.04)
      return
    }

    if (kind === 'siege') {
      tone(ctx, 196, 0, 0.11, 'sawtooth', 0.035)
      tone(ctx, 294, 0.11, 0.14, 'sawtooth', 0.04)
      return
    }

    if (kind === 'page') {
      rustle(ctx, 0.09, 1400, 0.05)
      return
    }

    if (kind === 'levelup') {
      // Rising major arpeggio: G4, B4, D5, G5
      tone(ctx, 392, 0, 0.07, 'square', 0.025)
      tone(ctx, 493.88, 0.06, 0.07, 'square', 0.025)
      tone(ctx, 587.33, 0.12, 0.07, 'square', 0.025)
      tone(ctx, 783.99, 0.18, 0.16, 'triangle', 0.04)
      return
    }

    if (kind === 'blip') {
      tone(ctx, 880 + Math.random() * 60, 0, 0.03, 'square', 0.018)
      return
    }

    if (kind === 'wave') {
      rustle(ctx, 0.22, 300, 0.06)
      tone(ctx, 146.83, 0, 0.16, 'sawtooth', 0.03)
      return
    }

    if (kind === 'dispatch') {
      tone(ctx, 523.25, 0, 0.07, 'triangle', 0.045)
      tone(ctx, 659.25, 0.065, 0.075, 'triangle', 0.045)
      tone(ctx, 783.99, 0.13, 0.13, 'triangle', 0.05)
    }
  } catch {
    // Ignore audio API errors on restricted browsers
  }
}
