export type SfxKind = 'click' | 'flip' | 'season' | 'siege' | 'dispatch'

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

    if (kind === 'dispatch') {
      tone(ctx, 523.25, 0, 0.07, 'triangle', 0.045)
      tone(ctx, 659.25, 0.065, 0.075, 'triangle', 0.045)
      tone(ctx, 783.99, 0.13, 0.13, 'triangle', 0.05)
    }
  } catch {
    // Ignore audio API errors on restricted browsers
  }
}
