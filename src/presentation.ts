// Presentation data for the Guild Save design.
// Facts (companies, roles, dates, highlights, stack, links) live only in content.ts.
// This file adds how each record is shown: a short name, a pixel icon, and a
// conceptual data flow drawn from those facts. Flows are not production topology.

export type IconKey = 'ship' | 'queue' | 'store' | 'cart' | 'clinic'
export type FlowColumn = { key?: boolean; nodes: string[] }

export type SlotLook = {
  company: string // must match experience[].company in content.ts
  short: string
  icon: IconKey
  flowTitle: string
  flow: FlowColumn[]
}

export const slotLooks: SlotLook[] = [
  {
    company: 'Ministry of Finance, Republic of Indonesia', short: 'Ministry of Finance', icon: 'ship',
    flowTitle: 'Many invoices, one billing code',
    flow: [{ nodes: ['Invoice', 'Invoice', 'Invoice'] }, { nodes: ['MPN service'] }, { key: true, nodes: ['One billing code'] }],
  },
  {
    company: 'PT. Nashta Global Utama', short: 'Nashta Global Utama', icon: 'queue',
    flowTitle: 'Ministries talking through a queue',
    flow: [{ nodes: ['Inaport', 'Trade', 'Health', 'Pajak & Bea Cukai'] }, { key: true, nodes: ['RabbitMQ'] }, { nodes: ['INSW services'] }, { nodes: ['PostgreSQL'] }],
  },
  {
    company: 'PT. Uruz Solusi Teknologi', short: 'Uruz Solusi Teknologi', icon: 'store',
    flowTitle: 'One stock count in every place',
    flow: [{ nodes: ['Tokopedia', 'Shopee'] }, { key: true, nodes: ['Stock sync'] }, { nodes: ['Warehouses', 'POS'] }, { nodes: ['MySQL'] }],
  },
  {
    company: 'PT. Karkoon Mandiri Sentosa', short: 'Karkoon Mandiri Sentosa', icon: 'cart',
    flowTitle: 'One API for web and mobile',
    flow: [{ nodes: ['Web', 'Mobile app'] }, { key: true, nodes: ['Express API'] }, { nodes: ['Products', 'Orders', 'Payments', 'Users'] }, { nodes: ['MySQL on GCP'] }],
  },
  {
    company: 'RSUD H. Abdurrahman Sayoeti', short: 'RSUD H. Abdurrahman Sayoeti', icon: 'clinic',
    flowTitle: 'Where it started',
    flow: [{ nodes: ['Hospital staff'] }, { key: true, nodes: ['IT support'] }, { nodes: ['Software vendors'] }],
  },
]

// Hobbies stated by the owner. Shown on the back of the guild card.
export const offDuty = ['Dota 2', 'Ragnarok Online', 'Harvest Moon: Back to Nature, on the PS1']

// Tiny original pixel icons, 10 x 10, one character per pixel.
const palette: Record<string, string> = { a: '#d9b45a', b: '#8fb3ff', c: '#ff8a5c', d: '#6fd3a7', e: '#eef0ff', f: '#4a5aa8' }
const maps: Record<IconKey, string[]> = {
  ship: ['..........', '....e.....', '....ee....', '....eee...', '....e.....', '.cccccccc.', '..cccccc..', 'bbbbbbbbbb', '.b.b.b.b.b', '..........'],
  queue: ['..........', '.aa.aa.aa.', '.aa.aa.aa.', '..........', 'eeeeeeeeee', '..........', '.dd.dd.dd.', '.dd.dd.dd.', '..........', '..........'],
  store: ['..........', '...cccc...', '..cccccc..', '.cccccccc.', '.eeeeeeee.', '.ea.ee.ae.', '.ea.ee.ae.', '.eeeffeee.', '.eeeffeee.', '..........'],
  cart: ['..........', 'a.........', '.aaaaaaaa.', '.abbbbbba.', '.abbbbbba.', '..abbbba..', '..aaaaaa..', '..........', '..e....e..', '..........'],
  clinic: ['..........', '.ffffffff.', '.feeeeeef.', '.feeceeef.', '.feccceef.', '.feeceeef.', '.feeeeeef.', '.ffffffff.', '....ff....', '...ffff...'],
}
export const iconPixels = (key: IconKey) =>
  maps[key].flatMap((row, y) => [...row].flatMap((ch, x) => (palette[ch] ? [{ x, y, fill: palette[ch] }] : [])))

// Time in a role, from the real period text, e.g. "Feb 2024 - Feb 2026".
const months: Record<string, number> = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 }
const toMonth = (s: string, now: Date) => {
  if (/present/i.test(s)) return now.getFullYear() * 12 + now.getMonth()
  const [m, y] = s.trim().split(' ')
  return Number(y) * 12 + (months[m] ?? 0)
}
export const playTime = (period: string, now = new Date()) => {
  const [start, end] = period.split(' - ')
  const n = Math.max(0, toMonth(end ?? 'Present', now) - toMonth(start, now))
  const y = Math.floor(n / 12)
  return `${y ? `${y}y ` : ''}${n % 12}m`
}
export const periodEnd = (period: string) => period.split(' - ')[1] ?? ''
