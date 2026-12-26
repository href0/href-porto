import { Castle, Orbit, Anchor, Trees } from 'lucide-react'

export const towns = [
  {
    id: 'crownmarket', name: 'Crownmarket', icon: Castle,
    title: 'Royal capital', sky: '#fff0d2',
    scene: 'Castle spires rise above the market square and its underground crystal vault.',
    dispatch: 'On coronation day, the palace bakery and the inn both order the last sack of flour.',
  },
  {
    id: 'starwell', name: 'Starwell', icon: Orbit,
    title: 'City of mages', sky: '#f3e9ff',
    scene: 'Violet towers overlook a guild storehouse and a crystal beneath the city.',
    dispatch: 'The academy bakery and the inn each need the last sack of moonwheat for the solstice feast.',
  },
  {
    id: 'tidewick', name: 'Tidewick', icon: Anchor,
    title: 'Merchant port', sky: '#dbf6ff',
    scene: 'Trading ships dock beside the harbor warehouse. Brass pipes descend into the vault.',
    dispatch: 'The fleet sails at dawn. The dockside bakery and the inn both order the last sack of rye.',
  },
  {
    id: 'pinebough', name: 'Pinebough', icon: Trees,
    title: 'Archers’ refuge', sky: '#e3f6ee',
    scene: 'A forest guild hall stands above a crystal vault in the mountains.',
    dispatch: 'Archers arrive for the tournament. The bakery and the inn both order the last sack of rice.',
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
