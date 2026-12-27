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
  { id: 'granary', title: 'The garden', topic: 'Inventory & consistency', x: 58, y: 62, target: 'mill', action: 'Try The Last Sack', description: 'A harvest is only useful if the ledger can keep track of it. Beneath the garden, two orders compete for the last sack of rice.' },
  { id: 'market', title: 'The footpath', topic: 'APIs & payments', x: 25, y: 78, target: 'commerce', action: 'Read the checkout case', description: 'Different paths, one destination. Explore the shared ordering and payment API from my commerce work.' },
  { id: 'workshop', title: 'The cottage', topic: 'Developer tooling', x: 32, y: 42, target: 'envx', action: 'Explore open source', description: 'A peaceful place to build tools. Explore my typed environment manager and the craft behind developer experience.' },
  { id: 'ledger', title: 'The river', topic: 'Data & integrations', x: 82, y: 52, target: 'insw-ecosystem', action: 'Read the billing case', description: 'Like water moving between places, data has to reach the correct destination. Read about my work on billing and logistics.' },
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
