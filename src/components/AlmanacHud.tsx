import { Command, Volume2, VolumeX } from 'lucide-react'
import { profile, SEASONS, type SeasonId } from '../content'
import { SeasonPixelIcon } from './PixelSprites'

type AlmanacHudProps = {
  season: SeasonId
  soundEnabled: boolean
  onChangeSeason: (season: SeasonId) => void
  onToggleSound: () => void
  onOpenWarp: () => void
}

export function AlmanacHud({
  season,
  soundEnabled,
  onChangeSeason,
  onToggleSound,
  onOpenWarp,
}: AlmanacHudProps) {
  const currentSeason = SEASONS.find((s) => s.id === season) ?? SEASONS[0]

  return (
    <header className="sticky top-0 z-40 border-b-2 border-rule-strong bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand & Seasonal Almanac Stamp */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-ink"
            aria-label={`${profile.brand}, Backend Engineer Almanac`}
          >
            <img
              src="/favicon.svg"
              alt=""
              width={32}
              height={32}
              className="pixel-crisp h-8 w-8 rounded-pixel border-2 border-rule-strong"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-pixel text-sm font-bold tracking-tight text-ink">
                {profile.brand}
                <span className="text-accent">.dev</span>
              </span>
              <span className="font-mono text-xs text-muted">{currentSeason.dayTag}</span>
            </span>
          </a>
        </div>

        {/* 4-Season Switcher + Optional 8-bit Audio + Warp Scroll */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Choose visual season"
            className="flex items-center rounded-pixel border-2 border-rule-strong bg-elevated p-0.5"
          >
            {SEASONS.map((item) => {
              const active = item.id === season
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeSeason(item.id)}
                  title={`${item.label}: ${item.subtitle}`}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-pixel px-2.5 py-1 font-pixel text-xs transition-colors duration-150 ${
                    active
                      ? 'bg-accent-solid font-bold text-accent-ink'
                      : 'text-secondary hover:bg-surface hover:text-ink'
                  }`}
                >
                  <SeasonPixelIcon season={item.id} className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sr-only sm:hidden">{item.label}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            aria-pressed={soundEnabled}
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute subtle 8-bit UI sounds' : 'Enable subtle 8-bit UI sounds'}
            aria-label={soundEnabled ? 'Mute 8-bit UI sounds' : 'Enable 8-bit UI sounds'}
            className={`rpg-btn inline-flex h-[42px] w-[42px] items-center justify-center transition-colors ${
              soundEnabled
                ? 'border-accent bg-accent/15 text-accent'
                : 'bg-surface text-muted hover:border-accent hover:text-ink'
            }`}
          >
            {soundEnabled ? (
              <Volume2 size={16} aria-hidden="true" />
            ) : (
              <VolumeX size={16} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenWarp}
            aria-label="Open Warp Scroll quick navigation"
            className="rpg-btn inline-flex h-[42px] items-center gap-2 bg-surface px-3 font-mono text-xs font-semibold text-ink hover:border-accent hover:text-accent"
          >
            <Command size={15} aria-hidden="true" />
            <span className="hidden md:inline">Warp</span>
            <kbd className="hidden rounded border border-rule bg-elevated px-1.5 py-0.5 text-xs text-muted lg:inline">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  )
}
