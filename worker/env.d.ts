import type { EmailMessage } from 'cloudflare:email'

export interface SendEmailBinding {
  send(message: EmailMessage): Promise<void>
}

export interface AssetsFetcher {
  fetch(request: Request | string): Promise<Response>
}

/** Workers Rate Limiting binding (`ratelimits` in wrangler.jsonc). */
export interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>
}

export interface WorkerEnv {
  ASSETS: AssetsFetcher
  SEND_EMAIL?: SendEmailBinding
  CONTACT_DESTINATION_EMAIL?: string
  /** Optional: per-IP limit on POST /api/contact. Skipped when the binding is absent. */
  CONTACT_RATE_LIMITER?: RateLimitBinding
  /** Optional: Cloudflare Turnstile secret. When set, every contact request needs a valid token. */
  TURNSTILE_SECRET_KEY?: string
}
