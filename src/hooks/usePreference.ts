import { useEffect, useState } from 'react'

/** Versioned, browser-local preferences; malformed values and blocked storage are safe. */
export function usePreference<T>(key: string, initial: T, validate: (value: unknown) => value is T) {
  const storageKey = 'byhref31-' + key
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw)
        if (validate(parsed)) return parsed
      }
    } catch { /* unavailable or old preference */ }
    return initial
  })
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(value)) } catch { /* private browsing */ }
  }, [storageKey, value])
  return [value, setValue] as const
}
export function oneOf<T extends string>(values: readonly T[]) {
  return (v: unknown): v is T => typeof v === 'string' && values.includes(v as T)
}
