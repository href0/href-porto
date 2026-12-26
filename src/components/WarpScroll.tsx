import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Compass, Copy, Search, X } from 'lucide-react'
import {
  CHAPTERS,
  experience,
  profile,
  projects,
  SEASONS,
  type ChapterId,
  type SeasonId,
} from '../content'

type WarpScrollProps = {
  open: boolean
  siegeMode: boolean
  soundEnabled: boolean
  onClose: () => void
  onSelectSeason: (season: SeasonId) => void
  onSelectChapter: (chapter: ChapterId) => void
  onSelectQuest: (questId: string) => void
  onSelectJob: (jobId: string) => void
  onToggleSiege: () => void
  onToggleSound: () => void
  onCopyEmail: () => void
}

type WarpOption = {
  id: string
  group: string
  label: string
  hint: string
  external?: boolean
  run: () => void
}

export function WarpScroll({
  open,
  siegeMode,
  soundEnabled,
  onClose,
  onSelectSeason,
  onSelectChapter,
  onSelectQuest,
  onSelectJob,
  onToggleSiege,
  onToggleSound,
  onCopyEmail,
}: WarpScrollProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)

  const options = useMemo<WarpOption[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      fn()
      onClose()
    }

    return [
      ...CHAPTERS.map((chap) => ({
        id: `chap-${chap.id}`,
        group: 'Chapters',
        label: `${chap.landmark} — ${chap.label}`,
        hint: `Key ${chap.keyHint}`,
        run: closeAnd(() => onSelectChapter(chap.id)),
      })),
      ...SEASONS.map((s) => ({
        id: `season-${s.id}`,
        group: 'Seasons',
        label: `Switch Season → ${s.label}`,
        hint: s.id === 'winter' ? 'Dark Mode' : 'Light Almanac',
        run: closeAnd(() => onSelectSeason(s.id)),
      })),
      ...projects.map((p) => ({
        id: `quest-${p.id}`,
        group: 'Quests',
        label: p.name,
        hint: `${p.code} · ${p.questRank}`,
        run: closeAnd(() => onSelectQuest(p.id)),
      })),
      ...experience.map((job) => ({
        id: `job-${job.id}`,
        group: 'Job Patches',
        label: `${job.patch} — ${job.shortOrg} (${job.role})`,
        hint: job.period,
        run: closeAnd(() => onSelectJob(job.id)),
      })),
      {
        id: 'act-siege',
        group: 'Actions',
        label: siegeMode ? 'Stand Down Siege Drill' : 'Run Stronghold Siege Traffic Drill',
        hint: 'Interactive',
        run: closeAnd(onToggleSiege),
      },
      {
        id: 'act-sfx',
        group: 'Actions',
        label: soundEnabled ? 'Mute 8-bit UI Sounds' : 'Enable 8-bit UI Sounds',
        hint: soundEnabled ? 'Sound ON' : 'Sound OFF',
        run: closeAnd(onToggleSound),
      },
      {
        id: 'act-copy',
        group: 'Actions',
        label: `Copy public email (${profile.email})`,
        hint: 'Clipboard',
        run: closeAnd(onCopyEmail),
      },
      {
        id: 'act-wa',
        group: 'Actions',
        label: `WhatsApp (${profile.phone})`,
        hint: 'External',
        external: true,
        run: closeAnd(() => window.open(profile.whatsapp, '_blank', 'noopener,noreferrer')),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open CV PDF (byhref.dev)',
        hint: 'PDF',
        external: true,
        run: closeAnd(() => window.open(profile.resume, '_blank', 'noopener,noreferrer')),
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub (@href0)',
        hint: 'External',
        external: true,
        run: closeAnd(() => window.open(profile.github, '_blank', 'noopener,noreferrer')),
      },
    ]
  }, [
    onClose,
    onCopyEmail,
    onSelectChapter,
    onSelectJob,
    onSelectQuest,
    onSelectSeason,
    onToggleSiege,
    onToggleSound,
    siegeMode,
    soundEnabled,
  ])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return options
    return options.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    )
  }, [options, query])

  useEffect(() => {
    if (!open) return
    returnFocusRef.current = document.activeElement as HTMLElement | null
    setQuery('')
    setActiveIndex(0)
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => {
      window.cancelAnimationFrame(frame)
      returnFocusRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const activeIndexRef = useRef(activeIndex)
  const filteredRef = useRef(filtered)
  activeIndexRef.current = activeIndex
  filteredRef.current = filtered

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      const list = filteredRef.current
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((prev) => (list.length > 0 ? (prev + 1) % list.length : 0))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((prev) => (list.length > 0 ? (prev - 1 + list.length) % list.length : 0))
      } else if (event.key === 'Enter') {
        const current = list[activeIndexRef.current]
        if (current) {
          event.preventDefault()
          current.run()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[11vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Warp Scroll quick navigation"
        className="rpg-panel chapter-enter w-full max-w-lg overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-rule bg-elevated px-4 py-2 font-pixel text-xs text-accent">
          <span className="inline-flex items-center gap-1.5">
            <Compass size={14} aria-hidden="true" />
            WARP SCROLL · QUICK TRAVEL
          </span>
          <span className="font-mono text-muted">ESC TO CLOSE</span>
        </div>

        <div className="flex items-center gap-2.5 border-b-2 border-rule px-4 py-1.5">
          <Search size={16} aria-hidden="true" className="shrink-0 text-muted" />
          <label htmlFor="warp-search" className="sr-only">
            Warp to chapter, season, quest, or action
          </label>
          <input
            ref={inputRef}
            id="warp-search"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Warp to season, quest, job patch, or action..."
            className="h-11 w-full bg-transparent text-base text-ink placeholder:text-muted focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Warp Scroll"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-pixel border border-rule-strong bg-elevated text-ink hover:border-accent"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length > 0 ? (
            <ul role="listbox" aria-label="Warp destinations" className="space-y-1">
              {filtered.map((item, idx) => {
                const selected = idx === activeIndex
                return (
                  <li key={item.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-pixel px-3 py-2 text-left text-sm transition-colors ${
                        selected
                          ? 'bg-accent-solid font-semibold text-accent-ink'
                          : 'text-ink hover:bg-elevated'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {item.id === 'act-copy' && <Copy size={14} aria-hidden="true" />}
                        {item.external && <ArrowUpRight size={14} aria-hidden="true" />}
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span
                        className={`shrink-0 font-mono text-xs ${
                          selected ? 'opacity-85' : 'text-muted'
                        }`}
                      >
                        {item.hint}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="px-4 py-8 text-center font-mono text-xs text-muted">
              No matching warp destination.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-rule bg-elevated px-4 py-2 font-mono text-xs text-muted">
          <span>↑↓ Move · Enter Warp</span>
          <span>Keys 1–5 switch chapters</span>
        </div>
      </div>
    </div>
  )
}
