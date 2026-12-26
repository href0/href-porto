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
    subtitle: 'Planting season: new services, clean contracts, roots that hold',
    themeColor: '#F2ECE0',
  },
  {
    id: 'summer',
    label: 'Summer',
    dayTag: 'YEAR 7 · SUMMER',
    subtitle: 'Harbor season: integrations busy, queues full, ships leaving on time',
    themeColor: '#EBF2F5',
  },
  {
    id: 'autumn',
    label: 'Autumn',
    dayTag: 'YEAR 7 · AUTUMN',
    subtitle: 'Harvest season: count the yield, prune slow queries, mend the fences',
    themeColor: '#F1E5D6',
  },
  {
    id: 'winter',
    label: 'Winter',
    dayTag: 'YEAR 7 · WINTER',
    subtitle: 'Long nights (dark mode): quiet village, lanterns on, on-call awake',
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
    subtitle: 'Who I am, how I play, and what runs underneath the village',
  },
  {
    id: 'quests',
    keyHint: '2',
    label: 'Quest Board',
    shortLabel: 'Quests',
    landmark: 'Citadel',
    subtitle: 'Shipped work: internal systems told as case studies, plus public code you can read',
  },
  {
    id: 'jobs',
    keyHint: '3',
    label: 'Job Tree & Patches',
    shortLabel: 'Jobs',
    landmark: 'Guild Hall',
    subtitle: 'Every job change so far, written as patch notes',
  },
  {
    id: 'rucksack',
    keyHint: '4',
    label: 'Rucksack & Synergy',
    shortLabel: 'Bag',
    landmark: 'Smithy',
    subtitle: 'The tools I carry, where they have been, and what they pair well with',
  },
  {
    id: 'shipping',
    keyHint: '5',
    label: 'Shipping Bin',
    shortLabel: 'Contact',
    landmark: 'Shipping Bin',
    subtitle: 'Drop a message, take the CV, or ask me about Dota after hours',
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
    protocol: 'HTTP · OPENAPI · JWT',
    summary:
      'Every request is checked at the gate: tokens verified before any work starts, payloads validated against strict schemas, and the whole surface documented from code.',
    practices: [
      'Token verification at the edge so bad requests never reach domain logic',
      'Zod request/response contracts, cursor pagination & OpenAPI generated from code',
    ],
    tools: ['NestJS', 'Node.js', 'Zod', 'OpenAPI / Scalar', 'TypeScript'],
  },
  {
    id: 'domain',
    index: '02',
    name: 'Domain, Platform & Integration',
    short: 'Domain Core',
    protocol: 'FRAMEWORK · S2S · SYNC',
    summary:
      'One shared internal NestJS framework so every new service starts with the same guardrails, while multi-agency workflows stay behind clean service boundaries.',
    practices: [
      'A modular internal framework that replaced copy-pasted backend repos',
      'Clean boundaries between transport, billing, and cargo domains',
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
      'Payment callbacks and cross-agency notifications leave through a transactional outbox and signed webhooks, so a slow partner never holds up the line.',
    practices: [
      'Standard Webhooks with replay-safe HMAC signatures',
      'Per-partner queues with retries, dead-letter handling & graceful shutdown',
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
      'Hot reference data served from memory, fail-open by design: if the cache blinks, traffic slows down instead of falling over.',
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
      'The granary. Strict repository boundaries, typed schemas, drift checks, reviewed migration runbooks, and patient slow-query work with the DBA team.',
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
    title: 'Position 5, by choice',
    detail:
      'A good support has the lowest net worth on the team and the most wards placed. Backend work is similar: nobody sees the queue that did not fall over, but every feature above it ships because it held.',
  },
  {
    tag: 'PASSIVE · 02',
    title: 'Build the path, not the wall',
    detail:
      'Rules that live in a wiki get forgotten. Rules that live in the tooling (lint, generators, contracts, tests) get followed by default, so the next engineer does the right thing without asking.',
  },
  {
    tag: 'PASSIVE · 03',
    title: 'Water the crops every day',
    detail:
      'Farms are not saved by one heroic harvest. They are saved by showing up each morning. Small, boring, observable changes compound into systems that are still healthy three seasons later.',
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
      'The backbone behind national maritime transport, inter-island goods movement (PAB), and state revenue billing, linking several ministries, port operators, and payment channels.',
    problemBefore:
      'Billing and transport had to grow on their own schedules, and every downstream agency still needed each payment event delivered once, in order, even when a partner system was slow or offline.',
    decisions: [
      {
        title: 'Transactional Outbox + Standard Webhooks',
        detail:
          'Payment and its outgoing event are written together, then delivered by signed, replay-safe webhooks. Billing no longer has to know who is listening.',
      },
      {
        title: 'A Dedicated Dispatch Worker',
        detail:
          'Sending to partner agencies moved into its own NestJS worker with a queue per partner, retries, dead-letter handling, graceful shutdown, and >= 90% test coverage.',
      },
      {
        title: 'Read-Only API Catalogue & Zero-Downtime Cutover',
        detail:
          'Built a read-only catalogue API with least-privilege access, and wrote the pre-check, backfill, and rollback runbooks so the cutover needed no downtime.',
      },
    ],
    contributions: [
      'Designed idempotent service-to-service billing and event-driven settlement between Single Billing and SSm Pengangkut.',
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
    id: 'platform-framework',
    code: 'Q-02',
    questRank: 'MAIN QUEST',
    name: 'Internal NestJS Platform Framework',
    category: 'Internal Architecture',
    ndaSafe: true,
    scope: 'Self-Initiated Platform Engineering · pnpm Monorepo',
    description:
      'A modular NestJS + Drizzle framework and CLI I started on my own initiative, so new backend services begin from a shared foundation instead of a copy of an old repo. Next-generation services already run on it.',
    problemBefore:
      'Each new service began as a copy of an older one, so conventions drifted apart and every upgrade had to be repeated by hand, repo by repo.',
    decisions: [
      {
        title: 'Two-Package Modular Monorepo (Laravel-Inspired DX)',
        detail:
          'Reviewed 40+ template releases, then split the runtime into small modules (core, database, partner, messaging, testing) that a service imports only when it needs them.',
      },
      {
        title: 'Machine-Enforced Guardrails & 3-Line Presets',
        detail:
          'Bundled ESLint, dependency-cruiser, schema-drift checks, CLI generators, and OpenAPI updates into a companion CLI package so repos upgrade via npm update.',
      },
      {
        title: 'Docs That Teach, Feedback That Returns',
        detail:
          'A documentation site with a quickstart, concepts, cookbook, and troubleshooting track, so junior and mid engineers can ship a compliant service on their own.',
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
    scope: 'Aviation Manifest & Customs Integration · Built on the internal framework',
    description:
      'Backend for air transport arrival, departure, and manifest submissions, designed from first principles with ADRs and built on the internal framework.',
    problemBefore:
      'Bringing single submission to aviation called for a domain model of its own, not one borrowed from maritime, and an entry point that stays calm under heavy traffic.',
    decisions: [
      {
        title: 'Design-First Architecture & Decoupled Status Model',
        detail:
          'Authored domain models, ERD, FE API contracts, and ADRs upfront — decoupling internal service states from external agency codes with multi-document issuance support.',
      },
      {
        title: 'Verify at the Gate',
        detail:
          'Tokens are verified at the service edge before anything else runs, and permissions map cleanly to actions, so invalid traffic is turned away early and cheaply.',
      },
      {
        title: 'Cursor Pagination, Granular Locks & Signed Files',
        detail:
          'Implemented section-level edit locking per service, 3-layer idempotent external response persistence, cursor pagination, and signed-URL PDF downloads.',
      },
    ],
    contributions: [
      'Designed and built core aviation reference and multi-step submission modules with full unit, e2e, and integration test coverage.',
      'Acted as the first real consumer of the internal framework and fed improvements back upstream.',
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
    project: 'Indonesia National Single Window (INSW · Transport, Billing, PAB & Platform)',
    flowTitle: 'Decoupled Billing, Outbox & Multi-Agency Relay',
    flow: [
      { nodes: ['Maritime · Air', 'Billing · PAB'] },
      { key: true, nodes: ['Outbox + RabbitMQ'] },
      { nodes: ['Platform Services', 'Standard Webhooks'] },
      { nodes: ['PostgreSQL', 'Redis'] },
    ],
    highlights: [
      { tag: 'INT', text: 'Decoupled Single Billing from SSm Pengangkut with a transactional outbox, signed Standard Webhooks, and a dedicated NestJS dispatch worker on RabbitMQ.' },
      { tag: 'NEW', text: 'Started an internal NestJS + Drizzle framework on my own initiative, growing a 40+ release backend template into modular packages with a CLI, quality presets, and docs, so services stop being copy-pasted.' },
      { tag: 'NEW', text: 'Designed and built Next-Gen Air Transport (SSm Pengangkut Udara) on that framework, with design-first ADRs, token verification at the edge, cursor pagination, and granular edit locking.' },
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
  { name: 'TypeScript', group: 'languages', lore: 'Primary strict-mode language behind the internal framework, next-gen aviation services, modern API starters, and npm CLI tools.', synergies: ['NestJS', 'Drizzle ORM', 'Zod', 'Bun'] },
  { name: 'JavaScript', group: 'languages', lore: 'Battle-tested foundation behind long-running production Node.js integration and billing services.', synergies: ['Node.js', 'Express.js'] },
  { name: 'PHP', group: 'languages', lore: 'Pragmatic backend language used across earlier web and enterprise applications.', synergies: ['Laravel', 'CodeIgniter', 'MySQL'] },

  { name: 'Node.js', group: 'runtimes', lore: 'Core production runtime (up to Node 26) running INSW services, workers, billing, ERP/POS, and commerce APIs.', synergies: ['NestJS', 'Express.js', 'PostgreSQL', 'RabbitMQ'] },
  { name: 'NestJS', group: 'runtimes', lore: 'Foundation of the internal framework, dedicated RabbitMQ workers, read-only API Catalogue, and Next-Gen Air Transport.', synergies: ['TypeScript', 'Drizzle ORM', 'Zod', 'OpenAPI / Scalar'] },
  { name: 'Express.js', group: 'runtimes', lore: 'Proven HTTP workhorse powering maritime SSm Pengangkut, Single Billing, PAB, ERP, and e-commerce backends.', synergies: ['Node.js', 'PostgreSQL', 'MySQL', 'Redis / DragonFly'] },
  { name: 'Bun', group: 'runtimes', lore: 'High-speed modern TypeScript runtime showcased in the open-source Bun Hono Drizzle Starter.', synergies: ['Hono', 'Drizzle ORM', 'TypeScript'] },
  { name: 'Hono', group: 'runtimes', lore: 'Lightweight typed HTTP framework with clean OpenAPI generation in modern TS API stacks.', synergies: ['Bun', 'Drizzle ORM', 'TypeScript'] },
  { name: 'Laravel', group: 'runtimes', lore: 'Expressive PHP framework whose developer-experience ergonomics also inspired the internal framework’s CLI and docs.', synergies: ['PHP', 'MySQL'] },
  { name: 'CodeIgniter', group: 'runtimes', lore: 'Lightweight PHP framework for lean server-rendered and API services.', synergies: ['PHP', 'MySQL'] },

  { name: 'PostgreSQL', group: 'data', lore: 'Primary relational bedrock for INSW national systems and next-gen platforms — tuned down to query plans and index predicates.', synergies: ['Drizzle ORM', 'TemBoard', 'RabbitMQ', 'Redis / DragonFly'] },
  { name: 'MySQL', group: 'data', lore: 'Relational core behind multi-warehouse ERP/POS systems and GCP e-commerce platforms.', synergies: ['Node.js', 'Express.js', 'Redis / DragonFly'] },
  { name: 'RabbitMQ', group: 'data', lore: 'Asynchronous broker decoupling inter-ministry exchanges with per-partner queues, retries, and dead-letter handling.', synergies: ['NestJS', 'PostgreSQL', 'Standard Webhooks'] },
  { name: 'Redis / DragonFly', group: 'data', lore: 'Fail-open in-memory caching layer protecting relational databases across high-traffic public service and commerce APIs.', synergies: ['Node.js', 'PostgreSQL', 'NestJS'] },
  { name: 'MongoDB', group: 'data', lore: 'Document storage option when flexible schemas suit operational payloads better than rigid relational tables.', synergies: ['Node.js', 'TypeScript'] },

  { name: 'Drizzle ORM', group: 'orm', lore: 'SQL-first TypeScript ORM powering the internal framework’s schema factories, next-gen INSW services, and Bun Hono Drizzle Starter.', synergies: ['PostgreSQL', 'NestJS', 'TypeScript', 'Zod'] },
  { name: 'Zod', group: 'orm', lore: 'Runtime schema validation for HTTP boundaries, startup environment checks, and streaming Excel imports.', synergies: ['TypeScript', 'NestJS', 'OpenAPI / Scalar'] },
  { name: 'OpenAPI / Scalar', group: 'orm', lore: 'Code-first API contracts and interactive Scalar documentation keeping backend & frontend teams aligned.', synergies: ['NestJS', 'Zod', 'Hono'] },
  { name: 'Standard Webhooks', group: 'orm', lore: 'Timestamped, replay-safe HMAC webhook delivery & verification standard decoupling Single Billing from downstream services.', synergies: ['RabbitMQ', 'PostgreSQL', 'NestJS'] },
  { name: 'Prisma', group: 'orm', lore: 'Schema-driven TypeScript ORM for rapid domain modeling and migrations.', synergies: ['TypeScript', 'PostgreSQL', 'NestJS'] },
  { name: 'Sequelize', group: 'orm', lore: 'Mature Node.js relational ORM used in production SQL services.', synergies: ['Node.js', 'PostgreSQL', 'MySQL'] },
  { name: 'Knex', group: 'orm', lore: 'Composable SQL query builder for fine-grained joins and migrations.', synergies: ['Node.js', 'PostgreSQL', 'MySQL'] },

  { name: 'Docker', group: 'infra', lore: 'Containerized delivery, reproducible local setups, and hardened Alpine production images.', synergies: ['PostgreSQL', 'GitLab CI', 'Node.js'] },
  { name: 'TemBoard', group: 'infra', lore: 'PostgreSQL observability tool used in INSW to pinpoint top slow queries and verify tuning gains.', synergies: ['PostgreSQL', 'Node.js'] },
  { name: 'Pino / Grafana Loki', group: 'infra', lore: 'Structured JSON logging piped into Grafana Loki dashboards and LogQL alerts across platform services.', synergies: ['NestJS', 'Docker', 'GitLab CI'] },
  { name: 'Vitest / Jest', group: 'infra', lore: 'Automated unit, integration, and e2e test suites enforcing >= 90% coverage gates on critical workers and services.', synergies: ['TypeScript', 'NestJS', 'pnpm Monorepo'] },
  { name: 'pnpm Monorepo', group: 'infra', lore: 'Workspace orchestration behind the internal framework’s multi-package runtime, CLI, presets, and VitePress docs.', synergies: ['TypeScript', 'NestJS', 'GitLab CI'] },
  { name: 'GitLab CI', group: 'infra', lore: 'Multi-stage validation, smoke boot checks, coverage gates, and private package publishing pipelines.', synergies: ['Docker', 'Vitest / Jest', 'pnpm Monorepo'] },
  { name: 'GCP', group: 'infra', lore: 'Cloud infrastructure used to deploy and operate production e-commerce services and relational databases.', synergies: ['MySQL', 'Node.js', 'Redis / DragonFly'] },
  { name: 'Git', group: 'infra', lore: 'Disciplined branching, reviewable MRs, release tags, and auditable change history.', synergies: ['GitLab CI', 'Docker'] },
]

export const offDutyGames = [
  {
    title: 'Stronghold Crusader',
    role: 'Castle Sim · RTS',
    lesson:
      'Castles fall from empty granaries, not weak walls. Watch the supply chain first and the siege takes care of itself.',
  },
  {
    title: 'Dota 2',
    role: 'Pos-5 Support · Strategy',
    lesson: 'Buy the wards, stack the camp, save the carry, then read the patch notes before the next game. Most of my working habits started here.',
  },
  {
    title: 'Ragnarok Online',
    role: 'Classic MMORPG',
    lesson: 'Everyone starts as a novice. You pick a path, grind the levels, change jobs, and find that the party matters more than the build.',
  },
  {
    title: 'Harvest Moon: Back to Nature',
    role: 'PS1 Cozy Sim',
    lesson: 'Wake up, water the field, feed the animals, ship the crops before evening. Do it again tomorrow. That is most of good engineering, too.',
  },
] as const

/**
 * Voice lines ("barks") shown in the chapter dialogue box.
 * All lines are original wording written for this site. They borrow the *mood*
 * of the games in offDutyGames (support play, job changes, farm routine, castle
 * supply lines) but quote no real voice line, character, item or place.
 */
export const voiceLines: Record<ChapterId, string[]> = {
  status: [
    'Morning. Fields watered, queues drained, coffee still warm. What are we building today?',
    'I play position five. I do not need the last hit, I need the team alive at minute forty.',
    'Everything you see up here runs on something quiet down there. That part is my job.',
  ],
  quests: [
    'Every quest on this board shipped to production. Names are blurred, lessons are not.',
    'Internal work stays internal. What I can share is the problem, the trade-off, and the fix.',
    'Want code you can actually read? The public quests at the bottom are open on GitHub.',
  ],
  jobs: [
    'Started as a novice, keeping hospital software alive. Every job change after that was earned.',
    'Read patch notes from the bottom up. The oldest entry explains why the newest one exists.',
    'Same class for a while now: backend and platform. The build keeps getting sharper.',
  ],
  rucksack: [
    'Pack light, pack what you trust. Everything in this bag has seen production.',
    'Tools are only half the build. Click one to see who it partners with.',
    'No skill bars here. Bars are easy to fake, shipped systems are not.',
  ],
  shipping: [
    'Drop it in the bin before sundown. It goes straight to my inbox, not a ticket queue.',
    'Hiring, a project, or just a Dota draft argument: all welcome. Pick the channel that fits.',
    'Prefer paper? The CV scroll is one click away, ATS-friendly and two pages long.',
  ],
}

/** Typed once on a first visit, like a title screen saying "press start". */
export const introLine =
  'Press start. The village is awake, and the backend under it has been running all night.'

export const siegeLines = {
  on: 'Wave incoming. Hold the gate, let the queue take the hit, keep the granary calm.',
  off: 'Siege over. Walls held, nothing dropped. Back to the fields.',
} as const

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
