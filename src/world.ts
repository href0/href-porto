export const seasons = [
  { id: 'spring', name: 'Spring', mood: 'New growth', symbol: '✿' },
  { id: 'summer', name: 'Summer', mood: 'Full harvest', symbol: '☀' },
  { id: 'autumn', name: 'Autumn', mood: 'Gathering in', symbol: '◆' },
  { id: 'winter', name: 'Winter', mood: 'Quiet resilience', symbol: '❄' },
] as const
export type Season = typeof seasons[number]['id']
export type Lighting = 'day' | 'night'
export type Theme = 'light' | 'dark'

export const locations = [
  { id: 'granary', title: 'The granary', topic: 'Inventory & consistency', x: 53, y: 46, target: 'mill', action: 'Try The Last Sack', description: 'Two shops want the last sack of rice. Follow their requests underground and see why checking stock is not enough.' },
  { id: 'market', title: 'The market', topic: 'APIs & payments', x: 20, y: 51, target: 'commerce', action: 'Read the checkout case', description: 'Different shops, one set of rules. Explore the shared ordering and payment API from my commerce work.' },
  { id: 'workshop', title: 'The workshop', topic: 'Developer tooling', x: 84, y: 49, target: 'envx', action: 'Explore open source', description: 'The tools that keep a service running start before its first request. Explore my typed environment manager.' },
  { id: 'ledger', title: 'The underground ledger', topic: 'Data & integrations', x: 52, y: 78, target: 'insw-ecosystem', action: 'Read the billing case', description: 'The systems below the surface keep records and exchange updates. Read about my work on billing and logistics.' },
] as const

export function readPreference<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem('byhref-systems-' + key)
    return allowed.includes(v as T) ? v as T : fallback
  } catch { return fallback }
}
export function savePreference(key: string, value: string) {
  try { localStorage.setItem('byhref-systems-' + key, value) } catch { /* private mode */ }
}
export function localSeason(month: number): Season {
  return month >= 3 && month <= 5 ? 'spring' : month >= 6 && month <= 8 ? 'summer' : month >= 9 && month <= 11 ? 'autumn' : 'winter'
}
