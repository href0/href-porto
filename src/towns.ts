import { Castle, Orbit, Anchor, Trees } from 'lucide-react'

export const towns = [
  {
    id: 'crownmarket', name: 'Crownmarket', icon: Castle,
    title: 'Royal capital', sky: '#fff0d2',
    scene: 'Castle spires rise above the market square and its underground crystal vault.',
    specialty: 'Orchestration', quest: 'The Last Sack', marker: '1 sack left',
    project: 'erp', link: 'Inventory systems',
    dispatch: 'On coronation day, the palace bakery and the inn both order the last sack of flour.',
  },
  {
    id: 'starwell', name: 'Starwell', icon: Orbit,
    title: 'City of mages', sky: '#f3e9ff',
    scene: 'Violet towers overlook a guild storehouse and a crystal beneath the city.',
    specialty: 'Developer tooling', quest: 'Portal Check', marker: 'Invalid config',
    project: 'envx', link: 'My environment configuration CLI',
  },
  {
    id: 'tidewick', name: 'Tidewick', icon: Anchor,
    title: 'Merchant port', sky: '#dbf6ff',
    scene: 'Trading ships dock beside the harbor warehouse. Brass pipes descend into the vault.',
    specialty: 'Messaging', quest: 'Lost Receipt', marker: 'Retry pending',
    project: 'erp', link: 'My marketplace integrations',
  },
  {
    id: 'pinebough', name: 'Pinebough', icon: Trees,
    title: 'Archers’ refuge', sky: '#e3f6ee',
    scene: 'A forest guild hall stands above a crystal vault in the mountains.',
    specialty: 'Observability', quest: 'Silent Watch', marker: 'Queue alert',
    project: 'commerce', link: 'My commerce backend',
  },
] as const

export type Town = typeof towns[number]

export function initialTown() {
  try {
    return towns.find(town => town.id === localStorage.getItem('byhref-town')) ?? towns[0]
  } catch {
    return towns[0]
  }
}
