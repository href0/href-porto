import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Terminal } from 'lucide-react'
import {
  countTechReferences,
  experience,
  matchesTech,
  projects,
  STACK_GROUPS,
  stackItems,
} from '../content'
import { StackPixelSprite } from './PixelSprites'

type RucksackChapterProps = {
  selectedToolName: string
  onSelectTool: (tool: string) => void
  onFilterQuestsByTool: (tool: string) => void
  onJumpToJob: (jobId: string) => void
}

export function RucksackChapter({
  selectedToolName,
  onSelectTool,
  onFilterQuestsByTool,
  onJumpToJob,
}: RucksackChapterProps) {
  const [hoveredToolName, setHoveredToolName] = useState<string | null>(null)

  const activeItem =
    stackItems.find((item) => matchesTech(selectedToolName, [item.name])) ?? stackItems[0]

  const focusItem = hoveredToolName
    ? stackItems.find((item) => item.name === hoveredToolName) ?? activeItem
    : activeItem

  const matchingQuests = projects.filter((p) => matchesTech(activeItem.name, p.stack))
  const matchingRoles = experience.filter((e) => matchesTech(activeItem.name, e.tech))

  return (
    <div className="space-y-5">
      {/* Chapter Header */}
      <div className="flex flex-col justify-between gap-2 border-b-2 border-rule pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-pixel text-xs uppercase text-accent">
            CHAPTER IV · SMITHY &amp; RUCKSACK
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink">
            Backend inventory, field lore &amp; synergies.
          </h2>
          <p className="mt-1.5 text-sm text-secondary">
            Hover or select any tool to illuminate its production synergy pairs across all
            pouches and trace where it shipped.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-pixel bg-accent-solid" />
            Selected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-pixel border-2 border-accent2 bg-accent2/20" />
            Synergy pair
          </span>
        </div>
      </div>

      {/* Split Layout: Left Inventory Pouches + Right Item Inspector */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left 2D Rucksack Inventory Pouches */}
        <div className="space-y-4 lg:col-span-7">
          {STACK_GROUPS.map((group) => {
            const items = stackItems.filter((item) => item.group === group.id)
            return (
              <div key={group.id}>
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <span className="font-pixel text-accent2">{group.code}</span>
                  <h3 className="font-semibold uppercase tracking-wide text-ink">
                    {group.label}
                  </h3>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {items.map((item) => {
                    const isSelected = item.name === activeItem.name
                    const isSynergy =
                      !isSelected &&
                      (focusItem.synergies.includes(item.name) ||
                        item.synergies.includes(focusItem.name))
                    const refs = countTechReferences(item.name)
                    const total = refs.projects + refs.roles
                    return (
                      <button
                        key={item.name}
                        type="button"
                        aria-pressed={isSelected}
                        onMouseEnter={() => setHoveredToolName(item.name)}
                        onMouseLeave={() => setHoveredToolName(null)}
                        onClick={() => onSelectTool(item.name)}
                        className={`relative inline-flex min-h-[38px] items-center gap-2 whitespace-nowrap rounded-pixel border-2 px-3 py-1 font-mono text-xs font-medium transition-colors duration-150 ${
                          isSelected
                            ? 'border-accent bg-accent-solid text-accent-ink'
                            : isSynergy
                              ? 'animate-synergy border-accent2 bg-accent2/10 text-ink'
                              : 'border-rule bg-elevated text-ink hover:border-accent'
                        }`}
                      >
                        {isSynergy && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-accent2"
                          />
                        )}
                        <span>{item.name}</span>
                        {total > 0 && (
                          <span
                            className={`rounded-pixel px-1 py-0.5 text-xs tabular-nums ${
                              isSelected
                                ? 'bg-black/20 text-accent-ink'
                                : isSynergy
                                  ? 'bg-surface text-accent2'
                                  : 'bg-surface text-muted'
                            }`}
                          >
                            ×{total}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Item Inspection Window (RO / Harvest Moon Item Card) */}
        <aside
          key={activeItem.name}
          aria-label="Selected tool inspection"
          className="rpg-slot flex flex-col gap-4 p-4 sm:p-5 lg:col-span-5"
        >
          <div className="flex items-start gap-3 border-b border-rule pb-3.5">
            <div className="rounded-pixel border-2 border-rule-strong bg-surface p-2">
              <StackPixelSprite group={activeItem.group} className="h-9 w-9" />
            </div>
            <div className="min-w-0">
              <p className="font-pixel text-xs uppercase text-accent2">ITEM INSPECTOR</p>
              <h3 className="mt-0.5 text-lg font-bold text-ink">{activeItem.name}</h3>
              <p className="font-mono text-xs text-muted">
                {STACK_GROUPS.find((g) => g.id === activeItem.group)?.label}
              </p>
            </div>
          </div>

          <div>
            <p className="font-pixel text-xs uppercase text-muted">Field Lore</p>
            <p className="mt-1.5 text-sm leading-relaxed text-secondary">{activeItem.lore}</p>
          </div>

          {/* Synergy Combos */}
          <div>
            <p className="font-pixel text-xs uppercase text-muted">Synergy Combos</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {activeItem.synergies.map((partner) => (
                <button
                  key={partner}
                  type="button"
                  onMouseEnter={() => setHoveredToolName(partner)}
                  onMouseLeave={() => setHoveredToolName(null)}
                  onClick={() => onSelectTool(partner)}
                  className="inline-flex min-h-[34px] items-center rounded-pixel border border-accent2/60 bg-surface px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  + {partner}
                </button>
              ))}
            </div>
          </div>

          {/* Proof of Use: Quests & Career Patches */}
          <div className="space-y-3 border-t border-rule pt-3.5">
            <div>
              <p className="font-pixel text-xs uppercase text-muted">
                Shipped In Quests ({matchingQuests.length})
              </p>
              {matchingQuests.length > 0 ? (
                <div className="mt-2 space-y-1.5">
                  {matchingQuests.map((quest) => (
                    <button
                      key={quest.id}
                      type="button"
                      onClick={() => onFilterQuestsByTool(activeItem.name)}
                      className="flex min-h-[38px] w-full items-center justify-between gap-2 rounded-pixel border border-rule-strong bg-surface px-3 py-1.5 text-left font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span className="truncate font-medium">{quest.name}</span>
                      <ArrowRight size={13} aria-hidden="true" className="shrink-0" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-1 font-mono text-xs text-muted">
                  Ready in toolbox — used across supporting backend work.
                </p>
              )}
            </div>

            {matchingRoles.length > 0 && (
              <div>
                <p className="font-pixel text-xs uppercase text-muted">
                  Career Patches ({matchingRoles.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {matchingRoles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => onJumpToJob(role.id)}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-pixel border border-rule-strong bg-surface px-2.5 py-1 font-mono text-xs text-secondary hover:border-accent hover:text-accent"
                    >
                      <span>{role.patch}</span>
                      <span>·</span>
                      <span>{role.shortOrg}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Smithy Forge R&D Callout */}
      <div className="flex flex-col items-start justify-between gap-3 rounded-pixel border-2 border-rule-strong bg-elevated p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-pixel border-2 border-rule-strong bg-surface text-accent"
          >
            <Terminal size={18} />
          </span>
          <div>
            <p className="font-pixel text-xs uppercase text-accent2">SMITHY WORKBENCH</p>
            <p className="mt-0.5 text-sm font-bold text-ink">
              Forging modern TypeScript APIs with Bun, Hono &amp; Drizzle ORM
            </p>
            <p className="text-xs text-secondary">
              Open-source starter with smart pagination, OpenAPI docs, JWT auth, and Docker.
            </p>
          </div>
        </div>
        <a
          href="https://github.com/href0/bun-hono-drizzle-starter"
          target="_blank"
          rel="noreferrer"
          className="rpg-btn inline-flex min-h-[40px] shrink-0 items-center gap-1.5 bg-surface px-3.5 font-mono text-xs font-semibold text-accent hover:border-accent"
        >
          <span>Inspect Starter</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
