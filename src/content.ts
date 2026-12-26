export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter'
export type ChapterId = 'status' | 'quests' | 'jobs' | 'rucksack' | 'shipping'

export const SEASONS: {
  id: SeasonId
  label: string
  dayTag: string
  subtitle: string
  themeColor: string
}[] = [
  {
    id: 'spring',
    label: 'Spring',
    dayTag: 'YEAR 7 · SPRING',
    subtitle: 'Blossom meadow — calm craft & steady foundations',
    themeColor: '#F2ECE0',
  },
  {
    id: 'summer',
    label: 'Summer',
    dayTag: 'YEAR 7 · SUMMER',
    subtitle: 'Harbor trade — high-throughput shipping & integrations',
    themeColor: '#EBF2F5',
  },
  {
    id: 'autumn',
    label: 'Autumn',
    dayTag: 'YEAR 7 · AUTUMN',
    subtitle: 'Harvest ledger — pruning slow queries & tuning systems',
    themeColor: '#F1E5D6',
  },
  {
    id: 'winter',
    label: 'Winter',
    dayTag: 'YEAR 7 · WINTER',
    subtitle: 'Night raid (Dark) — keeping production lanterns lit',
    themeColor: '#10141D',
  },
]

export const CHAPTERS: {
  id: ChapterId
  keyHint: string
  label: string
  shortLabel: string
  landmark: string
  subtitle: string
}[] = [
  {
    id: 'status',
    keyHint: '1',
    label: 'Status & Realm',
    shortLabel: 'Status',
    landmark: 'Farmhouse',
    subtitle: 'Character sheet, engineering passives & underground backend pipeline',
  },
  {
    id: 'quests',
    keyHint: '2',
    label: 'Quest Board',
    shortLabel: 'Quests',
    landmark: 'Citadel',
    subtitle: 'Sanitized internal architecture case studies & public open-source code',
  },
  {
    id: 'jobs',
    keyHint: '3',
    label: 'Job Tree & Patches',
    shortLabel: 'Jobs',
    landmark: 'Guild Hall',
    subtitle: 'Career job-change progression written as a release changelog',
  },
  {
    id: 'rucksack',
    keyHint: '4',
    label: 'Rucksack & Synergy',
    shortLabel: 'Bag',
    landmark: 'Smithy',
    subtitle: 'Inspect equipped backend tools, field lore & production pairings',
  },
  {
    id: 'shipping',
    keyHint: '5',
    label: 'Shipping Bin',
    shortLabel: 'Contact',
    landmark: 'Shipping Bin',
    subtitle: 'Send an inquiry, grab the résumé scroll & off-duty notes',
  },
]

export type ContactChannelId = 'hello' | 'business' | 'dev' | 'herman'

export const CONTACT_CHANNELS: {
  id: ContactChannelId
  label: string
  address: string
  purpose: string
}[] = [
  { id: 'hello', label: 'General', address: 'hello@byhref.dev', purpose: 'Public contact & general inquiries' },
  { id: 'business', label: 'Business', address: 'business@byhref.dev', purpose: 'Hiring, consulting & project briefs' },
  { id: 'dev', label: 'Tech / OSS', address: 'dev@byhref.dev', purpose: 'Engineering, architecture & open source' },
  { id: 'herman', label: 'Direct', address: 'herman@byhref.dev', purpose: 'Direct personal correspondence' },
]

export const profile = {
  brand: 'byhref',
  domain: 'byhref.dev',
  name: 'Hermansyah Efendi',
  role: 'Backend Software Engineer',
  rpgClass: 'Pos-5 Support · Backend & Platform',
  guild: 'Ministry of Finance (INSW)',
  location: 'Jakarta, Indonesia',
  timezone: 'WIB · UTC+7',
  email: 'hello@byhref.dev',
  directEmail: 'herman@byhref.dev',
  phone: '+62 852-1949-4301',
  whatsapp: 'https://wa.me/6285219494301',
  education: {
    school: 'STIKOM Dinamika Bangsa Jambi',
    degree: 'B.Sc. in Computer Engineering',
    period: '2015 — 2019',
  },
  github: 'https://github.com/href0',
  linkedin: 'https://www.linkedin.com/in/href0',
  resume: '/cv-hermansyah-efendi.pdf',
} as const

export type UndergroundNode = {
  id: 'ingress' | 'domain' | 'queue' | 'cache' | 'storage'
  index: string
  name: string
  short: string
  protocol: string
  summary: string
  practices: string[]
  tools: string[]
}

export const undergroundNodes: UndergroundNode[] = [
  {
    id: 'ingress',
    index: '01',
    name: 'API Gate, Auth & Contracts',
    short: 'API Gate',
    protocol: 'HTTP · OpenAPI · JWKS',
    summary:
      'Requests entering the village are verified locally via RS256 JWKS, validated strictly against Zod schemas, and documented automatically via OpenAPI/Scalar.',
    practices: [
      'Local JWT signature verification (JWKS) before hitting upstream auth services',
      'Zod request/response contracts, cursor pagination & auto-generated OpenAPI specs',
    ],
    tools: ['NestJS', 'Node.js', 'Zod', 'OpenAPI / Scalar', 'TypeScript'],
  },
  {
    id: 'domain',
    index: '02',
    name: 'Domain, Platform & Integration',
    short: 'Domain Core',
    protocol: 'LNEST · S2S · SYNC',
    summary:
      'Standardizing backend services through a modular internal NestJS framework (Lnest) while orchestrating multi-ministry workflows and marketplace sync cleanly.',
    practices: [
      'Modular subpath-exported framework (Lnest) ending copy-paste backend repos',
      'Clean service boundaries across maritime, air transport, billing, and inter-island cargo',
    ],
    tools: ['NestJS', 'TypeScript', 'Express.js', 'pnpm Monorepo', 'Bun', 'Hono'],
  },
  {
    id: 'queue',
    index: '03',
    name: 'Outbox, Webhooks & RabbitMQ',
    short: 'RabbitMQ',
    protocol: 'OUTBOX · AMQP · DLQ',
    summary:
      'Decoupling payment callbacks and cross-ministry notifications with transactional outbox relays, Standard Webhooks, and dedicated HTTP-less NestJS workers.',
    practices: [
      'Lease-based Standard Webhooks with replay-safe HMAC signatures & encrypted secrets',
      'Per-agency RabbitMQ queues, fencing tokens, retry schedulers, DLQ & graceful drain',
    ],
    tools: ['RabbitMQ', 'Standard Webhooks', 'NestJS', 'Node.js'],
  },
  {
    id: 'cache',
    index: '04',
    name: 'Redis / DragonFly Hot Path',
    short: 'Cache',
    protocol: 'FAIL-OPEN · IN-MEMORY',
    summary:
      'Serving high-frequency lookups from fail-open Redis/DragonFly layers with isolated key prefixes so relational databases stay calm under peak traffic.',
    practices: [
      'Fail-open caching with single-flight protection & service-isolated key prefixes',
      'Protecting primary SQL clusters across national public services & commerce APIs',
    ],
    tools: ['Redis / DragonFly', 'Node.js', 'NestJS'],
  },
  {
    id: 'storage',
    index: '05',
    name: 'PostgreSQL, Drizzle & Tuning',
    short: 'SQL Bedrock',
    protocol: 'SQL · DRIZZLE · TUNING',
    summary:
      'Strict repository boundaries, multi-schema Drizzle models, schema-drift guards, DBA handover scripts, and methodical slow-query decomposition via TemBoard.',
    practices: [
      'Diagnosing top slow queries in TemBoard & decomposing heavy SQL computations',
      'Multi-schema Drizzle ORM, zero-downtime backfill/rollback SQL & schema-drift checks',
    ],
    tools: ['PostgreSQL', 'Drizzle ORM', 'MySQL', 'TemBoard'],
  },
]

export const passives = [
  {
    tag: 'PASSIVE · 01',
    title: 'Pos-5 Support Mentality',
    detail:
      'Like Dota 2 support play: backend & platform engineering rarely grab the spotlight, yet reliable queues, clean contracts, and developer guardrails let every team win.',
  },
  {
    tag: 'PASSIVE · 02',
    title: 'Guardrails Over Copy-Paste',
    detail:
      'Instead of repeating boilerplate across services, encode architecture boundaries, validation, audit trails, and testing directly into reusable platform tooling.',
  },
  {
    tag: 'PASSIVE · 03',
    title: 'Seasonal Craftsmanship',
    detail:
      'Like tending a Harvest Moon farm across seasons: boring, observable, zero-downtime backend systems compound reliably year after year.',
  },
] as const

export const QUEST_FILTERS = ['All', 'Internal Architecture', 'Public Open Source'] as const
export type QuestFilter = (typeof QUEST_FILTERS)[number]

export type Project = {
  id: string
  code: string
  questRank: 'MAIN QUEST' | 'GUILD QUEST' | 'PUBLIC CODE'
  name: string
  category: 'Internal Architecture' | 'Public Open Source'
  ndaSafe: boolean
  scope: string
  description: string
  problemBefore: string
  decisions: { title: string; detail: string }[]
  contributions: string[]
  stack: string[]
  links?: { label: string; url: string }[]
  visual: 'ecosystem' | 'framework' | 'air' | 'inventory' | 'commerce' | 'package' | 'starter'
}

export const projects: Project[] = [
  {
    id: 'insw-ecosystem',
    code: 'Q-01',
    questRank: 'MAIN QUEST',
    name: 'INSW Logistics & Single Billing Ecosystem',
    category: 'Internal Architecture',
    ndaSafe: true,
    scope: 'SSm Pengangkut ↔ Single Billing ↔ PAB · Ministry of Finance',
    description:
      'Interconnected national maritime transport, inter-island goods movement (PAB), and centralized state revenue billing backbone linking multiple ministries, port operators, and payment channels.',
    problemBefore:
      'Legacy billing was tightly coupled to transport services via a shared database, firing downstream ministry notifications synchronously with volatile in-memory retries and race-condition risks across pods.',
    decisions: [
      {
        title: 'Transactional Outbox + Standard Webhooks',
        detail:
          'Decoupled Single Billing from downstream agencies using atomic payment + outbox writes, lease-based webhook delivery, encrypted secrets, and timestamped HMAC signatures.',
      },
      {
        title: 'Dedicated HTTP-less NestJS RabbitMQ Worker',
        detail:
          'Isolated external ministry dispatch into per-agency queues with fencing tokens, 15s retry recovery, DLQ, 10s graceful drain shutdown, and >= 90% test coverage.',
      },
      {
        title: 'Read-Only API Catalogue & Zero-Downtime Cutover',
        detail:
          'Built a minimal-privilege (SELECT-only) NestJS + Drizzle catalogue API over existing tables and authored pre-check, backfill, and rollback DBA runbooks.',
      },
    ],
    contributions: [
      'Architected S2S idempotent billing issuance and event-driven settlement connecting Single Billing to SSm Pengangkut without shared-DB coupling.',
      'Maintained PAB (inter-island goods movement) flows integrating port vessel records, trade reporting, and port operator gatepasses.',
      'Diagnosed and decomposed top slow PostgreSQL queries via TemBoard to improve index usage under high-traffic workloads.',
    ],
    stack: [
      'Node.js',
      'NestJS',
      'Express.js',
      'PostgreSQL',
      'Drizzle ORM',
      'RabbitMQ',
      'Redis / DragonFly',
      'Standard Webhooks',
      'TemBoard',
    ],
    visual: 'ecosystem',
  },
  {
    id: 'lnest',
    code: 'Q-02',
    questRank: 'MAIN QUEST',
    name: 'Lnest — Internal NestJS Backend Framework',
    category: 'Internal Architecture',
    ndaSafe: true,
    scope: 'Self-Initiated Platform Engineering · pnpm Monorepo',
    description:
      'A modular NestJS + Drizzle backend framework and CLI platform self-initiated to replace copy-pasted backend repositories across LNSW — already adopted by next-generation services.',
    problemBefore:
      'New backend services were repeatedly copy-pasted from older repos, inheriting inconsistent error contracts, scattered database queries, auth gaps, and painful 3-way manual upgrades.',
    decisions: [
      {
        title: 'Two-Package Modular Monorepo (Laravel-Inspired DX)',
        detail:
          'Audited coupling across 40+ template releases and extracted core runtime into subpath exports (core, /db, /partner, /messaging, /testing) with DI tokens and Drizzle schema factories.',
      },
      {
        title: 'Machine-Enforced Guardrails & 3-Line Presets',
        detail:
          'Bundled ESLint, dependency-cruiser, schema-drift checks, CLI generators, and OpenAPI updates into a companion CLI package so repos upgrade via npm update.',
      },
      {
        title: 'Guided 4-Track Docs & Closed-Loop Triage',
        detail:
          'Built a VitePress documentation portal (15-min Quickstart, Core Concepts, Cookbook, Troubleshooting) so junior–mid engineers ship compliant services independently.',
      },
    ],
    contributions: [
      'Evolved an internal self-enforcing template through 40+ minor releases into a decoupled pnpm monorepo framework.',
      'Implemented built-in fail-open Redis cache, Cockatiel outbound retry/circuit-breaker, Pino→Loki logging, streaming DTO-validated Excel import, and publish-only RabbitMQ outbox.',
      'Validated end-to-end framework adoption on live next-generation services with automated release verification matrices.',
    ],
    stack: [
      'TypeScript',
      'NestJS',
      'Drizzle ORM',
      'PostgreSQL',
      'Zod',
      'OpenAPI / Scalar',
      'Pino / Grafana Loki',
      'pnpm Monorepo',
      'Vitest / Jest',
    ],
    visual: 'framework',
  },
  {
    id: 'pengangkut-udara',
    code: 'Q-03',
    questRank: 'GUILD QUEST',
    name: 'Next-Gen Air Transport Platform (SSm Udara)',
    category: 'Internal Architecture',
    ndaSafe: true,
    scope: 'Aviation Manifest & Customs Integration · Built on Lnest',
    description:
      'Next-generation air transport arrival, departure, and manifest submission backend — designed from first principles with ADRs and built directly on the Lnest framework.',
    problemBefore:
      'Expanding single-submission transport into aviation required clean domain modeling without maritime legacy coupling, plus resilient authentication that cannot be flooded by invalid tokens.',
    decisions: [
      {
        title: 'Design-First Architecture & Decoupled Status Model',
        detail:
          'Authored domain models, ERD, FE API contracts, and ADRs upfront — decoupling internal service states from external agency codes with multi-document issuance support.',
      },
      {
        title: 'Local RS256 JWKS Token Verification',
        detail:
          'Verified SSO Next Gen JWT signatures locally via JWKS (jose) before calling upstream access-control endpoints, paired with HTTP-method-mapped action permissions.',
      },
      {
        title: 'Cursor Pagination, Granular Locks & Signed Files',
        detail:
          'Implemented section-level edit locking per service, 3-layer idempotent external response persistence, cursor pagination, and signed-URL PDF downloads.',
      },
    ],
    contributions: [
      'Designed and built core aviation reference and multi-step submission modules with full unit, e2e, and integration test coverage.',
      'Served as the live pilot consumer driving framework improvements back into Lnest via structured upstream triage.',
      'Established OpenAPI/Scalar API contracts and step-by-step frontend integration guides.',
    ],
    stack: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Drizzle ORM',
      'Redis / DragonFly',
      'Zod',
      'OpenAPI / Scalar',
      'GitLab CI',
    ],
    visual: 'air',
  },
  {
    id: 'erp',
    code: 'Q-04',
    questRank: 'GUILD QUEST',
    name: 'ERP & Point of Sale',
    category: 'Internal Architecture',
    ndaSafe: true,
    scope: 'Multi-Warehouse Operations & Marketplace Sync',
    description:
      'Full-stack ERP and POS application spanning product catalogs, multi-warehouse inventory, inter-warehouse transfers, sales transactions, Excel pipelines, and marketplace synchronization.',
    problemBefore:
      'Retail and warehouse teams struggled with stock drift across physical POS counters, bulk Excel sheets, and multiple online marketplace storefronts.',
    decisions: [
      {
        title: 'Normalized Relational Inventory Ledger',
        detail:
          'Modeled MySQL schemas around explicit warehouse stock movements and inter-warehouse transfers to protect inventory accuracy.',
      },
      {
        title: 'Automated Marketplace & Excel Pipelines',
        detail:
          'Unified Tokopedia and Shopee product/stock synchronization alongside Excel import/export workflows inside one Node.js backend.',
      },
    ],
    contributions: [
      'Built product, warehouse, inter-warehouse transfer, stock control, and POS sales modules (Node.js + Angular).',
      'Integrated Tokopedia and Shopee APIs for automated catalog and inventory sync.',
      'Optimized MySQL schema design and operational query performance.',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'Git'],
    visual: 'inventory',
  },
  {
    id: 'commerce',
    code: 'Q-05',
    questRank: 'GUILD QUEST',
    name: 'E-Commerce Backend (GCP)',
    category: 'Internal Architecture',
    ndaSafe: true,
    scope: 'Multi-Client Commerce APIs · Google Cloud Platform',
    description:
      'Backend services powering product catalogs, order lifecycles, payment flows, and user accounts across web and mobile clients on Google Cloud Platform.',
    problemBefore:
      'Web and mobile applications needed a consistent, reliable backend contract and managed relational data layer capable of handling concurrent order workflows.',
    decisions: [
      {
        title: 'Unified Multi-Client REST Surface',
        detail:
          'Designed consistent API contracts serving web frontend, mobile apps, and internal commerce operations without duplicating business logic.',
      },
      {
        title: 'Cloud-Operated MySQL + Redis Layer',
        detail:
          'Paired relational MySQL storage with Redis caching and managed cloud deployment on GCP.',
      },
    ],
    contributions: [
      'Led development of core product, order, payment, and user backend services.',
      'Managed MySQL databases, API optimization, and cloud deployments on GCP.',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'Redis / DragonFly', 'GCP'],
    visual: 'commerce',
  },
  {
    id: 'envx',
    code: 'C-01',
    questRank: 'PUBLIC CODE',
    name: '@href00/envx',
    category: 'Public Open Source',
    ndaSafe: false,
    scope: 'Public Code Proof · npm Package & CLI',
    description:
      'A lightweight, type-safe environment variable manager and CLI tool for Node.js applications — published publicly on npm as open-source proof of tooling craft.',
    problemBefore:
      'Managing environment configuration cleanly across local, staging, and production runs often introduces subtle runtime drift and boilerplate setup.',
    decisions: [
      {
        title: 'Developer-First CLI Ergonomics',
        detail:
          'Packaged environment configuration and validation into a lightweight npm CLI that integrates cleanly into existing Node.js workflows.',
      },
    ],
    contributions: [
      'Built TypeScript-friendly environment configuration and validation tooling for Node.js.',
      'Published and maintained publicly on npm and GitHub.',
    ],
    stack: ['TypeScript', 'Node.js', 'Git'],
    links: [
      { label: 'GitHub', url: 'https://github.com/href0/envx' },
      { label: 'npm', url: 'https://www.npmjs.com/package/@href00/envx' },
    ],
    visual: 'package',
  },
  {
    id: 'starter',
    code: 'C-02',
    questRank: 'PUBLIC CODE',
    name: 'Bun Hono Drizzle Starter',
    category: 'Public Open Source',
    ndaSafe: false,
    scope: 'Public Code Proof · Modern TypeScript API Template',
    description:
      'Open-source starter template showcasing modern TypeScript backend engineering with Bun, Hono, Drizzle ORM, automatic OpenAPI docs, JWT auth, Docker, and flexible seeding.',
    problemBefore:
      'Spinning up a clean, production-minded TypeScript API on modern runtimes (Bun + Hono) still requires assembling auth, pagination, OpenAPI, validation, and seeding consistently.',
    decisions: [
      {
        title: 'Contract-First OpenAPI & Type-Safe SQL',
        detail:
          'Combined Hono with automatic OpenAPI generation, Zod validation, and Drizzle ORM on PostgreSQL for end-to-end type safety.',
      },
    ],
    contributions: [
      'Implemented smart pagination, automated Swagger/OpenAPI docs, JWT auth, Docker support, and flexible data seeding.',
      'Published openly on GitHub with live interactive Swagger documentation as public code proof.',
    ],
    stack: ['Bun', 'Hono', 'Drizzle ORM', 'TypeScript', 'PostgreSQL', 'OpenAPI / Scalar', 'Docker'],
    links: [
      { label: 'GitHub', url: 'https://github.com/href0/bun-hono-drizzle-starter' },
    ],
    visual: 'starter',
  },
]

export type FlowColumn = {
  key?: boolean
  nodes: string[]
}

export type ExperienceItem = {
  id: string
  slotNumber: number
  patch: string
  jobTier: string
  shortOrg: string
  company: string
  role: string
  period: string
  project: string
  flowTitle: string
  flow: FlowColumn[]
  highlights: { tag: 'NEW' | 'OPT' | 'INT' | 'OPS'; text: string }[]
  tech: string[]
  current: boolean
}

export const experience: ExperienceItem[] = [
  {
    id: 'mof',
    slotNumber: 1,
    patch: 'v2026.03',
    jobTier: 'Tier V · Lead Backend & Platform',
    shortOrg: 'Min. of Finance',
    company: 'Ministry of Finance, Republic of Indonesia',
    role: 'Backend Developer',
    period: 'Mar 2026 — Present',
    project: 'Indonesia National Single Window (INSW · Pengangkut, Billing, PAB & Lnest)',
    flowTitle: 'Decoupled Billing, Outbox & Multi-Agency Relay',
    flow: [
      { nodes: ['Maritime · Air', 'Billing · PAB'] },
      { key: true, nodes: ['Outbox + RabbitMQ'] },
      { nodes: ['Lnest Services', 'Standard Webhooks'] },
      { nodes: ['PostgreSQL', 'Redis'] },
    ],
    highlights: [
      { tag: 'INT', text: 'Decoupled Single Billing from SSm Pengangkut via transactional outbox, lease-based Standard Webhooks, and a dedicated HTTP-less NestJS RabbitMQ worker.' },
      { tag: 'NEW', text: 'Self-initiated Lnest — evolving a 40+ release backend template into a modular 2-package NestJS + Drizzle framework (CLI, quality presets, VitePress docs) eliminating copy-paste repos.' },
      { tag: 'NEW', text: 'Designed and built Next-Gen Air Transport (SSm Pengangkut Udara) on Lnest with design-first ADRs, local RS256 JWKS SSO verification, cursor pagination, and granular edit locking.' },
      { tag: 'INT', text: 'Built and maintained Inter-Island Goods Movement (PAB) and centralized state revenue payment (MPN) workflows spanning multiple ministries and port operators.' },
      { tag: 'OPT', text: 'Delivered read-only API Catalogue services, zero-downtime DBA backfill/cutover runbooks, and PostgreSQL/Redis performance tuning under high-traffic workloads.' },
    ],
    tech: [
      'Node.js',
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Drizzle ORM',
      'RabbitMQ',
      'Redis / DragonFly',
      'Standard Webhooks',
      'Zod',
      'OpenAPI / Scalar',
    ],
    current: true,
  },
  {
    id: 'nashta',
    slotNumber: 2,
    patch: 'v2024.02',
    jobTier: 'Tier IV · Integration Dev',
    shortOrg: 'Nashta Global',
    company: 'PT. Nashta Global Utama',
    role: 'Backend Developer',
    period: 'Feb 2024 — Feb 2026',
    project: 'Ministry of Finance — Indonesia National Single Window (INSW)',
    flowTitle: 'Ministries Exchanging Data Through Queues',
    flow: [
      { nodes: ['Inaport', 'Trade · Health', 'Tax & Customs'] },
      { key: true, nodes: ['RabbitMQ'] },
      { nodes: ['INSW APIs', 'Redis Cache'] },
      { nodes: ['PostgreSQL', 'TemBoard'] },
    ],
    highlights: [
      { tag: 'INT', text: 'Developed and maintained INSW services integrating Ministry of Transportation (Inaport), Ministry of Trade, Ministry of Health, and Ministry of Finance (Tax & Customs).' },
      { tag: 'NEW', text: 'Designed and scaled microservices backend APIs using Node.js, Express, and PostgreSQL.' },
      { tag: 'INT', text: 'Implemented RabbitMQ message queues for asynchronous inter-ministry exchange and Redis as caching layer.' },
      { tag: 'OPT', text: 'Identified and optimized top slow queries in TemBoard, significantly improving database efficiency.' },
      { tag: 'OPT', text: 'Applied query decomposition strategies to improve index utilization and cut unnecessary computation.' },
    ],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'RabbitMQ', 'Redis / DragonFly', 'TemBoard'],
    current: false,
  },
  {
    id: 'uruz',
    slotNumber: 3,
    patch: 'v2022.11',
    jobTier: 'Tier III · Fullstack Dev',
    shortOrg: 'Uruz Solusi',
    company: 'PT. Uruz Solusi Teknologi',
    role: 'Fullstack Developer',
    period: 'Nov 2022 — Feb 2024',
    project: 'Enterprise Resource Planning (ERP) & Point of Sale (POS) System',
    flowTitle: 'One Stock Ledger Across Marketplaces & Warehouses',
    flow: [
      { nodes: ['Tokopedia', 'Shopee'] },
      { key: true, nodes: ['Stock Sync Engine'] },
      { nodes: ['Warehouses', 'POS & Excel'] },
      { nodes: ['MySQL'] },
    ],
    highlights: [
      { tag: 'NEW', text: 'Developed full-stack ERP & POS application with Angular frontend and Node.js backend.' },
      { tag: 'NEW', text: 'Built product, warehouse, inter-warehouse transfer, and stock control modules.' },
      { tag: 'NEW', text: 'Implemented sales transaction workflows with Excel import/export pipelines.' },
      { tag: 'INT', text: 'Integrated Tokopedia and Shopee APIs for automated product management and stock synchronization.' },
      { tag: 'OPT', text: 'Designed and optimized MySQL database schemas for data integrity and query speed.' },
    ],
    tech: ['Node.js', 'Express.js', 'MySQL', 'Git'],
    current: false,
  },
  {
    id: 'karkoon',
    slotNumber: 4,
    patch: 'v2020.12',
    jobTier: 'Tier II · Backend Dev',
    shortOrg: 'Karkoon Mandiri',
    company: 'PT. Karkoon Mandiri Sentosa',
    role: 'Backend Developer',
    period: 'Dec 2020 — Sep 2022',
    project: 'E-Commerce Platform',
    flowTitle: 'Unified Commerce API for Web & Mobile',
    flow: [
      { nodes: ['Web Client', 'Mobile App'] },
      { key: true, nodes: ['Express API'] },
      { nodes: ['Catalog · Orders', 'Payments · Auth'] },
      { nodes: ['MySQL on GCP'] },
    ],
    highlights: [
      { tag: 'NEW', text: 'Led development of scalable backend components for an e-commerce platform.' },
      { tag: 'INT', text: 'Designed and optimized APIs connecting web frontend, mobile apps, and backend services.' },
      { tag: 'OPS', text: 'Managed MySQL databases and cloud deployments on Google Cloud Platform (GCP).' },
    ],
    tech: ['Node.js', 'Express.js', 'MySQL', 'GCP'],
    current: false,
  },
  {
    id: 'rsud',
    slotNumber: 5,
    patch: 'v2019.11',
    jobTier: 'Tier I · Novice IT',
    shortOrg: 'RSUD Sayoeti',
    company: 'RSUD H. Abdurrahman Sayoeti',
    role: 'IT Support',
    period: 'Nov 2019 — Dec 2020',
    project: 'Healthcare Software Management',
    flowTitle: 'Frontline Systems Reliability & Diagnostics',
    flow: [
      { nodes: ['Hospital Staff'] },
      { key: true, nodes: ['IT Operations'] },
      { nodes: ['Healthcare Apps', 'Software Vendors'] },
    ],
    highlights: [
      { tag: 'OPS', text: 'Conducted regular maintenance, updates, and configuration of hospital healthcare software.' },
      { tag: 'INT', text: 'Collaborated with internal teams and vendors to diagnose issues and optimize system performance.' },
      { tag: 'OPS', text: 'Supported hospital users with timely software diagnostics and resolutions.' },
    ],
    tech: ['Healthcare Software', 'System Maintenance'],
    current: false,
  },
]

export type StackGroupId = 'languages' | 'runtimes' | 'data' | 'orm' | 'infra'

export type StackItem = {
  name: string
  group: StackGroupId
  lore: string
  synergies: string[]
}

export const STACK_GROUPS: { id: StackGroupId; code: string; label: string }[] = [
  { id: 'languages', code: 'P-01', label: 'Languages' },
  { id: 'runtimes', code: 'P-02', label: 'Runtimes & Frameworks' },
  { id: 'data', code: 'P-03', label: 'Data & Messaging' },
  { id: 'orm', code: 'P-04', label: 'ORM, Validation & Contracts' },
  { id: 'infra', code: 'P-05', label: 'Infra, Testing & DX' },
]

export const stackItems: StackItem[] = [
  { name: 'TypeScript', group: 'languages', lore: 'Primary strict-mode language powering Lnest, next-gen aviation services, modern API starters, and npm CLI tools.', synergies: ['NestJS', 'Drizzle ORM', 'Zod', 'Bun'] },
  { name: 'JavaScript', group: 'languages', lore: 'Battle-tested foundation behind long-running production Node.js integration and billing services.', synergies: ['Node.js', 'Express.js'] },
  { name: 'PHP', group: 'languages', lore: 'Pragmatic backend language used across earlier web and enterprise applications.', synergies: ['Laravel', 'CodeIgniter', 'MySQL'] },

  { name: 'Node.js', group: 'runtimes', lore: 'Core production runtime (up to Node 26) running INSW services, workers, billing, ERP/POS, and commerce APIs.', synergies: ['NestJS', 'Express.js', 'PostgreSQL', 'RabbitMQ'] },
  { name: 'NestJS', group: 'runtimes', lore: 'Foundation of Lnest framework, dedicated RabbitMQ workers, read-only API Catalogue, and Next-Gen Air Transport.', synergies: ['TypeScript', 'Drizzle ORM', 'Zod', 'OpenAPI / Scalar'] },
  { name: 'Express.js', group: 'runtimes', lore: 'Proven HTTP workhorse powering maritime SSm Pengangkut, Single Billing, PAB, ERP, and e-commerce backends.', synergies: ['Node.js', 'PostgreSQL', 'MySQL', 'Redis / DragonFly'] },
  { name: 'Bun', group: 'runtimes', lore: 'High-speed modern TypeScript runtime showcased in the open-source Bun Hono Drizzle Starter.', synergies: ['Hono', 'Drizzle ORM', 'TypeScript'] },
  { name: 'Hono', group: 'runtimes', lore: 'Lightweight typed HTTP framework with clean OpenAPI generation in modern TS API stacks.', synergies: ['Bun', 'Drizzle ORM', 'TypeScript'] },
  { name: 'Laravel', group: 'runtimes', lore: 'Expressive PHP framework whose developer-experience ergonomics also inspired Lnest’s CLI and documentation design.', synergies: ['PHP', 'MySQL'] },
  { name: 'CodeIgniter', group: 'runtimes', lore: 'Lightweight PHP framework for lean server-rendered and API services.', synergies: ['PHP', 'MySQL'] },

  { name: 'PostgreSQL', group: 'data', lore: 'Primary relational bedrock for INSW national systems and next-gen platforms — tuned down to query plans and index predicates.', synergies: ['Drizzle ORM', 'TemBoard', 'RabbitMQ', 'Redis / DragonFly'] },
  { name: 'MySQL', group: 'data', lore: 'Relational core behind multi-warehouse ERP/POS systems and GCP e-commerce platforms.', synergies: ['Node.js', 'Express.js', 'Redis / DragonFly'] },
  { name: 'RabbitMQ', group: 'data', lore: 'Asynchronous broker decoupling inter-ministry exchanges with per-agency queues, fencing tokens, retries, and DLQ.', synergies: ['NestJS', 'PostgreSQL', 'Standard Webhooks'] },
  { name: 'Redis / DragonFly', group: 'data', lore: 'Fail-open in-memory caching layer protecting relational databases across high-traffic public service and commerce APIs.', synergies: ['Node.js', 'PostgreSQL', 'NestJS'] },
  { name: 'MongoDB', group: 'data', lore: 'Document storage option when flexible schemas suit operational payloads better than rigid relational tables.', synergies: ['Node.js', 'TypeScript'] },

  { name: 'Drizzle ORM', group: 'orm', lore: 'SQL-first TypeScript ORM powering Lnest schema factories, next-gen INSW services, and Bun Hono Drizzle Starter.', synergies: ['PostgreSQL', 'NestJS', 'TypeScript', 'Zod'] },
  { name: 'Zod', group: 'orm', lore: 'Runtime schema validation for HTTP boundaries, startup environment checks, and streaming Excel imports.', synergies: ['TypeScript', 'NestJS', 'OpenAPI / Scalar'] },
  { name: 'OpenAPI / Scalar', group: 'orm', lore: 'Code-first API contracts and interactive Scalar documentation keeping backend & frontend teams aligned.', synergies: ['NestJS', 'Zod', 'Hono'] },
  { name: 'Standard Webhooks', group: 'orm', lore: 'Timestamped, replay-safe HMAC webhook delivery & verification standard decoupling Single Billing from downstream services.', synergies: ['RabbitMQ', 'PostgreSQL', 'NestJS'] },
  { name: 'Prisma', group: 'orm', lore: 'Schema-driven TypeScript ORM for rapid domain modeling and migrations.', synergies: ['TypeScript', 'PostgreSQL', 'NestJS'] },
  { name: 'Sequelize', group: 'orm', lore: 'Mature Node.js relational ORM used in production SQL services.', synergies: ['Node.js', 'PostgreSQL', 'MySQL'] },
  { name: 'Knex', group: 'orm', lore: 'Composable SQL query builder for fine-grained joins and migrations.', synergies: ['Node.js', 'PostgreSQL', 'MySQL'] },

  { name: 'Docker', group: 'infra', lore: 'Containerized delivery, reproducible local setups, and hardened Alpine production images.', synergies: ['PostgreSQL', 'GitLab CI', 'Node.js'] },
  { name: 'TemBoard', group: 'infra', lore: 'PostgreSQL observability tool used in INSW to pinpoint top slow queries and verify tuning gains.', synergies: ['PostgreSQL', 'Node.js'] },
  { name: 'Pino / Grafana Loki', group: 'infra', lore: 'Structured JSON logging piped into Grafana Loki dashboards and LogQL alerts across Lnest services.', synergies: ['NestJS', 'Docker', 'GitLab CI'] },
  { name: 'Vitest / Jest', group: 'infra', lore: 'Automated unit, integration, and e2e test suites enforcing >= 90% coverage gates on critical workers and services.', synergies: ['TypeScript', 'NestJS', 'pnpm Monorepo'] },
  { name: 'pnpm Monorepo', group: 'infra', lore: 'Workspace orchestration behind Lnest’s multi-package runtime, CLI, presets, and VitePress docs.', synergies: ['TypeScript', 'NestJS', 'GitLab CI'] },
  { name: 'GitLab CI', group: 'infra', lore: 'Multi-stage validation, smoke boot checks, coverage gates, and private package publishing pipelines.', synergies: ['Docker', 'Vitest / Jest', 'pnpm Monorepo'] },
  { name: 'GCP', group: 'infra', lore: 'Cloud infrastructure used to deploy and operate production e-commerce services and relational databases.', synergies: ['MySQL', 'Node.js', 'Redis / DragonFly'] },
  { name: 'Git', group: 'infra', lore: 'Disciplined branching, reviewable MRs, release tags, and auditable change history.', synergies: ['GitLab CI', 'Docker'] },
]

export const offDutyGames = [
  {
    title: 'Stronghold Crusader',
    role: 'Castle Sim · RTS',
    lesson:
      'End-to-end supply chains, clearing bottlenecks, and keeping the granary stocked so the citadel holds under siege.',
  },
  {
    title: 'Dota 2',
    role: 'Pos-5 Support · Strategy',
    lesson: 'Map awareness, enabling teammates from behind the scenes, and reading patch notes closely.',
  },
  {
    title: 'Ragnarok Online',
    role: 'Classic MMORPG',
    lesson: 'Clear job progression, party synergy, and crisp information-dense UI that respects veterans.',
  },
  {
    title: 'Harvest Moon: Back to Nature',
    role: 'PS1 Cozy Sim',
    lesson: 'Patient seasonal routine — tending things faithfully every day so the whole farm thrives.',
  },
] as const

const MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
}

function parseMonthStamp(token: string, now: Date): number {
  const clean = token.trim()
  if (/present/i.test(clean)) {
    return now.getFullYear() * 12 + now.getMonth()
  }
  const [mon, yr] = clean.split(/\s+/)
  const yearNum = Number(yr)
  const monNum = MONTH_INDEX[mon] ?? 0
  return Number.isFinite(yearNum) ? yearNum * 12 + monNum : now.getFullYear() * 12 + now.getMonth()
}

export function computePlayTime(period: string, now = new Date()): string {
  const [startRaw, endRaw] = period.split(/\s*[—-]\s*/)
  const months = Math.max(1, parseMonthStamp(endRaw ?? 'Present', now) - parseMonthStamp(startRaw ?? '', now))
  const years = Math.floor(months / 12)
  const rem = months % 12
  if (years > 0 && rem > 0) return `${years}y ${rem}m`
  if (years > 0) return `${years}y`
  return `${rem}m`
}

export function periodEndLabel(period: string): string {
  const parts = period.split(/\s*[—-]\s*/)
  return parts[1]?.trim() ?? period
}

const TECH_ALIASES: Record<string, string[]> = {
  express: ['express', 'express.js'],
  'express.js': ['express', 'express.js'],
  redis: ['redis', 'redis cache', 'redis / dragonfly', 'dragonfly'],
  'redis cache': ['redis', 'redis cache', 'redis / dragonfly', 'dragonfly'],
  'redis / dragonfly': ['redis', 'redis cache', 'redis / dragonfly', 'dragonfly'],
  gcp: ['gcp', 'google cloud platform'],
  'google cloud platform': ['gcp', 'google cloud platform'],
  openapi: ['openapi', 'openapi / scalar', 'scalar'],
  'openapi / scalar': ['openapi', 'openapi / scalar', 'scalar'],
  pino: ['pino', 'pino / grafana loki', 'grafana loki'],
  'pino / grafana loki': ['pino', 'pino / grafana loki', 'grafana loki'],
}

function normalizeTech(value: string): string {
  return value.trim().toLowerCase()
}

export function matchesTech(selected: string | null, tags: string[]): boolean {
  if (!selected) return true
  const key = normalizeTech(selected)
  const accepted = TECH_ALIASES[key] ?? [key]
  return tags.some((tag) => {
    const normalized = normalizeTech(tag)
    return accepted.includes(normalized)
  })
}

export function countTechReferences(techName: string): { projects: number; roles: number } {
  return {
    projects: projects.filter((p) => matchesTech(techName, p.stack)).length,
    roles: experience.filter((e) => matchesTech(techName, e.tech)).length,
  }
}
