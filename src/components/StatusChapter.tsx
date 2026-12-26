import { ArrowRight, Layers3, ShieldAlert, ShieldCheck } from 'lucide-react'
import { passives, profile, undergroundNodes, type UndergroundNode } from '../content'

type StatusChapterProps = {
  selectedNodeId: UndergroundNode['id']
  onSelectNode: (id: UndergroundNode['id']) => void
  siegeMode: boolean
  onToggleSiege: () => void
  onInspectTool: (tool: string) => void
  onOpenQuests: () => void
}

const SIEGE_CHAMBER_NOTES: Record<UndergroundNode['id'], string> = {
  ingress:
    'Siege posture: Tokens are checked and payloads validated at the gatehouse, so a flood of bad requests is turned away before it costs the village anything.',
  domain:
    'Siege posture: Stateless services scale out sideways, and fine-grained edit locks stop two people from overwriting each other during peak filing hours.',
  queue:
    'Siege posture: Queues absorb the surge. A slow partner only slows its own lane, and anything that keeps failing waits safely in a dead-letter queue.',
  cache:
    'Siege posture: The cache takes the repeated reads. If it blinks, requests fall back to the database and slow down a little, instead of falling over together.',
  storage:
    'Siege posture: The granary stays calm. Tuned indexes and the queues upstream keep database connections flat while the walls are busy.',
}

export function StatusChapter({
  selectedNodeId,
  onSelectNode,
  siegeMode,
  onToggleSiege,
  onInspectTool,
  onOpenQuests,
}: StatusChapterProps) {
  const active =
    undergroundNodes.find((node) => node.id === selectedNodeId) ?? undergroundNodes[0]

  return (
    <div className="space-y-6">
      {/* Chapter Intro */}
      <div className="border-b-2 border-rule pb-5">
        <p className="font-pixel text-xs uppercase text-accent">
          CHAPTER I · FARMHOUSE ALMANAC
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          The village runs because someone tends the cellar.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-secondary">
          I&apos;m <strong className="font-semibold text-ink">{profile.name}</strong> (
          <span className="font-mono text-sm text-ink">{profile.brand}</span>), a backend
          engineer in {profile.location}. Most of my work happens below ground: APIs that
          say no politely, queues that carry messages between ministries, and SQL that stays
          fast when traffic doubles. Think of a support player who keeps the map lit, or a
          farmer who waters every morning. Nobody claps for it, and everything above ground
          depends on it.
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenQuests}
            className="rpg-btn-primary inline-flex min-h-[44px] items-center gap-2 px-4 text-sm font-semibold"
          >
            <span>Open Quest Board (7 Systems &amp; OSS)</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-pressed={siegeMode}
            onClick={onToggleSiege}
            className={`rpg-btn inline-flex min-h-[44px] items-center gap-2 px-4 text-sm font-semibold ${
              siegeMode
                ? 'border-accent2 bg-accent2/15 text-accent2'
                : 'bg-elevated text-ink hover:border-accent hover:text-accent'
            }`}
          >
            {siegeMode ? (
              <ShieldAlert size={16} aria-hidden="true" />
            ) : (
              <ShieldCheck size={16} aria-hidden="true" />
            )}
            <span>{siegeMode ? 'End Siege Drill' : 'Simulate Traffic Surge'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Underground Backend Inspector */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers3 size={17} aria-hidden="true" className="text-accent" />
            <h3 className="font-pixel text-xs uppercase text-ink">
              Underground Backend Pipeline
            </h3>
          </div>
          <span className="font-mono text-xs text-muted">
            Synced with diorama chambers above
          </span>
        </div>

        {/* 5 Underground Node Tabs */}
        <div
          role="tablist"
          aria-label="Underground backend layers"
          className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5"
        >
          {undergroundNodes.map((node) => {
            const isSelected = node.id === active.id
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                id={`node-tab-${node.id}`}
                aria-selected={isSelected}
                aria-controls="underground-readout"
                onClick={() => onSelectNode(node.id)}
                className={`flex min-h-[56px] flex-col items-start justify-center rounded-pixel border-2 px-3 py-2 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-accent bg-accent-solid text-accent-ink'
                    : 'border-rule bg-elevated text-ink hover:border-accent'
                }`}
              >
                <span
                  className={`font-pixel text-xs ${
                    isSelected ? 'opacity-85' : 'text-muted'
                  }`}
                >
                  {node.index}
                </span>
                <span className="mt-0.5 text-xs font-semibold leading-tight">
                  {node.short}
                </span>
              </button>
            )
          })}
        </div>

        {/* Chamber Readout Panel */}
        <div
          key={active.id}
          id="underground-readout"
          role="tabpanel"
          aria-labelledby={`node-tab-${active.id}`}
          className="rpg-slot mt-3 min-h-[210px] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-bold text-ink">
              <span className="mr-2 font-pixel text-xs text-accent">
                CHAMBER {active.index}
              </span>
              {active.name}
            </h4>
            <span className="font-mono text-xs text-muted">{active.protocol}</span>
          </div>

          {siegeMode && (
            <div className="mt-3 rounded-pixel border-l-4 border-accent2 bg-accent2/10 px-3 py-2 font-mono text-xs leading-relaxed text-ink">
              {SIEGE_CHAMBER_NOTES[active.id]}
            </div>
          )}

          <p className="mt-2.5 text-sm leading-relaxed text-secondary">{active.summary}</p>

          <ul className="mt-3 space-y-1.5 text-sm text-secondary">
            {active.practices.map((practice) => (
              <li key={practice} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                />
                <span>{practice}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-rule pt-3">
            <span className="font-mono text-xs text-muted">Inspect in Rucksack:</span>
            {active.tools.map((tool) => (
              <button
                key={tool}
                type="button"
                onClick={() => onInspectTool(tool)}
                className="inline-flex min-h-[34px] items-center rounded-pixel border border-rule-strong bg-surface px-2.5 py-1 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {tool}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3 RPG Engineering Passives */}
      <div>
        <h3 className="font-pixel text-xs uppercase text-muted">Engineering Passives</h3>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          {passives.map((item) => (
            <article key={item.tag} className="rpg-slot p-4">
              <p className="font-pixel text-xs text-accent2">{item.tag}</p>
              <h4 className="mt-1.5 text-sm font-bold text-ink">{item.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-secondary">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
