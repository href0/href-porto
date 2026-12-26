import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  MapPin,
  RotateCw,
  ScrollText,
} from 'lucide-react'
import { offDutyGames, profile, SEASONS, type SeasonId } from '../content'
import { PixelAvatar } from './PixelSprites'

type CharacterSidebarProps = {
  season: SeasonId
  copyStatus: string
  onCopyEmail: () => void
  onOpenShipping: () => void
  onCardFlip?: () => void
}

function getJakartaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return 'UTC+7'
  }
}

export function CharacterSidebar({
  season,
  copyStatus,
  onCopyEmail,
  onOpenShipping,
  onCardFlip,
}: CharacterSidebarProps) {
  const [flipped, setFlipped] = useState(false)
  const [wibTime, setWibTime] = useState<string>(getJakartaTime)
  const seasonMeta = SEASONS.find((s) => s.id === season) ?? SEASONS[0]

  useEffect(() => {
    const timer = window.setInterval(() => setWibTime(getJakartaTime()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  function handleFlip() {
    setFlipped((prev) => !prev)
    onCardFlip?.()
  }

  return (
    <aside aria-label="Guild member card" className="guild-flip-scene">
      <div className="guild-flip-card" data-flipped={flipped ? 'true' : 'false'}>
        {/* FRONT FACE — Recruiter-first Character Sheet */}
        <div
          aria-hidden={flipped}
          inert={flipped}
          className="guild-flip-face rpg-panel flex flex-col gap-4 p-4 sm:p-5"
        >
          {/* Header Plate: Pixel Portrait + Name & Class */}
          <div className="flex items-start gap-3.5 border-b-2 border-rule pb-4">
            <div className="rpg-slot shrink-0 p-1">
              <PixelAvatar season={season} className="h-16 w-16" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-pixel border border-status/50 bg-status/10 px-1.5 py-0.5 font-pixel text-xs text-status">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status" />
                  ONLINE
                </span>
                <span className="font-mono text-xs text-muted">SINCE 2019</span>
              </div>
              <h1 className="mt-1.5 text-lg font-bold leading-snug text-ink">{profile.name}</h1>
              <p className="font-mono text-xs font-medium text-accent">{profile.rpgClass}</p>
            </div>
          </div>

          {/* Guild & Server Specs */}
          <dl className="space-y-2.5 text-sm">
            <div className="flex items-start justify-between gap-2">
              <dt className="font-mono text-xs uppercase text-muted">Guild</dt>
              <dd className="text-right font-medium text-ink">{profile.guild}</dd>
            </div>
            <div className="flex items-start justify-between gap-2">
              <dt className="font-mono text-xs uppercase text-muted">Server</dt>
              <dd className="inline-flex items-center gap-1 text-right text-secondary">
                <MapPin size={13} aria-hidden="true" className="shrink-0 text-accent" />
                <span>{profile.location}</span>
              </dd>
            </div>
            <div className="flex items-start justify-between gap-2">
              <dt className="font-mono text-xs uppercase text-muted">Local</dt>
              <dd className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-secondary">
                <Clock size={12} aria-hidden="true" className="shrink-0 text-accent2" />
                <span>{wibTime} WIB</span>
              </dd>
            </div>
            <div className="flex items-start justify-between gap-2">
              <dt className="font-mono text-xs uppercase text-muted">Edu</dt>
              <dd className="text-right text-xs text-secondary">B.Sc. Computer Eng.</dd>
            </div>
          </dl>

          {/* Active Season Field Note */}
          <div className="rpg-slot px-3 py-2.5">
            <p className="font-pixel text-xs uppercase text-accent2">{seasonMeta.label} Almanac</p>
            <p className="mt-1 text-xs leading-relaxed text-secondary">{seasonMeta.subtitle}</p>
          </div>

          {/* Core Focus Specialties (Qualitative — no fake skill bars) */}
          <div>
            <p className="font-pixel text-xs uppercase text-muted">Core Specialties</p>
            <ul className="mt-2 space-y-1.5 font-mono text-xs">
              {[
                ['Platform & APIs', 'NestJS · Lnest · OpenAPI'],
                ['Async Exchange', 'RabbitMQ · Outbox · Webhooks'],
                ['Relational Core', 'PostgreSQL · Drizzle · TemBoard'],
              ].map(([label, spec]) => (
                <li
                  key={label}
                  className="flex flex-col gap-0.5 rounded-pixel border border-rule bg-elevated/60 px-2.5 py-1.5"
                >
                  <span className="font-semibold text-ink">{label}</span>
                  <span className="text-muted">{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Equipment Actions */}
          <div className="space-y-2 border-t-2 border-rule pt-4">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="rpg-btn-primary flex min-h-[44px] w-full items-center justify-center gap-2 px-3 text-sm font-semibold"
            >
              <ScrollText size={16} aria-hidden="true" />
              <span>View Résumé Scroll</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onCopyEmail}
                className="rpg-btn inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-surface px-2.5 font-mono text-xs font-semibold text-ink hover:border-accent hover:text-accent"
              >
                {copyStatus === 'Email copied to clipboard.' ? (
                  <Check size={14} aria-hidden="true" className="text-status" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>Copy Email</span>
              </button>

              <button
                type="button"
                onClick={onOpenShipping}
                className="rpg-btn inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-surface px-2.5 font-mono text-xs font-semibold text-ink hover:border-accent hover:text-accent"
              >
                <span>Shipping Bin</span>
              </button>
            </div>

            {copyStatus && (
              <p role="status" aria-live="polite" className="font-mono text-xs text-status">
                {copyStatus}
              </p>
            )}

            <div className="flex items-center justify-between gap-2 pt-1 font-mono text-xs">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-secondary hover:text-accent"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-secondary hover:text-accent"
              >
                <Linkedin size={14} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Flip Trigger (adopted from Guild Save card) */}
          <div className="border-t border-rule pt-3">
            <button
              type="button"
              onClick={handleFlip}
              className="flex min-h-[38px] w-full items-center justify-between rounded-pixel border border-dashed border-rule-strong bg-elevated/60 px-3 font-mono text-xs font-medium text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <span>Turn card over · Off-duty</span>
              <RotateCw size={13} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* BACK FACE — Off-Duty Guild Bio (Stronghold Crusader, Dota 2, RO, Harvest Moon) */}
        <div
          aria-hidden={!flipped}
          inert={!flipped}
          className="guild-flip-face guild-flip-back rpg-panel flex flex-col justify-between gap-4 p-4 sm:p-5"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b-2 border-rule pb-3">
              <div>
                <p className="font-pixel text-xs uppercase text-accent2">GUILD CARD · BACK</p>
                <h2 className="mt-0.5 text-lg font-bold text-ink">Off the guild</h2>
              </div>
              <span className="rounded-pixel border border-rule-strong bg-elevated px-2 py-0.5 font-mono text-xs tabular-nums text-muted">
                {wibTime} WIB
              </span>
            </div>

            <p className="text-xs leading-relaxed text-secondary">
              Outside production backends, four classic strategy &amp; RPG worlds shaped how I
              think about systems, bottlenecks, and steady craft:
            </p>

            <ul className="space-y-2">
              {offDutyGames.map((game) => (
                <li key={game.title} className="rpg-slot px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-ink">{game.title}</span>
                    <span className="font-mono text-[11px] text-accent2">{game.role}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">{game.lesson}</p>
                </li>
              ))}
            </ul>

            <p className="rounded-pixel border border-rule bg-elevated/50 px-3 py-2 font-mono text-xs leading-relaxed text-muted">
              100% original inline pixel SVG &amp; CSS — inspired by the feel of those games, with
              zero borrowed assets and zero heavy canvas loops.
            </p>
          </div>

          <div className="border-t border-rule pt-3">
            <button
              type="button"
              onClick={handleFlip}
              className="rpg-btn flex min-h-[40px] w-full items-center justify-center gap-2 bg-surface px-3 font-mono text-xs font-semibold text-ink hover:border-accent hover:text-accent"
            >
              <RotateCw size={13} aria-hidden="true" className="-scale-x-100" />
              <span>Turn card back</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
