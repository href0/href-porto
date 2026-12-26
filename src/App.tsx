import { useCallback, useEffect, useState } from 'react'
import {
  CHAPTERS,
  experience,
  profile,
  projects,
  SEASONS,
  introLine,
  siegeLines,
  type ChapterId,
  type QuestFilter,
  type SeasonId,
  type UndergroundNode,
} from './content'
import { AlmanacHud } from './components/AlmanacHud'
import { SeasonDiorama } from './components/SeasonDiorama'
import { CharacterSidebar } from './components/CharacterSidebar'
import { StatusChapter } from './components/StatusChapter'
import { QuestBoardChapter } from './components/QuestBoardChapter'
import { JobsChapter } from './components/JobsChapter'
import { RucksackChapter } from './components/RucksackChapter'
import { ShippingChapter } from './components/ShippingChapter'
import { WarpScroll } from './components/WarpScroll'
import { VoiceLine } from './components/VoiceLine'
import { ChapterPixelIcon } from './components/PixelSprites'
import { playSfx, type SfxKind } from './lib/sfx'
import { currentWibSeason } from './lib/clock'

const SEASON_CHOICE_KEY = 'byhref-season-choice'
const INTRO_SEEN_KEY = 'byhref-intro-seen'
const INTRO_MS = 900

/** First visit only, and never when the visitor asked for reduced motion. */
function shouldPlayIntro(): boolean {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if (new URLSearchParams(window.location.search).has('tab')) return false
    return localStorage.getItem(INTRO_SEEN_KEY) !== '1'
  } catch {
    return false
  }
}

function getInitialSeason(): SeasonId {
  try {
    const valid: SeasonId[] = ['spring', 'summer', 'autumn', 'winter']
    const param = new URLSearchParams(window.location.search).get('season') as SeasonId | null
    if (param && valid.includes(param)) return param
    // Only a season the visitor picked by hand is remembered; otherwise follow the calendar.
    const saved = localStorage.getItem(SEASON_CHOICE_KEY) as SeasonId | null
    if (saved && valid.includes(saved)) return saved
  } catch {
    // fallback
  }
  return currentWibSeason()
}

function getInitialChapter(): ChapterId {
  try {
    const valid: ChapterId[] = ['status', 'quests', 'jobs', 'rucksack', 'shipping']
    const param = new URLSearchParams(window.location.search).get('tab') as ChapterId | null
    if (param && valid.includes(param)) return param
  } catch {
    // fallback
  }
  return 'status'
}

function getInitialQuestId(): string {
  try {
    const param = new URLSearchParams(window.location.search).get('quest')
    if (param && projects.some((p) => p.id === param)) return param
  } catch {
    // fallback
  }
  return projects[0].id
}

function getInitialJobId(): string {
  try {
    const param = new URLSearchParams(window.location.search).get('job')
    if (param && experience.some((e) => e.id === param)) return param
  } catch {
    // fallback
  }
  return experience[0].id
}

function getInitialSoundEnabled(): boolean {
  try {
    return localStorage.getItem('byhref-sfx') === 'on'
  } catch {
    return false
  }
}

function getInitialSiegeMode(): boolean {
  try {
    return new URLSearchParams(window.location.search).get('siege') === '1'
  } catch {
    return false
  }
}

export default function App() {
  const [season, setSeason] = useState<SeasonId>(getInitialSeason)
  const [activeChapter, setActiveChapter] = useState<ChapterId>(getInitialChapter)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [selectedUndergroundId, setSelectedUndergroundId] =
    useState<UndergroundNode['id']>('ingress')
  const [siegeMode, setSiegeMode] = useState<boolean>(getInitialSiegeMode)
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundEnabled)
  const [selectedQuestId, setSelectedQuestId] = useState<string>(getInitialQuestId)
  const [questFilter, setQuestFilter] = useState<QuestFilter>('All')
  const [questTechFilter, setQuestTechFilter] = useState<string | null>(null)
  const [selectedJobId, setSelectedJobId] = useState<string>(getInitialJobId)
  const [selectedToolName, setSelectedToolName] = useState<string>('PostgreSQL')
  const [warpOpen, setWarpOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const [intro, setIntro] = useState<boolean>(shouldPlayIntro)
  const [bark, setBark] = useState<string | null>(() => (intro ? introLine : null))

  // Opening flourish: content is already rendered; this only fades the diorama in and
  // types the greeting. Any click or key, or 0.9 s, ends it. Remembered after one play.
  useEffect(() => {
    if (!intro) return
    try {
      localStorage.setItem(INTRO_SEEN_KEY, '1')
    } catch {
      // ignore storage failure
    }
    const end = () => setIntro(false)
    const timer = window.setTimeout(end, INTRO_MS)
    window.addEventListener('pointerdown', end, { once: true })
    window.addEventListener('keydown', end, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pointerdown', end)
      window.removeEventListener('keydown', end)
    }
  }, [intro])

  // Sync season to root data-season & theme-color meta
  useEffect(() => {
    document.documentElement.dataset.season = season
    const meta = document.querySelector('meta[name="theme-color"]')
    const current = SEASONS.find((s) => s.id === season)
    if (meta && current) {
      meta.setAttribute('content', current.themeColor)
    }
  }, [season])

  // Persist optional 8-bit SFX preference (default OFF)
  useEffect(() => {
    try {
      localStorage.setItem('byhref-sfx', soundEnabled ? 'on' : 'off')
    } catch {
      // ignore storage failure
    }
  }, [soundEnabled])

  // Keep shareable URL query params synced with active chapter & deep selection
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      if (activeChapter === 'status') {
        params.delete('tab')
        params.delete('quest')
        params.delete('job')
      } else {
        params.set('tab', activeChapter)
        if (activeChapter === 'quests') {
          params.set('quest', selectedQuestId)
          params.delete('job')
        } else if (activeChapter === 'jobs') {
          params.set('job', selectedJobId)
          params.delete('quest')
        } else {
          params.delete('quest')
          params.delete('job')
        }
      }
      const qs = params.toString()
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`
      window.history.replaceState(null, '', nextUrl)
    } catch {
      // ignore history errors
    }
  }, [activeChapter, selectedQuestId, selectedJobId])

  // Auto-dismiss copy confirmation
  useEffect(() => {
    if (!copyStatus) return
    const timer = window.setTimeout(() => setCopyStatus(''), 3500)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  const handleSelectSeason = useCallback(
    (next: SeasonId) => {
      setSeason(next)
      try {
        // A manual pick is remembered and wins over the calendar season.
        localStorage.setItem(SEASON_CHOICE_KEY, next)
      } catch {
        // ignore storage failure
      }
      playSfx('season', soundEnabled)
    },
    [soundEnabled],
  )

  const handleSelectChapter = useCallback(
    (next: ChapterId) => {
      setHasInteracted(true)
      setActiveChapter(next)
      setBark(null)
      playSfx('page', soundEnabled)
    },
    [soundEnabled],
  )

  const handleSfx = useCallback(
    (kind: SfxKind) => playSfx(kind, soundEnabled),
    [soundEnabled],
  )

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      if (next) playSfx('season', true)
      return next
    })
  }, [])

  const handleToggleSiege = useCallback(() => {
    const next = !siegeMode
    setSiegeMode(next)
    setBark(next ? siegeLines.on : siegeLines.off)
    playSfx(next ? 'siege' : 'click', soundEnabled)
  }, [siegeMode, soundEnabled])

  const handleInspectUnderground = useCallback(
    (nodeId: UndergroundNode['id']) => {
      setHasInteracted(true)
      setSelectedUndergroundId(nodeId)
      setActiveChapter('status')
      playSfx('click', soundEnabled)
    },
    [soundEnabled],
  )

  // Keyboard shortcuts: Cmd/Ctrl+K for Warp Scroll, 1-5 for Compendium chapters
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setWarpOpen((prev) => !prev)
        return
      }
      if (warpOpen || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }
      const match = CHAPTERS.find((c) => c.keyHint === event.key)
      if (match) {
        handleSelectChapter(match.id)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [warpOpen, handleSelectChapter])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied to clipboard.')
      playSfx('dispatch', soundEnabled)
    } catch {
      setCopyStatus('Could not copy automatically. Select the email directly.')
    }
  }, [soundEnabled])

  const handleInspectTool = useCallback(
    (tool: string) => {
      setHasInteracted(true)
      setSelectedToolName(tool)
      setActiveChapter('rucksack')
      playSfx('click', soundEnabled)
    },
    [soundEnabled],
  )

  const handleFilterQuestsByTool = useCallback(
    (tool: string) => {
      setHasInteracted(true)
      setQuestFilter('All')
      setQuestTechFilter(tool)
      setActiveChapter('quests')
      playSfx('click', soundEnabled)
    },
    [soundEnabled],
  )

  const handleJumpToQuest = useCallback(
    (questId: string) => {
      setHasInteracted(true)
      setQuestFilter('All')
      setQuestTechFilter(null)
      setSelectedQuestId(questId)
      setActiveChapter('quests')
      playSfx('click', soundEnabled)
    },
    [soundEnabled],
  )

  const handleJumpToJob = useCallback(
    (jobId: string) => {
      setHasInteracted(true)
      setSelectedJobId(jobId)
      setActiveChapter('jobs')
      playSfx('click', soundEnabled)
    },
    [soundEnabled],
  )

  const handleSelectJob = useCallback(
    (jobId: string) => {
      setSelectedJobId(jobId)
      playSfx('levelup', soundEnabled)
    },
    [soundEnabled],
  )

  const handleSelectQuest = useCallback(
    (questId: string) => {
      setSelectedQuestId(questId)
      playSfx('click', soundEnabled)
    },
    [soundEnabled],
  )

  const handleSelectTool = useCallback(
    (tool: string) => {
      setSelectedToolName(tool)
      playSfx('click', soundEnabled)
    },
    [soundEnabled],
  )

  return (
    <div
      id="top"
      data-warp-open={warpOpen ? 'true' : undefined}
      className="min-h-dvh bg-canvas text-ink"
    >
      <a
        href="#compendium-main"
        className="fixed left-4 top-[-100px] z-50 rounded-pixel bg-accent-solid px-4 py-2.5 text-sm font-semibold text-accent-ink focus:top-4"
      >
        Skip to main content
      </a>

      <AlmanacHud
        season={season}
        soundEnabled={soundEnabled}
        onChangeSeason={handleSelectSeason}
        onToggleSound={handleToggleSound}
        onOpenWarp={() => {
          playSfx('click', soundEnabled)
          setWarpOpen(true)
        }}
      />

      <main
        id="compendium-main"
        className="mx-auto max-w-6xl space-y-5 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pb-12"
      >
        {/* Living 4-Season Pixel Diorama + Underground Backend Cutaway + Stronghold Siege Drill */}
        <div className={intro ? 'intro-fade' : undefined}>
        <SeasonDiorama
          season={season}
          activeChapter={activeChapter}
          selectedUndergroundId={selectedUndergroundId}
          siegeMode={siegeMode}
          onSelectChapter={handleSelectChapter}
          onInspectUnderground={handleInspectUnderground}
          onToggleSiege={handleToggleSiege}
          onSfx={handleSfx}
        />
        </div>

        {/* Core Compendium Split Workspace (No Endless Landing Page!) */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* Persistent Flippable Guild Member Card */}
          <div className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3">
            <CharacterSidebar
              season={season}
              copyStatus={copyStatus}
              onCopyEmail={handleCopyEmail}
              onOpenShipping={() => handleSelectChapter('shipping')}
              onCardFlip={() => playSfx('flip', soundEnabled)}
            />
          </div>

          {/* 5-Chapter Interactive Almanac Stage */}
          <div
            id="compendium-stage"
            className="rpg-panel order-1 overflow-hidden lg:order-2 lg:col-span-8 xl:col-span-9"
          >
            {/* Desktop Chapter Tab Bar */}
            <nav
              aria-label="Almanac chapters"
              className="hidden border-b-2 border-rule bg-elevated px-2 pt-2 lg:flex lg:items-end lg:gap-1"
            >
              {CHAPTERS.map((chap) => {
                const active = chap.id === activeChapter
                return (
                  <button
                    key={chap.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => handleSelectChapter(chap.id)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-t border-x-2 border-t-2 px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? '-mb-[2px] border-rule bg-surface text-ink'
                        : 'border-transparent bg-transparent text-secondary hover:bg-surface/50 hover:text-ink'
                    }`}
                  >
                    <ChapterPixelIcon chapter={chap.id} className="h-4 w-4" />
                    <span className="font-mono">{chap.shortLabel}</span>
                    <span className="font-mono text-xs text-muted">[{chap.keyHint}]</span>
                  </button>
                )
              })}
            </nav>

            {/* Active Chapter View with Crisp Page-Turn Entrance on navigation */}
            <div
              key={activeChapter}
              className={`${hasInteracted ? 'chapter-enter ' : ''}p-5 sm:p-6`}
            >
              <VoiceLine
                chapter={activeChapter}
                season={season}
                override={bark}
                typing={intro && bark === introLine}
                onNext={() => {
                  setBark(null)
                  playSfx('blip', soundEnabled)
                }}
              />
              {activeChapter === 'status' && (
                <StatusChapter
                  selectedNodeId={selectedUndergroundId}
                  onSelectNode={(id) => {
                    setSelectedUndergroundId(id)
                    playSfx('click', soundEnabled)
                  }}
                  siegeMode={siegeMode}
                  onToggleSiege={handleToggleSiege}
                  onInspectTool={handleInspectTool}
                  onOpenQuests={() => handleSelectChapter('quests')}
                />
              )}

              {activeChapter === 'quests' && (
                <QuestBoardChapter
                  selectedQuestId={selectedQuestId}
                  onSelectQuest={handleSelectQuest}
                  categoryFilter={questFilter}
                  onCategoryChange={setQuestFilter}
                  techFilter={questTechFilter}
                  onClearTechFilter={() => setQuestTechFilter(null)}
                  onInspectTool={handleInspectTool}
                />
              )}

              {activeChapter === 'jobs' && (
                <JobsChapter
                  selectedJobId={selectedJobId}
                  onSelectJob={handleSelectJob}
                  onInspectTool={handleInspectTool}
                />
              )}

              {activeChapter === 'rucksack' && (
                <RucksackChapter
                  selectedToolName={selectedToolName}
                  onSelectTool={handleSelectTool}
                  onFilterQuestsByTool={handleFilterQuestsByTool}
                  onJumpToJob={handleJumpToJob}
                />
              )}

              {activeChapter === 'shipping' && (
                <ShippingChapter
                  copyStatus={copyStatus}
                  onCopyEmail={handleCopyEmail}
                  onDispatchSuccess={() => playSfx('dispatch', soundEnabled)}
                />
              )}
            </div>
          </div>
        </div>

        {/* Compact Almanac Footer */}
        <footer className="flex flex-col items-start justify-between gap-2 border-t-2 border-rule pt-4 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <span>
            <strong className="text-ink">{profile.brand}</strong> · © {new Date().getFullYear()}{' '}
            {profile.name} · Built underground, grown in four seasons
          </span>
          <span>Tip: Press 1–5 to switch chapters, click diorama chambers, or ⌘K for Warp</span>
        </footer>
      </main>

      {/* Mobile Handheld Console Bottom Navigation Dock (< lg) */}
      <nav
        aria-label="Mobile chapter navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-rule-strong bg-surface px-2 py-1.5 lg:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {CHAPTERS.map((chap) => {
            const active = chap.id === activeChapter
            return (
              <li key={chap.id}>
                <button
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleSelectChapter(chap.id)}
                  className={`flex min-h-[50px] w-full flex-col items-center justify-center gap-1 rounded-pixel border-2 px-1 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-accent bg-accent-solid text-accent-ink'
                      : 'border-transparent text-secondary hover:bg-elevated hover:text-ink'
                  }`}
                >
                  <ChapterPixelIcon chapter={chap.id} className="h-4 w-4" />
                  <span className="truncate font-mono text-xs leading-none">
                    {chap.shortLabel}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <WarpScroll
        open={warpOpen}
        siegeMode={siegeMode}
        soundEnabled={soundEnabled}
        onClose={() => setWarpOpen(false)}
        onSelectSeason={handleSelectSeason}
        onSelectChapter={handleSelectChapter}
        onSelectQuest={handleJumpToQuest}
        onSelectJob={handleJumpToJob}
        onToggleSiege={handleToggleSiege}
        onToggleSound={handleToggleSound}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  )
}
