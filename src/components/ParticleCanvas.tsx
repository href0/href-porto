import { useEffect, useRef } from 'react'
import { seasons, type Season, type Time, type Weather } from '../seasonal'

type Particle = { x: number; y: number; v: number; s: number; phase: number }
type Props = { season: Season; weather: Weather; time: Exclude<Time, 'local'>; active: boolean }

// Render particles at 1/3 internal pixel scale and 24 FPS to match the pixel-art
// landscape while cutting QHD/4K canvas fill-rate and GPU upload cost by >95%.
const PIXEL_SCALE = 3
const FRAME_INTERVAL_MS = 1000 / 24

/** Decorative Canvas 2D only. No simulation or game engine; throttled & pauses off-screen. */
export function ParticleCanvas({ season, weather, time, active }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !ctx) return
    const kind = weather === 'seasonal' ? season : weather
    let particles: Particle[] = []
    let elapsed = 0
    let lastDraw = 0
    let animation = 0
    let visible = true

    const resize = () => {
      const box = canvas.getBoundingClientRect()
      const nextW = Math.max(1, Math.round(box.width / PIXEL_SCALE))
      const nextH = Math.max(1, Math.round(box.height / PIXEL_SCALE))
      if (canvas.width === nextW && canvas.height === nextH) return
      canvas.width = nextW
      canvas.height = nextH
      particles = []
    }
    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const isIntersecting = entries[0]?.isIntersecting ?? true
              if (visible !== isIntersecting) {
                visible = isIntersecting
                sync()
              }
            },
            { threshold: 0.01 },
          )
        : null
    intersectionObserver?.observe(canvas)

    const baseCount =
      kind === 'clear'
        ? 0
        : kind === 'rain'
          ? 70
          : kind === 'winter' || kind === 'snow'
            ? 48
            : kind === 'summer'
              ? 18
              : 28

    function animate(now: number) {
      if (!canvas || !ctx) return
      if (lastDraw && now - lastDraw < FRAME_INTERVAL_MS) {
        animation = requestAnimationFrame(animate)
        return
      }
      const dt = lastDraw ? Math.min(2.5, (now - lastDraw) / (1000 / 60)) : 1
      lastDraw = now
      elapsed += dt

      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      while (particles.length < baseCount) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          v: Math.random() + 0.3,
          s: 1 + Math.random() * 1.1,
          phase: Math.random() * 6.28,
        })
      }

      if (kind === 'rain') {
        ctx.fillStyle = '#c5e5ee88'
        for (const p of particles) {
          ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 5)
          p.y += (1.7 + p.v * 1.7) * dt
          p.x -= 0.5 * dt
          if (p.y > h + 6) {
            p.y = -6
            p.x = Math.random() * w
          }
          if (p.x < -4) p.x = w + 4
        }
      } else if (kind === 'summer') {
        ctx.fillStyle = time === 'night' ? '#f8e58f' : '#faf4c3'
        for (const p of particles) {
          ctx.globalAlpha = 0.35 + 0.55 * Math.abs(Math.sin(elapsed * 0.025 + p.phase))
          ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1)
          p.x += (0.09 + Math.sin(elapsed * 0.02 + p.phase) * 0.1) * dt
          p.y += Math.cos(elapsed * 0.018 + p.phase) * 0.1 * dt
          if (p.y > h + 5) p.y = -5
          if (p.y < -5) p.y = h + 5
          if (p.x > w + 4) p.x = -4
          if (p.x < -4) p.x = w + 4
        }
        ctx.globalAlpha = 1
      } else {
        ctx.fillStyle = kind === 'snow' || kind === 'winter' ? '#f8ffffbb' : seasons[season].particle
        const dualPetal = kind === 'spring' || kind === 'autumn'
        for (const p of particles) {
          const rx = Math.round(p.x)
          const ry = Math.round(p.y)
          const size = Math.max(1, Math.round(p.s))
          ctx.fillRect(rx, ry, size, size)
          if (dualPetal) ctx.fillRect(rx + 1, ry - 1, 1, 1)
          p.y += p.v * 0.24 * dt
          p.x += (Math.sin(elapsed * 0.017 + p.phase) * 0.24 + 0.09) * dt
          if (p.y > h + 6) {
            p.y = -6
            p.x = Math.random() * w
          }
          if (p.x > w + 4) p.x = -4
          if (p.x < -4) p.x = w + 4
        }
      }

      animation = requestAnimationFrame(animate)
    }

    function sync() {
      cancelAnimationFrame(animation)
      lastDraw = 0
      if (active && kind !== 'clear' && visible && !document.hidden) {
        animation = requestAnimationFrame(animate)
      } else if (!active || kind === 'clear') {
        ctx?.clearRect(0, 0, canvas!.width, canvas!.height)
      }
    }

    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(animation)
      resizeObserver.disconnect()
      intersectionObserver?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [season, weather, time, active])

  return <canvas ref={ref} aria-hidden="true" />
}
