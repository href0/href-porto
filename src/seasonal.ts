export const seasons = {
  spring: { title: 'Spring', motto: 'A season of growth', symbol: '✿', track: 'Seeds of Curiosity', particle: '#f3b6c6' },
  summer: { title: 'Summer', motto: 'A season of building', symbol: '☀', track: 'Under the Golden Sun', particle: '#f6e485' },
  autumn: { title: 'Autumn', motto: 'A season of harvest', symbol: '◆', track: 'What We Have Built', particle: '#d8893d' },
  winter: { title: 'Winter', motto: 'A season of reflection', symbol: '❄', track: 'A Quiet Tomorrow', particle: '#f3faff' },
} as const

export type Season = keyof typeof seasons
export type SeasonChoice = Season | 'auto'
export type Theme = 'light' | 'dark'
export type Route = 'explorer' | 'recruiter'
export type Time = 'morning' | 'day' | 'evening' | 'night' | 'local'
export type Weather = 'seasonal' | 'clear' | 'rain' | 'snow'
export const seasonKeys = Object.keys(seasons) as Season[]
export const seasonChoices = ['auto', ...seasonKeys] as const
export const timeLabels = { morning: 'Morning', day: 'Day', evening: 'Evening', night: 'Night', local: 'Local time' } as const
export const weatherLabels = { seasonal: 'Seasonal', clear: 'Clear', rain: 'Rain', snow: 'Snow' } as const

// Fictional four-season (northern hemisphere meteorological) calendar at the
// portfolio owner's Jakarta time zone; not a claim about Indonesian weather.
export function calendarSeason(now = new Date()): Season {
  const month = Number(new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: 'Asia/Jakarta' }).format(now))
  return month >= 3 && month <= 5 ? 'spring' : month >= 6 && month <= 8 ? 'summer' : month >= 9 && month <= 11 ? 'autumn' : 'winter'
}
export function resolveSeason(choice: SeasonChoice, now = new Date()): Season {
  return choice === 'auto' ? calendarSeason(now) : choice
}
export function actualTime(time: Time, now = new Date()): Exclude<Time, 'local'> {
  if (time !== 'local') return time
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Jakarta' }).format(now))
  return h >= 5 && h < 10 ? 'morning' : h >= 10 && h < 16 ? 'day' : h >= 16 && h < 19 ? 'evening' : 'night'
}
export const asset = (path: string) => (import.meta.env?.BASE_URL ?? '/') + 'portfolio-v3/' + path
export const seasonLandscape = (season: Season) => asset('seasons/' + season + '.webp')
export const seasonIcon = (season: Season, index: number) => asset('icons/' + season + '/icon-' + index + '.webp')
export const seasonSoundtrack = (season: Season) => asset('music/' + season + '.mp3')

export const seasonFavicon = (season: Season) => asset('favicons/' + season + '.svg')

/** Update only the dynamic browser icon. The canonical static PNG stays untouched. */
export function syncSeasonFavicon(season: Season, doc: Document = document) {
  let icon = doc.getElementById('season-favicon') as HTMLLinkElement | null
  if (!icon) {
    icon = doc.createElement('link')
    icon.id = 'season-favicon'
    icon.rel = 'icon'
    icon.type = 'image/svg+xml'
    icon.sizes.add('any')
    doc.head.append(icon)
  }
  const href = seasonFavicon(season)
  if (icon.getAttribute('href') !== href) icon.setAttribute('href', href)
}
