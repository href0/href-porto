/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional Cloudflare Turnstile site key for the contact form. */
  readonly VITE_TURNSTILE_SITE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
