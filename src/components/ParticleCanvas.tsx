import { useEffect, useRef } from 'react'
import { seasons, type Season, type Time, type Weather } from '../seasonal'

type Particle = { x: number; y: number; v: number; s: number; phase: number }
type Props = { season: Season; weather: Weather; time: Exclude<Time, 'local'>; active: boolean }

/** Decorative Canvas 2D only. No simulation or game engine; one animation frame at a time. */
export function ParticleCanvas({ season, weather, time, active }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const kind = weather === 'seasonal' ? season : weather
    let particles: Particle[] = []
    let frame = 0
    let animation = 0
    const resize = () => {
      const box = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(box.width))
      canvas.height = Math.max(1, Math.floor(box.height))
      particles = []
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    function animate() {
      if (!canvas || !ctx) return
      const w = canvas.width, h = canvas.height
      ctx.clearRect(0, 0, w, h)
      const count = kind === 'clear' ? 0 : kind === 'rain' ? 90 : kind === 'winter' || kind === 'snow' ? 60 : kind === 'summer' ? 22 : 35
      while (particles.length < count) particles.push({ x: Math.random() * w, y: Math.random() * h, v: Math.random() + .3, s: 2 + Math.random() * 3, phase: Math.random() * 6.28 })
      frame++
      for (const p of particles) {
        if (kind === 'rain') {
          ctx.fillStyle = '#c5e5ee88'
          ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 13)
          p.y += 5 + p.v * 5; p.x -= 1.5
        } else if (kind === 'summer') {
          ctx.fillStyle = time === 'night' ? '#f8e58f' : '#faf4c3'
          ctx.globalAlpha = .35 + .55 * Math.abs(Math.sin(frame * .025 + p.phase))
          ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 3)
          ctx.globalAlpha = 1
          p.x += .25 + Math.sin(frame * .02 + p.phase) * .3
          p.y += Math.cos(frame * .018 + p.phase) * .3
        } else {
          ctx.fillStyle = kind === 'snow' || kind === 'winter' ? '#f8ffffbb' : seasons[season].particle
          ctx.fillRect(Math.round(p.x), Math.round(p.y), Math.ceil(p.s), Math.ceil(p.s))
          if (kind === 'spring' || kind === 'autumn') ctx.fillRect(Math.round(p.x) + 2, Math.round(p.y) - 2, 2, 2)
          p.y += p.v * .65; p.x += Math.sin(frame * .017 + p.phase) * .7 + .25
        }
        if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w }
        if (p.x > w + 10) p.x = -10
        if (p.x < -10) p.x = w + 10
      }
      animation = requestAnimationFrame(animate)
    }
    const sync = () => {
      cancelAnimationFrame(animation)
      if (active && kind !== 'clear' && !document.hidden) animation = requestAnimationFrame(animate)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(animation); observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [season, weather, time, active])
  return <canvas ref={ref} aria-hidden="true" />
}
