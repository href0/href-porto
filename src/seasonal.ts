export const seasons = {
  spring: { title: 'Spring', motto: 'A season of growth', symbol: '✿', track: 'Seeds of Curiosity', particle: '#f3b6c6' },
  summer: { title: 'Summer', motto: 'A season of building', symbol: '☀', track: 'Under the Golden Sun', particle: '#f6e485' },
  autumn: { title: 'Autumn', motto: 'A season of harvest', symbol: '◆', track: 'What We Have Built', particle: '#d8893d' },
  winter: { title: 'Winter', motto: 'A season of reflection', symbol: '❄', track: 'A Quiet Tomorrow', particle: '#f3faff' },
} as const

export type Season = keyof typeof seasons
export type Theme = 'light' | 'dark'
export type Route = 'explorer' | 'recruiter'
export type Time = 'morning' | 'day' | 'evening' | 'night' | 'local'
export type Weather = 'seasonal' | 'clear' | 'rain' | 'snow'
export const seasonKeys = Object.keys(seasons) as Season[]
export const timeLabels = { morning: 'Morning', day: 'Day', evening: 'Evening', night: 'Night', local: 'Local time' } as const
export const weatherLabels = { seasonal: 'Seasonal', clear: 'Clear', rain: 'Rain', snow: 'Snow' } as const
export function actualTime(time: Time): Exclude<Time, 'local'> {
  if (time !== 'local') return time
  const h = new Date().getHours()
  return h >= 5 && h < 10 ? 'morning' : h >= 10 && h < 16 ? 'day' : h >= 16 && h < 19 ? 'evening' : 'night'
}
export const asset = (path: string) => import.meta.env.BASE_URL + 'portfolio-v3/' + path
