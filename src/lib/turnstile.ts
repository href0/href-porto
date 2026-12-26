/** Turnstile site key from the build env. Empty means the human check is off. */
export const TURNSTILE_SITE_KEY: string = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''
