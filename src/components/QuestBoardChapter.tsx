import { useEffect, useState } from 'react'
import {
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

type BlueprintNode = {
  id: string
  tag: string
  title: string
  sub: string
  accent?: 'primary' | 'secondary'
  insight: string
}

const BLUEPRINT_NODES: Record<Project['visual'], { title: string; badge: string; nodes: BlueprintNode[]; footer: string }> = {
  ecosystem: {
    title: 'DECOUPLED NATIONAL BACKBONE',
    badge: 'BEFORE → AFTER',
    nodes: [
      {
        id: 'transport',
        tag: '01 · TRANSPORT',
        title: 'SSm Pengangkut',
        sub: 'API + Read Catalogue',
        accent: 'primary',
        insight:
          'Maritime transport portal & dedicated read-only API Catalogue isolating heavy analytical/reference reads from core submission traffic.',
      },
      {
        id: 'billing',
        tag: '02 · REVENUE',
        title: 'Single Billing',
        sub: 'Outbox + Std Webhooks',
        accent: 'secondary',
        insight:
          'Transactional outbox with lease-based Standard Webhooks (HMAC timestamped signatures + encrypted secrets) decouples MPN billing callbacks.',
      },
      {
        id: 'pab',
        tag: '03 · LOGISTICS',
        title: 'PAB (Inter-Island)',
        sub: 'Vessel · Trade · Port',
        insight:
          'Inter-island cargo exchange coordinated with per-agency RabbitMQ queues, fencing tokens, retry schedulers, and DLQ protection.',
      },
    ],
    footer: 'RabbitMQ Worker → Per-Agency Queues · Fencing · DLQ → PostgreSQL + TemBoard',
  },
  framework: {
    title: 'LNEST PLATFORM ARCHITECTURE',
    badge: 'PNPM MONOREPO',
    nodes: [
      {
        id: 'runtime',
        tag: '01 · RUNTIME',
        title: '@lnest Packages',
        sub: 'core · /db · /partner · /messaging',
        accent: 'primary',
        insight:
          'Subpath-exported NestJS + Drizzle runtime modules allow teams to adopt only what a service needs without copy-pasting boilerplate.',
      },
      {
        id: 'cli',
        tag: '02 · DX & GATES',
        title: '@lnest-cli & Presets',
        sub: 'new · generate · openapi · doctor',
        accent: 'secondary',
        insight:
          'Scaffolds services, checks repo health via doctor, and compresses lint/test/format configs into 3-line versioned presets.',
      },
      {
        id: 'apps',
        tag: '03 · DOMAIN APPS',
        title: 'Thin Domain Services',
        sub: 'Upgrade via npm update',
        insight:
          'Shifts upgrades from manual 40-release template diffs to clean semantic package updates across every backend team.',
      },
    ],
    footer: 'Copy-paste template repos → Modular platform SDK + VitePress docs',
  },
  air: {
    title: 'AIR TRANSPORT REQUEST FLOW',
    badge: 'BUILT ON LNEST',
    nodes: [
      {
        id: 'auth',
        tag: '01 · AUTH GATE',
        title: 'Local JWKS RS256',
        sub: 'Method → action ACL',
        insight:
          'Verifies SSO JWTs locally against cached RS256 JWKS keys with method-to-action access control before reaching domain handlers.',
      },
      {
        id: 'domain',
        tag: '02 · DOMAIN',
        title: 'Arrival / Departure',
        sub: 'Section locks · Cursor',
        accent: 'primary',
        insight:
          'Granular section edit locking prevents concurrent filing clashes while cursor pagination keeps large manifest listings fast.',
      },
      {
        id: 'exchange',
        tag: '03 · EXCHANGE',
        title: '3-Layer Agency Log',
        sub: 'Signed PDF · Idempotent',
        accent: 'secondary',
        insight:
          'Idempotent partner dispatch with 3-layer audit logging and signed clearance PDFs built from design-first ADRs.',
      },
    ],
    footer: 'Local JWKS Gate → Stateless Lnest Domain → Audited Inter-Agency Exchange',
  },
  package: {
    title: 'CLI VALIDATION PIPELINE',
    badge: 'NPM · PUBLIC',
    nodes: [
      {
        id: 'dotenv',
        tag: '01 · INPUT',
        title: '.env & Process Env',
        sub: 'Typed schema load',
        insight:
          'Reads environment variables once at startup instead of letting undefined keys fail mid-request in production.',
      },
      {
        id: 'validate',
        tag: '02 · CHECK',
        title: '@href00/envx',
        sub: 'Fail-fast validation',
        accent: 'primary',
        insight:
          'Validates required variables, types, and formats before the HTTP server binds, producing actionable error reports.',
      },
      {
        id: 'runtime',
        tag: '03 · RUNTIME',
        title: 'Typed App Config',
        sub: 'Zero silent drift',
        accent: 'secondary',
        insight:
          'Published openly on npm as reproducible public TypeScript engineering proof.',
      },
    ],
    footer: '$ npm install @href00/envx · .env → validation → typed runtime',
  },
  starter: {
    title: 'API STACK BLUEPRINT',
    badge: 'TYPESCRIPT · PUBLIC',
    nodes: [
      {
        id: 'bun',
        tag: '01 · RUNTIME',
        title: 'Bun',
        sub: 'Fast TS execution',
        insight:
          'Runs TypeScript natively with fast startup, built-in test runner, and streamlined Docker packaging.',
      },
      {
        id: 'hono',
        tag: '02 · HTTP',
        title: 'Hono + OpenAPI',
        sub: 'Zod · JWT · Swagger',
        accent: 'primary',
        insight:
          'Code-first typed routes automatically emit interactive Swagger/OpenAPI docs alongside JWT auth & smart pagination.',
      },
      {
        id: 'drizzle',
        tag: '03 · DATA',
        title: 'Drizzle ORM',
        sub: 'PostgreSQL · Seeders',
        accent: 'secondary',
        insight:
          'SQL-first TypeScript schema with reproducible migrations and flexible data seeding for local & CI runs.',
      },
    ],
    footer: 'Bun → Hono Typed Routes & OpenAPI → Drizzle ORM + PostgreSQL',
  },
  inventory: {
    title: 'WAREHOUSE & MARKET SYNC',
    badge: 'ERP / POS',
    nodes: [
      {
        id: 'market',
        tag: '01 · CHANNELS',
        title: 'Tokopedia · Shopee',
        sub: 'Marketplace APIs',
        insight:
          'Automates product catalog updates and real-time stock deductions across external marketplace storefronts.',
      },
      {
        id: 'erp',
        tag: '02 · ENGINE',
        title: 'ERP & POS Core',
        sub: 'Transfers · Excel I/O',
        accent: 'primary',
        insight:
          'Coordinates multi-warehouse inventory transfers, retail POS sales, and bulk Excel import/export pipelines.',
      },
      {
        id: 'mysql',
        tag: '03 · LEDGER',
        title: 'MySQL Schema',
        sub: 'Indexed stock truth',
        accent: 'secondary',
        insight:
          'Normalized relational stock ledger preventing overselling across branches and marketplaces.',
      },
    ],
    footer: 'Marketplaces ↔ Stock Sync Engine ↔ Warehouses, POS & MySQL',
  },
  commerce: {
    title: 'COMMERCE API TOPOLOGY',
    badge: 'GCP · NODE.JS',
    nodes: [
      {
        id: 'clients',
        tag: '01 · CLIENTS',
        title: 'Web & Mobile Apps',
        sub: 'Unified REST API',
        insight:
          'Single versioned contract serving both web storefronts and mobile buyers consistently.',
      },
      {
        id: 'api',
        tag: '02 · BACKEND',
        title: 'Express.js Services',
        sub: 'Catalog · Orders · Pay',
        accent: 'primary',
        insight:
          'Handles product browsing, checkout orchestration, payment settlement, and account security.',
      },
      {
        id: 'gcp',
        tag: '03 · INFRA',
        title: 'MySQL on GCP',
        sub: 'Cloud operations',
        accent: 'secondary',
        insight:
          'Managed relational storage and cloud deployment on Google Cloud Platform.',
      },
    ],
    footer: 'GET /products · POST /orders · POST /payments · GET /users → MySQL on GCP',
  },
}

function BlueprintIcon({ visual }: { visual: Project['visual'] }) {
  if (visual === 'ecosystem') return <Network size={14} className="text-accent" aria-hidden="true" />
  if (visual === 'framework') return <Boxes size={14} className="text-accent" aria-hidden="true" />
  if (visual === 'air') return <Plane size={14} className="text-accent" aria-hidden="true" />
  if (visual === 'package') return <Terminal size={14} className="text-accent" aria-hidden="true" />
  if (visual === 'starter') return <Code2 size={14} className="text-accent" aria-hidden="true" />
  if (visual === 'inventory') return <Package size={14} className="text-accent" aria-hidden="true" />
  return <Server size={14} className="text-accent" aria-hidden="true" />
}

function QuestBlueprint({ project }: { project: Project }) {
  const spec = BLUEPRINT_NODES[project.visual]
  const [selectedNodeId, setSelectedNodeId] = useState<string>(spec.nodes[0].id)

  useEffect(() => {
    setSelectedNodeId(BLUEPRINT_NODES[project.visual].nodes[0].id)
  }, [project.id, project.visual])

  const activeNode = spec.nodes.find((n) => n.id === selectedNodeId) ?? spec.nodes[0]

  return (
    <div className="rpg-slot bg-almanac-dots p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-xs text-muted">
        <span className="inline-flex items-center gap-1.5 text-ink">
          <BlueprintIcon visual={project.visual} />
          {spec.title}
        </span>
        <span>{spec.badge} · CLICK NODE</span>
      </div>

      {/* Interactive Supply-Chain Flow Nodes */}
      <div className="mt-3.5 flex flex-col items-stretch gap-2 sm:flex-row sm:items-stretch sm:gap-0">
        {spec.nodes.map((node, idx) => {
          const isSelected = node.id === activeNode.id
          return (
            <div key={node.id} className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-stretch">
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-0.5 sm:w-5 sm:shrink-0 sm:py-0"
                >
                  <svg
                    viewBox="0 0 20 12"
                    className="hidden h-3 w-5 text-accent sm:block"
                    fill="none"
                  >
                    <line
                      x1="0"
                      y1="6"
                      x2="15"
                      y2="6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      className="animate-blueprint-dash"
                    />
                    <polygon points="14,3 19,6 14,9" fill="currentColor" />
                  </svg>
                  <span className="font-mono text-xs text-accent sm:hidden">↓</span>
                </div>
              )}

              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedNodeId(node.id)}
                className={`flex min-w-0 flex-1 flex-col items-center justify-center rounded-pixel border-2 px-2 py-2.5 text-center transition-all duration-150 ${
                  isSelected
                    ? 'border-accent bg-surface shadow-sm ring-2 ring-accent/25'
                    : node.accent === 'secondary'
                      ? 'border-accent2/70 bg-surface/90 hover:border-accent'
                      : 'border-rule-strong bg-surface/90 hover:border-accent'
                }`}
              >
                <span
                  className={`block font-pixel text-[10px] leading-tight ${
                    isSelected
                      ? 'text-accent'
                      : node.accent === 'secondary'
                        ? 'text-accent2'
                        : 'text-muted'
                  }`}
                >
                  {node.tag}
                </span>
                <span className="mt-1 block font-mono text-xs font-bold leading-snug text-ink">
                  {node.title}
                </span>
                <span className="mt-0.5 block font-mono text-[11px] leading-tight text-muted">
                  {node.sub}
                </span>
              </button>
            </div>
          )
        })}
      </div>

      {/* Selected Node Architectural Readout */}
      <div
        key={`${project.id}-${activeNode.id}`}
        className="mt-3 rounded-pixel border border-rule-strong bg-surface px-3 py-2 text-xs leading-relaxed text-secondary"
      >
        <span className="font-pixel text-[11px] uppercase text-accent">
          {activeNode.title}:{' '}
        </span>
        <span>{activeNode.insight}</span>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-muted">
        <Database size={11} aria-hidden="true" className="shrink-0 text-accent" />
        <span>{spec.footer}</span>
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
                  className={`flex min-h-[64px] flex-col items-start rounded-pixel border-2 p-3 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-accent bg-elevated shadow-sm'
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
          <article
            key={activeQuest.id}
            className="flex flex-col gap-4 rounded-pixel border-2 border-rule-strong bg-surface p-4 sm:p-5 lg:col-span-7"
          >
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

            {/* Interactive Visual Conceptual Architecture Blueprint */}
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
