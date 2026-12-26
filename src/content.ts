export const seasons = ['spring', 'summer', 'autumn', 'winter'] as const
export type SeasonId = typeof seasons[number]
export const chapters = {
  status: 'Overview', quests: 'Projects', jobs: 'Experience', rucksack: 'Skills', shipping: 'Contact',
}
export type ChapterId = keyof typeof chapters

export const projects = [
  {
    id: 'erp', tag: 'Retail · Full stack', title: 'One inventory across stores',
    problem: 'A sale at the counter and a warehouse transfer both change what an online shop can promise.',
    work: 'I modeled stock movements in MySQL and built the Node.js workflows that sync products and quantities with Tokopedia and Shopee.',
    note: 'Recording each transfer takes more work than overwriting a total. It also gives staff a way to trace where the stock went.',
  },
  {
    id: 'commerce', tag: 'Commerce · Backend', title: 'A shared checkout API',
    problem: 'Web and mobile customers needed the same ordering and payment rules.',
    work: 'I built a common REST API for both clients, with MySQL for records and Redis for frequently requested data.',
    note: 'A shared contract keeps business rules in one place. It also means planning changes around older app versions.',
  },
  {
    id: 'insw-ecosystem', tag: 'Public sector · Backend', title: 'Billing and logistics',
    problem: 'Several teams need to follow the same payment as a shipment moves through different stages.',
    work: 'I work on billing services and integrations that let teams exchange updates and track payment progress.',
    note: 'The design question I start with is simple. If a confirmation is delayed, what can the person waiting safely do next?',
  },
  {
    id: 'envx', tag: 'Open source · CLI', title: '@href00/envx',
    problem: 'A missing setting can be hard to spot when each environment loads configuration differently.',
    work: 'I built a typed environment variable manager and CLI for Node.js applications.',
    note: 'Checking settings at startup brings configuration mistakes closer to the person who can fix them.',
    repo: 'envx',
  },
  {
    id: 'starter', tag: 'Open source · Template', title: 'Bun API starter',
    problem: 'The first endpoint in a new service often comes after a long stretch of setup.',
    work: 'I put Bun, Hono and Drizzle together in a starter repository for building APIs.',
    note: 'A starter saves setup time. Once copied, its dependencies belong to the team using it.',
    repo: 'bun-hono-drizzle-starter',
  },
]

export const chambers = [
  ['ingress', 'API', 'The village gate', 'Check each order before it enters the market.', 'Limit new requests and tell clients when to retry. Keep capacity for orders already accepted.', 'starter'],
  ['queue', 'Queue', 'The courier', 'A courier takes stock updates to nearby shops.', 'Updates arrive faster than couriers can deliver them. Bound the backlog and slow intake before the oldest orders go stale.', 'erp'],
  ['cache', 'Cache', 'The noticeboard', 'Shoppers read a posted catalog without asking the shopkeeper each time.', 'Serve cached descriptions, but check availability again at checkout. A fast answer can still be out of date.', 'commerce'],
  ['storage', 'SQL', 'The granary ledger', 'Record each transfer so stock can be traced between warehouses.', 'Two shops request the last sack. Commit the stock change only if enough remains, then tell the other shop it sold out.', 'erp'],
] as const
export type UndergroundNode = { id: typeof chambers[number][0] }
