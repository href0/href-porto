import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { profile, voiceLines, type ChapterId, type SeasonId } from '../content'
import { PixelAvatar } from './PixelSprites'

type VoiceLineProps = {
  chapter: ChapterId
  season: SeasonId
  /** Optional override line (e.g. siege drill announcement). */
  override?: string | null
  /** Type the line out once (first-visit intro). Turning it off shows the full line. */
  typing?: boolean
  onNext?: () => void
}

const TYPE_TOTAL_MS = 700

/** Reveals text quickly, then stops. Screen readers get the full line at once. */
function TypedText({ text, typing }: { text: string; typing: boolean }) {
  const [shown, setShown] = useState(typing ? 0 : text.length)
  useEffect(() => {
    if (!typing) return
    const step = Math.max(8, Math.floor(TYPE_TOTAL_MS / Math.max(1, text.length)))
    const timer = window.setInterval(() => {
      setShown((n) => {
        if (n >= text.length) {
          window.clearInterval(timer)
          return n
        }
        return n + 1
      })
    }, step)
    return () => window.clearInterval(timer)
  }, [typing, text])
  const visible = typing ? text.slice(0, shown) : text
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {visible}
        {typing && shown < text.length && <span className="intro-caret">▌</span>}
      </span>
    </>
  )
}

/**
 * RPG-style dialogue box that greets each chapter with a short, original
 * "bark". Pure React state, no timers, no typewriter loop, so it stays
 * zero-lag and needs no reduced-motion special case.
 */
export function VoiceLine({ chapter, season, override, typing = false, onNext }: VoiceLineProps) {
  const [index, setIndex] = useState(0)
  const lines = voiceLines[chapter]
  const line = override ?? lines[index % lines.length]

  function handleNext() {
    if (!override) setIndex((prev) => (prev + 1) % lines.length)
    onNext?.()
  }

  return (
    <div className="mb-5 flex items-start gap-3 rounded-pixel border-2 border-rule bg-elevated p-3">
      <PixelAvatar season={season} className="h-10 w-10 border-2 border-rule" />
      <div className="min-w-0 flex-1">
        <p className="font-pixel text-xs uppercase text-accent">
          {profile.brand} <span className="text-muted">· says</span>
        </p>
        <p aria-live="polite" className="mt-1 text-sm leading-relaxed text-ink">
          “<TypedText key={line} text={line} typing={typing} />”
        </p>
      </div>
      {(override || lines.length > 1) && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next line"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-pixel border-2 border-transparent text-secondary hover:border-rule hover:text-ink"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
