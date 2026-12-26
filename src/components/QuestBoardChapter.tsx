import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Code2,
  Database,
  Lock,
  Network,
  Package,
  Plane,
  Server,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react'
import {
  matchesTech,
  profile,
  projects,
  QUEST_FILTERS,
  type Project,
  type QuestFilter,
} from '../content'

type QuestBoardChapterProps = {
  selectedQuestId: string
  onSelectQuest: (id: string) => void
  categoryFilter: QuestFilter
  onCategoryChange: (filter: QuestFilter) => void
  techFilter: string | null
  onClearTechFilter: () => void
  onInspectTool: (tool: string) => void
}

function QuestBlueprint({ project }: { project: Project }) {
  if (project.visual === 'ecosystem') {
    return (
      <div aria-hidden="true" className="rpg-slot bg-almanac-dots p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Network size={14} className="text-accent" />
            DECOUPLED NATIONAL BACKBONE
          </span>
          <span>BEFORE → AFTER</span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-pixel border-2 border-accent bg-surface p-2.5 text-center">
            <span className="block font-pixel text-xs text-accent">01 · TRANSPORT</span>
            <span className="mt-1 block font-mono text-xs font-bold text-ink">
              SSm Pengangkut
            </span>
            <span className="mt-0.5 block font-mono text-xs text-muted">
              API + Read Catalogue
            </span>
          </div>

          <div className="rounded-pixel border-2 border-accent2 bg-surface p-2.5 text-center">
            <span className="block font-pixel text-xs text-accent2">02 · REVENUE</span>
            <span className="mt-1 block font-mono text-xs font-bold text-ink">
              Single Billing
            </span>
            <span className="mt-0.5 block font-mono text-xs text-muted">
              Outbox + Std Webhooks
            </span>
          </div>

          <div className="rounded-pixel border-2 border-rule-strong bg-surface p-2.5 text-center">
            <span className="block font-pixel text-xs text-muted">03 · LOGISTICS</span>
            <span className="mt-1 block font-mono text-xs font-bold text-ink">
              PAB (Inter-Island)
            </span>
            <span className="mt-0.5 block font-mono text-xs text-muted">
              Vessel · Trade · Port
            </span>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 rounded-pixel border border-rule-strong bg-surface px-3 py-2 font-mono text-xs text-secondary">
          <span className="font-semibold text-accent">RabbitMQ Worker</span>
          <span>→</span>
          <span>Per-Agency Queues · Fencing · DLQ</span>
          <span>→</span>
          <span className="inline-flex items-center gap-1 text-ink">
            <Database size={12} className="text-accent" />
            PostgreSQL + TemBoard
          </span>
        </div>
      </div>
    )
  }

  if (project.visual === 'framework') {
    return (
      <div aria-hidden="true" className="rpg-slot bg-almanac-dots p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Boxes size={14} className="text-accent" />
            LNEST PLATFORM ARCHITECTURE
          </span>
          <span>PNPM MONOREPO</span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-pixel border-2 border-accent bg-surface p-3">
            <span className="font-pixel text-xs text-accent">@lnest (Runtime)</span>
            <div className="mt-2 flex flex-wrap gap-1 font-mono text-xs text-secondary">
              {['core', '/db', '/partner', '/messaging', '/testing'].map((exp) => (
                <span
                  key={exp}
                  className="rounded-pixel border border-rule bg-elevated px-1.5 py-0.5 text-ink"
                >
                  {exp}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-pixel border-2 border-accent2 bg-surface p-3">
            <span className="font-pixel text-xs text-accent2">@lnest-cli (DX &amp; Gates)</span>
            <div className="mt-2 flex flex-wrap gap-1 font-mono text-xs text-secondary">
              {['new', 'generate', 'openapi', 'doctor', '3-line presets'].map((cmd) => (
                <span
                  key={cmd}
                  className="rounded-pixel border border-rule bg-elevated px-1.5 py-0.5 text-ink"
                >
                  {cmd}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-pixel border border-rule-strong bg-surface px-3 py-1.5 font-mono text-xs text-secondary">
          <span>Copy-paste repos</span>
          <ArrowRight size={13} className="text-accent" />
          <span className="font-semibold text-ink">Thin domain apps + npm update</span>
        </div>
      </div>
    )
  }

  if (project.visual === 'air') {
    return (
      <div aria-hidden="true" className="rpg-slot bg-almanac-dots p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Plane size={14} className="text-accent" />
            AIR TRANSPORT REQUEST FLOW
          </span>
          <span>BUILT ON LNEST</span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3 font-mono text-xs">
          <div className="rounded-pixel border border-rule-strong bg-surface p-2.5">
            <span className="block font-pixel text-accent">01 · AUTH GATE</span>
            <span className="mt-1 block font-semibold text-ink">Local JWKS RS256</span>
            <span className="block text-muted">Method → action ACL</span>
          </div>
          <div className="rounded-pixel border-2 border-accent bg-surface p-2.5">
            <span className="block font-pixel text-accent">02 · DOMAIN</span>
            <span className="mt-1 block font-semibold text-ink">Arrival / Departure</span>
            <span className="block text-muted">Section locks · Cursor</span>
          </div>
          <div className="rounded-pixel border border-rule-strong bg-surface p-2.5">
            <span className="block font-pixel text-accent2">03 · EXCHANGE</span>
            <span className="mt-1 block font-semibold text-ink">3-Layer Agency Log</span>
            <span className="block text-muted">Signed PDF · Idempotent</span>
          </div>
        </div>
      </div>
    )
  }

  if (project.visual === 'package') {
    return (
      <div aria-hidden="true" className="rpg-slot bg-almanac-dots p-4">
        <div className="flex items-center justify-between font-pixel text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Terminal size={14} className="text-accent" />
            CLI CRAFTING BENCH
          </span>
          <span>NPM · PUBLIC</span>
        </div>
        <pre className="mt-3 overflow-x-auto rounded-pixel border-2 border-rule-strong bg-surface p-3 font-mono text-xs leading-relaxed text-ink">
          <code>
            <span className="text-muted">$ </span>npm install @href00/envx{'\n'}
            <span className="text-muted"># validated config pipeline</span>
            {'\n'}
            <span className="font-semibold text-accent">.env</span> → validation → runtime
          </code>
        </pre>
      </div>
    )
  }

  if (project.visual === 'starter') {
    return (
      <div aria-hidden="true" className="rpg-slot bg-almanac-dots p-4">
        <div className="flex items-center justify-between font-pixel text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Code2 size={14} className="text-accent" />
            API STACK BLUEPRINT
          </span>
          <span>TYPESCRIPT · PUBLIC</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ['Bun', 'Runtime'],
            ['Hono', 'HTTP'],
            ['Drizzle', 'ORM'],
          ].map(([name, role]) => (
            <div
              key={name}
              className="rounded-pixel border-2 border-rule-strong bg-surface px-2.5 py-2.5 text-center"
            >
              <span className="block font-mono text-sm font-bold text-ink">{name}</span>
              <span className="block font-mono text-xs text-muted">{role}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (project.visual === 'inventory') {
    return (
      <div aria-hidden="true" className="rpg-slot bg-almanac-dots p-4">
        <div className="flex items-center justify-between font-pixel text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Package size={14} className="text-accent" />
            WAREHOUSE &amp; MARKET SYNC
          </span>
          <span>ERP / POS</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs">
          {['Products', 'Warehouses', 'Inter-Transfer', 'POS & Sales'].map((mod) => (
            <div
              key={mod}
              className="rounded-pixel border border-rule-strong bg-surface px-2.5 py-2 font-medium text-ink"
            >
              {mod}
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-pixel border border-rule bg-surface px-3 py-1.5 font-mono text-xs text-secondary">
          <span>MySQL</span>
          <ArrowRight size={13} className="text-accent" />
          <span>Tokopedia · Shopee · Excel</span>
        </div>
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="rpg-slot bg-almanac-dots p-4">
      <div className="flex items-center justify-between font-pixel text-xs text-muted">
        <span className="inline-flex items-center gap-1.5 text-ink">
          <Server size={14} className="text-accent" />
          COMMERCE ROUTES
        </span>
        <span>GCP</span>
      </div>
      <div className="mt-3 divide-y divide-rule rounded-pixel border border-rule-strong bg-surface font-mono text-xs">
        {[
          ['GET', '/products', 'Catalog'],
          ['POST', '/orders', 'Checkout'],
          ['POST', '/payments', 'Settlement'],
          ['GET', '/users', 'Accounts'],
        ].map(([method, path, role]) => (
          <div key={path} className="flex items-center justify-between px-3 py-1.5">
            <span className="flex items-center gap-2">
              <span className="font-bold text-accent">{method}</span>
              <span className="text-ink">{path}</span>
            </span>
            <span className="text-muted">{role}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function QuestBoardChapter({
  selectedQuestId,
  onSelectQuest,
  categoryFilter,
  onCategoryChange,
  techFilter,
  onClearTechFilter,
  onInspectTool,
}: QuestBoardChapterProps) {
  const filtered = projects.filter((project) => {
    const catOk = categoryFilter === 'All' || project.category === categoryFilter
    const techOk = matchesTech(techFilter, project.stack)
    return catOk && techOk
  })

  const activeQuest =
    filtered.find((item) => item.id === selectedQuestId) ?? filtered[0] ?? null

  return (
    <div className="space-y-5">
      {/* Chapter Header + Filters */}
      <div className="flex flex-col justify-between gap-3 border-b-2 border-rule pb-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <p className="font-pixel text-xs uppercase text-accent">
            CHAPTER II · CITADEL QUEST BOARD
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink">
            Architecture case studies &amp; public code.
          </h2>
          <p className="mt-1 max-w-lg text-xs text-secondary">
            Internal government &amp; enterprise work is presented as sanitized architecture
            case studies; open-source repos serve as public code samples.
          </p>
        </div>

        <div
          className="flex shrink-0 flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter quests"
        >
          {QUEST_FILTERS.map((filter) => {
            const active = categoryFilter === filter
            const label =
              filter === 'Internal Architecture'
                ? 'Internal'
                : filter === 'Public Open Source'
                  ? 'Open Source'
                  : 'All'
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(filter)}
                className={`inline-flex min-h-[38px] items-center rounded-pixel border-2 px-3 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'border-accent bg-accent-solid text-accent-ink'
                    : 'border-rule bg-elevated text-secondary hover:border-accent hover:text-ink'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Tech Cross-Filter Pill */}
      {techFilter && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 rounded-pixel border-2 border-accent bg-elevated px-3 py-2 font-mono text-xs"
        >
          <span className="text-ink">
            Filtered by Rucksack item:{' '}
            <strong className="text-accent">{techFilter}</strong> ({filtered.length} matched)
          </span>
          <button
            type="button"
            onClick={onClearTechFilter}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-pixel border border-rule-strong bg-surface px-2.5 text-ink hover:border-accent"
          >
            <X size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      )}

      {/* Master-Detail Quest Board */}
      {filtered.length > 0 && activeQuest ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Posted Quest List */}
          <div
            role="tablist"
            aria-label="Available quests"
            className="flex flex-col gap-2 lg:col-span-5"
          >
            {filtered.map((quest) => {
              const isSelected = quest.id === activeQuest.id
              return (
                <button
                  key={quest.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectQuest(quest.id)}
                  className={`flex min-h-[64px] flex-col items-start rounded-pixel border-2 p-3 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-accent bg-elevated'
                      : 'border-rule bg-surface hover:border-rule-strong'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-pixel text-xs ${
                        quest.questRank === 'MAIN QUEST'
                          ? 'text-accent2'
                          : 'text-accent'
                      }`}
                    >
                      {quest.questRank}
                    </span>
                    <span className="font-mono text-xs text-muted">{quest.code}</span>
                  </div>
                  <span className="mt-1 text-sm font-bold leading-snug text-ink">
                    {quest.name}
                  </span>
                  <span className="mt-0.5 font-mono text-xs text-muted">
                    {quest.stack.slice(0, 3).join(' · ')}
                  </span>
                </button>
              )
            })}

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-pixel border border-dashed border-rule-strong px-3 font-mono text-xs font-medium text-accent hover:border-accent hover:underline"
            >
              <span>More public code on GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Right Detailed Quest Briefing */}
          <article className="flex flex-col gap-4 rounded-pixel border-2 border-rule-strong bg-surface p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-pixel border border-accent bg-elevated px-2 py-0.5 font-pixel text-xs text-accent">
                  {activeQuest.code} · {activeQuest.questRank}
                </span>
                {activeQuest.ndaSafe ? (
                  <span className="inline-flex items-center gap-1 rounded-pixel border border-rule-strong bg-elevated px-2 py-0.5 font-mono text-xs text-secondary">
                    <Lock size={11} aria-hidden="true" />
                    <span>Sanitized · NDA-Safe</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-pixel border border-status/50 bg-status/10 px-2 py-0.5 font-mono text-xs text-status">
                    <ShieldCheck size={12} aria-hidden="true" />
                    <span>Public Code Proof</span>
                  </span>
                )}
              </div>
              <span className="font-mono text-xs text-muted">{activeQuest.scope}</span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-ink">{activeQuest.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {activeQuest.description}
              </p>
            </div>

            {/* Problem Context (Before) */}
            <div className="rounded-pixel border-l-4 border-accent2 bg-elevated/70 px-3.5 py-2.5">
              <p className="font-pixel text-xs uppercase text-accent2">Problem Context (Before)</p>
              <p className="mt-1 text-sm leading-relaxed text-secondary">
                {activeQuest.problemBefore}
              </p>
            </div>

            {/* Visual Conceptual Architecture Blueprint */}
            <QuestBlueprint project={activeQuest} />

            {/* Key Architecture Decisions (Mini-ADRs) */}
            <div>
              <h4 className="font-pixel text-xs uppercase text-muted">
                Key Architecture Decisions (Mini-ADR)
              </h4>
              <div className="mt-2 space-y-2">
                {activeQuest.decisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="rounded-pixel border border-rule bg-elevated/50 px-3 py-2"
                  >
                    <p className="text-xs font-bold text-ink">{decision.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-secondary">
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Contributions */}
            <div>
              <h4 className="font-pixel text-xs uppercase text-muted">
                Owned Engineering Contributions
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-secondary">
                {activeQuest.contributions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack Tags (click to inspect in Rucksack) */}
            <div className="border-t border-rule pt-3">
              <p className="font-mono text-xs text-muted">
                Equipped stack (click to inspect item lore):
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeQuest.stack.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => onInspectTool(tech)}
                    className="inline-flex min-h-[34px] items-center rounded-pixel border border-rule-strong bg-elevated px-2.5 py-1 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>

            {/* Outbound Links or Explicit NDA Boundary Footer */}
            {activeQuest.links && activeQuest.links.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3 border-t border-rule pt-3">
                {activeQuest.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rpg-btn inline-flex min-h-[38px] items-center gap-1.5 bg-elevated px-3 font-mono text-xs font-semibold text-accent hover:border-accent"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="border-t border-rule pt-3 font-mono text-xs text-muted">
                Confidentiality note: Internal system abstracted at architecture level — no
                proprietary source code, internal endpoints, or production data displayed.
              </p>
            )}
          </article>
        </div>
      ) : (
        <div className="rpg-slot p-8 text-center">
          <p className="text-base font-bold text-ink">No quests match this filter.</p>
          <p className="mt-1 text-sm text-secondary">
            Clear the active Rucksack item or category filter to view all {projects.length} quests.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All')
              onClearTechFilter()
            }}
            className="rpg-btn-primary mt-4 inline-flex min-h-[44px] items-center px-4 text-sm font-semibold"
          >
            Reset Quest Board
          </button>
        </div>
      )}
    </div>
  )
}
