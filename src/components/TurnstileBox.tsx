import { useEffect, useRef } from 'react'
import { TURNSTILE_SITE_KEY } from '../lib/turnstile'

type TurnstileApi = {
  render: (
    el: HTMLElement,
    options: {
      sitekey: string
      callback: (token: string) => void
      'expired-callback'?: () => void
      'error-callback'?: () => void
      theme?: 'auto' | 'light' | 'dark'
    },
  ) => string
  reset: (widgetId?: string) => void
  remove: (widgetId?: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'


function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve()
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`)
  return new Promise((resolve, reject) => {
    const script = existing ?? document.createElement('script')
    script.addEventListener('load', () => resolve(), { once: true })
    script.addEventListener('error', () => reject(new Error('turnstile load failed')), { once: true })
    if (!existing) {
      script.src = SCRIPT_SRC
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }
  })
}

type TurnstileBoxProps = {
  onToken: (token: string) => void
  /** Bump this number to reset the widget (e.g. after a successful send). */
  resetKey: number
}

/**
 * Cloudflare Turnstile human check, loaded only when VITE_TURNSTILE_SITE_KEY is set
 * and only once the Shipping Bin chapter is open, so the first screen stays light.
 */
export function TurnstileBox({ onToken, resetKey }: TurnstileBoxProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const widgetId = useRef<string | null>(null)
  const tokenCb = useRef(onToken)

  useEffect(() => {
    tokenCb.current = onToken
  }, [onToken])

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !ref.current) return
    let cancelled = false
    const el = ref.current
    loadScript()
      .then(() => {
        if (cancelled || !window.turnstile) return
        widgetId.current = window.turnstile.render(el, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: 'auto',
          callback: (token) => tokenCb.current(token),
          'expired-callback': () => tokenCb.current(''),
          'error-callback': () => tokenCb.current(''),
        })
      })
      .catch(() => tokenCb.current(''))
    return () => {
      cancelled = true
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current)
      widgetId.current = null
    }
  }, [])

  useEffect(() => {
    if (resetKey > 0 && widgetId.current && window.turnstile) {
      window.turnstile.reset(widgetId.current)
      tokenCb.current('')
    }
  }, [resetKey])

  if (!TURNSTILE_SITE_KEY) return null
  return <div ref={ref} className="min-h-[65px]" />
}
