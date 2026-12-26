import { useCallback, useEffect, useState } from 'react'
import {
  CHAPTERS,
  experience,
  profile,
  projects,
  SEASONS,
  type ChapterId,
  type QuestFilter,
  type SeasonId,
} from './content'
import { AlmanacHud } from './components/AlmanacHud'
import { SeasonDiorama } from './components/SeasonDiorama'
import { CharacterSidebar } from './components/CharacterSidebar'
import { StatusChapter } from './components/StatusChapter'
import { QuestBoardChapter } from './components/QuestBoardChapter'
import { JobsChapter } from './components/JobsChapter'
import { RucksackChapter } from './components/RucksackChapter'
import { ShippingChapter } from './components/ShippingChapter'
import { KafraWarp } from './components/KafraWarp'
import { ChapterPixelIcon } from './components/PixelSprites'

function getInitialSeason(): SeasonId {
  try {
    const valid: SeasonId[] = ['spring', 'summer', 'autumn', 'winter']
    const param = new URLSearchParams(window.location.search).get('season') as SeasonId | null
    if (param && valid.includes(param)) return param
    const saved = localStorage.getItem('byhref-season') as SeasonId | null
    if (saved && valid.includes(saved)) return saved
  } catch {
    // fallback
  }
  return 'spring'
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

export default function App() {
  const [season, setSeason] = useState<SeasonId>(getInitialSeason)
  const [activeChapter, setActiveChapter] = useState<ChapterId>(getInitialChapter)
  const [selectedQuestId, setSelectedQuestId] = useState<string>(getInitialQuestId)
  const [questFilter, setQuestFilter] = useState<QuestFilter>('All')
  const [questTechFilter, setQuestTechFilter] = useState<string | null>(null)
  const [selectedJobId, setSelectedJobId] = useState<string>(experience[0].id)
  const [selectedToolName, setSelectedToolName] = useState<string>('PostgreSQL')
  const [warpOpen, setWarpOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')

  // Sync season to root data-season & theme-color meta
  useEffect(() => {
    document.documentElement.dataset.season = season
    try {
      localStorage.setItem('byhref-season', season)
    } catch {
      // ignore storage failure
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    const current = SEASONS.find((s) => s.id === season)
    if (meta && current) {
      meta.setAttribute('content', current.themeColor)
    }
  }, [season])

  // Auto-dismiss copy confirmation
  useEffect(() => {
    if (!copyStatus) return
    const timer = window.setTimeout(() => setCopyStatus(''), 3500)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  // Keyboard shortcuts: Cmd/Ctrl+K for Kafra Warp, 1-5 for Compendium chapters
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
        setActiveChapter(match.id)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [warpOpen])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied to clipboard.')
    } catch {
      setCopyStatus('Could not copy automatically. Select the email directly.')
    }
  }, [])

  const handleInspectTool = useCallback((tool: string) => {
    setSelectedToolName(tool)
    setActiveChapter('rucksack')
  }, [])

  const handleFilterQuestsByTool = useCallback((tool: string) => {
    setQuestFilter('All')
    setQuestTechFilter(tool)
    setActiveChapter('quests')
  }, [])

  const handleJumpToQuest = useCallback((questId: string) => {
    setQuestFilter('All')
    setQuestTechFilter(null)
    setSelectedQuestId(questId)
    setActiveChapter('quests')
  }, [])

  const handleJumpToJob = useCallback((jobId: string) => {
    setSelectedJobId(jobId)
    setActiveChapter('jobs')
  }, [])

  return (
    <div id="top" className="min-h-dvh bg-canvas text-ink">
      <a
        href="#compendium-main"
        className="fixed left-4 top-[-100px] z-50 rounded-pixel bg-accent-solid px-4 py-2.5 text-sm font-semibold text-accent-ink focus:top-4"
      >
        Skip to main content
      </a>

      <AlmanacHud
        season={season}
        onChangeSeason={setSeason}
        onOpenWarp={() => setWarpOpen(true)}
      />

      <main
        id="compendium-main"
        className="mx-auto max-w-6xl space-y-5 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pb-12"
      >
        {/* Living 4-Season Pixel Diorama + Underground Backend Cutaway */}
        <SeasonDiorama
          season={season}
          activeChapter={activeChapter}
          onSelectChapter={setActiveChapter}
        />

        {/* Core Compendium Split Workspace (No Endless Landing Page!) */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* Persistent Character Sheet (Below active chapter on mobile, left spine on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3">
            <CharacterSidebar
              season={season}
              copyStatus={copyStatus}
              onCopyEmail={handleCopyEmail}
              onOpenShipping={() => setActiveChapter('shipping')}
            />
          </div>

          {/* 5-Chapter Interactive Almanac Stage (First on mobile, main right pane on desktop) */}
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
                    onClick={() => setActiveChapter(chap.id)}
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

            {/* Active Chapter View */}
            <div className="p-5 sm:p-6">
              {activeChapter === 'status' && (
                <StatusChapter
                  onInspectTool={handleInspectTool}
                  onOpenQuests={() => setActiveChapter('quests')}
                />
              )}

              {activeChapter === 'quests' && (
                <QuestBoardChapter
                  selectedQuestId={selectedQuestId}
                  onSelectQuest={setSelectedQuestId}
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
                  onSelectJob={setSelectedJobId}
                  onInspectTool={handleInspectTool}
                />
              )}

              {activeChapter === 'rucksack' && (
                <RucksackChapter
                  selectedToolName={selectedToolName}
                  onSelectTool={setSelectedToolName}
                  onFilterQuestsByTool={handleFilterQuestsByTool}
                  onJumpToJob={handleJumpToJob}
                />
              )}

              {activeChapter === 'shipping' && (
                <ShippingChapter
                  copyStatus={copyStatus}
                  onCopyEmail={handleCopyEmail}
                />
              )}
            </div>
          </div>
        </div>

        {/* Compact Almanac Footer */}
        <footer className="flex flex-col items-start justify-between gap-2 border-t-2 border-rule pt-4 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <span>
            <strong className="text-ink">{profile.brand}</strong> · © {new Date().getFullYear()}{' '}
            {profile.name} · 4-Season Backend Almanac
          </span>
          <span>Tip: Press 1–5 to switch chapters or ⌘K for Kafra Warp</span>
        </footer>
      </main>

      {/* Mobile Handheld Console Bottom Navigation Dock (< lg) */}
      <nav
        aria-label="Mobile chapter navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-rule-strong bg-surface/95 px-2 py-1.5 backdrop-blur-sm lg:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {CHAPTERS.map((chap) => {
            const active = chap.id === activeChapter
            return (
              <li key={chap.id}>
                <button
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setActiveChapter(chap.id)}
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

      <KafraWarp
        open={warpOpen}
        onClose={() => setWarpOpen(false)}
        onSelectSeason={setSeason}
        onSelectChapter={setActiveChapter}
        onSelectQuest={handleJumpToQuest}
        onSelectJob={handleJumpToJob}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  )
}
