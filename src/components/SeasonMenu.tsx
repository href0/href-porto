import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { calendarSeason, seasonKeys, seasons, type Season, type SeasonChoice } from '../seasonal'

const SWATCHES: Record<Season, { bg: string; fg: string }> = {
  spring: { bg: '#f5dbe2', fg: '#9c3e5a' },
  summer: { bg: '#f6e8be', fg: '#7a5415' },
  autumn: { bg: '#f2d8c5', fg: '#8f4424' },
  winter: { bg: '#d7e6ef', fg: '#2f5870' },
}

type Props = {
  season: Season
  choice: SeasonChoice
  onChange: (next: SeasonChoice) => void
}

export function SeasonMenu({ season, choice, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const currentCalendar = calendarSeason()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const options: { value: SeasonChoice; title: string; subtitle: string; symbol: string; swatch: Season }[] = [
    {
      value: 'auto',
      title: 'Auto',
      subtitle: `Jakarta calendar · ${seasons[currentCalendar].title}`,
      symbol: seasons[currentCalendar].symbol,
      swatch: currentCalendar,
    },
    ...seasonKeys.map((key) => ({
      value: key as SeasonChoice,
      title: seasons[key].title,
      subtitle: seasons[key].motto,
      symbol: seasons[key].symbol,
      swatch: key,
    })),
  ]

  function choose(value: SeasonChoice) {
    onChange(value)
    setOpen(false)
    triggerRef.current?.focus()
  }

  function focusIndex(index: number) {
    const count = options.length
    const next = ((index % count) + count) % count
    itemRefs.current[next]?.focus()
  }

  function onMenuKeyDown(event: React.KeyboardEvent, idx: number) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusIndex(idx + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusIndex(idx - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusIndex(options.length - 1)
    }
  }

  const triggerLabel = choice === 'auto' ? `Auto · ${seasons[season].title}` : seasons[season].title

  return (
    <div ref={rootRef} className="season-menu">
      <button
        ref={triggerRef}
        type="button"
        className="season-trigger"
        aria-label="Portfolio season"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="season-menu-popover"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="header-season-symbol" aria-hidden="true">
          {seasons[season].symbol}
        </span>
        <span className="season-trigger-label">{triggerLabel}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={open ? 'season-chevron open' : 'season-chevron'}
        />
      </button>

      {open && (
        <div
          className="season-popover-wrap"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false)
              triggerRef.current?.focus()
            }
          }}
        >
          <div
            id="season-menu-popover"
            role="menu"
            aria-label="Choose portfolio season"
            className="season-popover detail-enter"
          >
            <div className="season-popover-bar">
              <p className="season-popover-head">Seasonal palette &amp; art</p>
              <button
                type="button"
                className="season-popover-close"
                aria-label="Close season selector"
                onClick={() => {
                  setOpen(false)
                  triggerRef.current?.focus()
                }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            {options.map((opt, idx) => {
              const active = choice === opt.value
              const isCalendarNow = opt.value !== 'auto' && opt.value === currentCalendar
              const swatch = SWATCHES[opt.swatch]
              return (
                <div key={opt.value} className={idx === 1 ? 'season-popover-divider' : undefined}>
                  <button
                    ref={(el) => {
                      itemRefs.current[idx] = el
                    }}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    className={active ? 'season-option active' : 'season-option'}
                    onClick={() => choose(opt.value)}
                    onKeyDown={(e) => onMenuKeyDown(e, idx)}
                  >
                    <span
                      className="season-option-badge"
                      aria-hidden="true"
                      style={{ backgroundColor: swatch.bg, color: swatch.fg }}
                    >
                      {opt.symbol}
                    </span>
                    <span className="season-option-copy">
                      <strong>
                        {opt.title}
                        {isCalendarNow && <span className="season-now-tag">Now</span>}
                      </strong>
                      <small>{opt.subtitle}</small>
                    </span>
                    <span className="season-option-check" aria-hidden="true">
                      {active && <Check size={15} />}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
