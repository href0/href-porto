import { useEffect, useState } from 'react'
import { resolveSeason, seasonChoices, type SeasonChoice } from '../seasonal'
import { usePreference, oneOf } from './usePreference'

// Do not inherit the old "season" preference: it was automatically populated
// with spring, so it cannot distinguish default from intentional user choice.
export function useSeason() {
  const [choice, setChoice] = usePreference<SeasonChoice>('season-choice', 'auto', oneOf(seasonChoices))
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    if (choice !== 'auto') return
    const sync = () => setNow(new Date())
    sync()
    const timer = window.setInterval(sync, 60_000)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('focus', sync)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('focus', sync)
    }
  }, [choice])
  // Switching back to Auto resolves current date immediately, no stale manual month.
  function select(next: SeasonChoice) {
    setNow(new Date())
    setChoice(next)
  }
  return { season: resolveSeason(choice, now), choice, select }
}
