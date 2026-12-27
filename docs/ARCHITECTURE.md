> Historical v3.1 baseline. See [Refined decision record](REFINED.md) for current navigation, content source, Postbox API and QA.

# Architecture & implementation

## Scope
Client-only React 19, TypeScript and Vite, deployable as Cloudflare static assets. Ported from the reviewed buildless Sites prototype to native React state/components. Keep existing dependencies and `src/content.ts` unchanged. No APIs, accounts, backend, database, Three.js, game engine, or e-commerce. Do not expose proprietary implementation details.

## Source map
```
src/
  App.tsx                         # Shell, profile, routes, theme, about, contact, selected project
  content.ts                      # Canonical factual data (from v2)
  seasonal.ts                     # Typed seasons/time/weather, asset paths
  components/
    Atmosphere.tsx                # Scene, season tabs, time/weather/settings, audio
    ParticleCanvas.tsx            # Decorative Canvas 2D, resize/visibility lifecycle
    PortfolioSections.tsx         # Projects, experience, skills, workshop, journal, dialog
  hooks/usePreference.ts          # Validated versioned localStorage
  index.css                        # Semantic layout, tokens, seasonal overrides
  main.tsx                         # Existing React entry point
public/
  portfolio-v3/
    seasons/                       # spring/summer/autumn/winter WebP
    icons/                         # 6 themed illustrations
    music/                         # Four original MP3 cues
    fonts/                         # Fonts + OFL notices
  logo.png, _headers              # Existing branding and static headers
docs/                              # Design intent, assets, roadmap and decisions
```

## Data and behavior
- `content.ts` supplies immutable professional claims, profile links, dates, stack. Every project or experience change must be evidenced and reviewed. No percentages for skill proficiency.
- App uses typed theme/season/route state. Root data attributes drive CSS variables. Atmosphere manages time, weather, motion, volume. Browser storage namespace `byhref31-*` uses validated JSON and safely falls back when unavailable. No synchronized tracking or PII stored.
- Local time uses visitor browser clock; not real-world season prediction. Manual season selection is intentional for visitors in tropical climates.
- Canvas draws a bounded particle count (maximum 90), resizes with ResizeObserver, cancels RAF on unmount, hides when inactive, and pauses if document hidden. Native UI remains usable with animation off.
- Audio is an HTMLAudioElement, preload=none, loop, user-initiated; switching season replaces source. Volume persists; playing state never persists. Browser restrictions handled with status message. No auto playback after reload or returning from Recruiter.
- Dialog uses native HTML dialog and React state, no injected HTML. Project data links use noopener/noreferrer. Contact opens mailto and supports copy with fallback. No outgoing emails from the site.
- Skills graph uses a labeled button layout and decorative canvas connections, not percent scores. Diagrams are conceptual, not internal production topology.
- Static assets are served locally from `public/portfolio-v3`; paths use Vite BASE_URL in components. CSS font paths assume root-base deployment, as current Cloudflare config does.

## Build/preview
```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```
Production build is static. Do not commit dist, node_modules, local credentials, Sound continuation files or Sites archives. Preview Worker name in wrangler.jsonc is `href-porto-v3-preview` to avoid accidental production overwrite. There was no deploy; production branch/main and byhref.dev unchanged. Confirm Worker Git integration settings before future cutover. Existing root logo and headers retained. SEO title updated, canonical URL and OG image are release checklist (do not mark prototype as production).

## Boundaries and technical debt
React behavior is a direct migration, not a 1:1 imperative script. The visual stylesheet retains prototype layout rules with seasonal overrides; consolidate tokens / remove dead selectors in a later controlled refactor, with visual comparison. Add interaction tests before larger refactors. Audio cues are not gapless and design uses CSS overlays instead of new time-of-day renders. No external runtime network assets. Asset total ~3 MB; optimize only with visual/audio comparison. No dependency update performed.
