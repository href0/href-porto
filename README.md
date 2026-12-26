# byhref — Hermansyah Efendi (Portfolio v3)

Personal portfolio for **Hermansyah Efendi** (`byhref` · `https://byhref.dev`), a Backend Software Engineer based in Jakarta, Indonesia.

Portfolio v3 (**The 4-Season Engineer's Almanac & Realm**) pairs a handcrafted 2D pixel-art village above ground (4 WCAG-AA-verified seasons: Spring, Summer, Autumn, Winter/Dark) with an interactive underground backend pipeline and a 5-chapter engineering compendium (`Status`, `Quest Board`, `Job Tree & Patch Log`, `Rucksack & Synergy`, `Shipping Bin`).

## Development

Node.js 22.12+ (or 24+ LTS), npm.

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run build:cv   # regenerate public/cv-hermansyah-efendi.pdf via pdfmake
npm run preview
```

Type-check the Cloudflare Worker endpoint independently:

```bash
npx tsc -p tsconfig.worker.json --noEmit
```

## Architecture & Content

- `design-system/byhref/MASTER.md`: 4-season color tokens, typography, and `ui-ux-pro-max` accessibility baseline.
- `src/content.ts`: profile, case studies told as problem and approach (INSW ecosystem, internal platform framework, Next-Gen Air Transport, ERP/POS, E-Commerce, open-source proof), career patch log, stack lore, and chapter voice lines.
- `docs/CONTENT-NOTES.md`: what was toned down and how to restore it, game-flavour rules, safety settings, open decisions. Read before editing copy.
- `src/components/`: `AlmanacHud`, `SeasonDiorama`, `PixelSprites`, `CharacterSidebar`, 5 interactive chapter views, `VoiceLine` (chapter dialogue box), day/night + request tracer + playable siege inside `SeasonDiorama`, `TurnstileBox` (optional human check), and `WarpScroll` (`⌘K` / `Ctrl+K`).
- `src/lib/clock.ts`: Jakarta-time clock, day phase, and calendar season. `src/lib/sfx.ts`: opt-in synthesised sounds.
- `scripts/build-cv.mjs`: deterministic `pdfmake` generator for the 2-page Executive Monochrome ATS CV (`public/cv-hermansyah-efendi.pdf`).
- `worker/index.ts`: Cloudflare Worker handling `POST /api/contact` via native Cloudflare Email Routing (`send_email` binding) and falling back to Workers Static Assets (`env.ASSETS.fetch`) for all other requests.

All government and enterprise projects are presented as **sanitized architecture case studies** — no proprietary source code, internal endpoints, credentials, or production data are exposed.

## Deploy to Cloudflare Workers (preview: `href-porto-v3-almanac-preview`)

The Worker name is a preview name on purpose, so deploying this branch cannot replace the live `href-porto` site. Configured in `wrangler.jsonc` (`name: "href-porto-v3-almanac-preview"`, `main: "worker/index.ts"`, `assets: "./dist"`, `send_email` binding `SEND_EMAIL`). Security and immutable asset caching headers live in `public/_headers`.

### One-Time Cloudflare Setup for Direct Email (`POST /api/contact`)

1. Ensure **Cloudflare Email Routing** is active on `byhref.dev` and your target inbox is verified under **Email Routing → Destination Addresses**.
2. In Cloudflare Dashboard → Workers & Pages → `href-porto-v3-almanac-preview` → **Settings → Variables and Secrets**, add:
   - `CONTACT_DESTINATION_EMAIL`: your verified destination email address (never hardcoded in git).
   - Optional `TURNSTILE_SECRET_KEY` (secret), together with `VITE_TURNSTILE_SITE_KEY` at build time, to add a human check to the form.
   - The `CONTACT_RATE_LIMITER` binding (5 messages per IP per minute) is declared in `wrangler.jsonc`.
3. Deploy via GitHub integration (`npm run build` + `npx wrangler@4 deploy`) or test locally with `npm run build && npx wrangler@4 dev`.

## Contact

Hermansyah Efendi · [byhref.dev](https://byhref.dev) · [GitHub](https://github.com/href0) · [LinkedIn](https://www.linkedin.com/in/href0) · `hello@byhref.dev`
