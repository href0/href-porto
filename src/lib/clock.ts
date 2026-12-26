import { useEffect, useState } from 'react'
import type { SeasonId } from '../content'

/** The village runs on Jakarta time, wherever the visitor is. */
const WIB_TZ = 'Asia/Jakarta'

export type DayPhase = 'dawn' | 'day' | 'dusk' | 'night'

function wibParts(now: Date): { hour: number; minute: number; month: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: WIB_TZ,
    hour: '2-digit',
    minute: '2-digit',
    month: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? '0')
  return { hour: get('hour'), minute: get('minute'), month: get('month') }
}

export function phaseForHour(hour: number): DayPhase {
  if (hour >= 5 && hour < 7) return 'dawn'
  if (hour >= 7 && hour < 17) return 'day'
  if (hour >= 17 && hour < 19) return 'dusk'
  return 'night'
}

/**
 * Calendar season for the four-season diorama (meteorological, northern
 * calendar): Mar–May spring, Jun–Aug summer, Sep–Nov autumn, Dec–Feb winter.
 * Jakarta itself has a wet and a dry season; the diorama follows the
 * Harvest Moon style calendar instead.
 */
export function seasonForMonth(month: number): SeasonId {
  if (month >= 3 && month <= 5) return 'spring'
  if (month >= 6 && month <= 8) return 'summer'
  if (month >= 9 && month <= 11) return 'autumn'
  return 'winter'
}

export function currentWibSeason(now = new Date()): SeasonId {
  try {
    return seasonForMonth(wibParts(now).month)
  } catch {
    return seasonForMonth(now.getMonth() + 1)
  }
}

export type WibClock = { phase: DayPhase; label: string }

function readClock(): WibClock {
  try {
    const { hour, minute } = wibParts(new Date())
    const hh = String(hour).padStart(2, '0')
    const mm = String(minute).padStart(2, '0')
    return { phase: phaseForHour(hour), label: `${hh}:${mm}` }
  } catch {
    return { phase: 'day', label: '' }
  }
}

/** WIB clock that updates once a minute. One timer, no animation frame loop. */
export function useWibClock(): WibClock {
  const [clock, setClock] = useState<WibClock>(readClock)
  useEffect(() => {
    const timer = window.setInterval(() => setClock(readClock()), 60_000)
    return () => window.clearInterval(timer)
  }, [])
  return clock
}
