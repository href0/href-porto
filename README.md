# byhref — The Art of Growing / Refined

Personal portfolio of Hermansyah Efendi, Backend Software Engineer, Jakarta. The owner preferred the original cozy Seasonal Pixel Editorial direction over a large interactive village. This branch returns to the original v3.1 art, typography, hero and atmosphere; it imports the richer Almanac professional content, original two-page CV, and functional Cloudflare Worker Postbox. See [decision record](docs/REFINED.md).

## Develop
Node 22.12+ (24 LTS recommended).

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
npm run typecheck:worker
```

Vite dev/preview serves frontend assets only; the form needs a Worker. The local Cloudflare runtime can simulate email bindings, but no real delivery was attempted in this branch.

## Content and design
- `src/content.ts`: canonical Almanac-derived factual project, experience, skill, education, contact and personal content. Do not fabricate accomplishments, numbers or articles.
- `public/cv-hermansyah-efendi.pdf`: exact Almanac ATS PDF; its matching generator is `scripts/build-cv.mjs`. Regenerate only after reviewing the duplicated CV-specific content.
- `src/seasonal.ts` and `src/hooks/useSeason.ts`: coordinated seasonal art, palette, icons, favicon and atmosphere; first visit automatically selects the current fictional season by Jakarta calendar, with a persistent manual override on every page.
- `src/routes.ts`: native hash page routing and legacy deep links. `src/App.tsx` retains original hero; each journal page is independent.
- `docs/REFINED.md`: decisions, architecture, copywriting, QA. [Original asset provenance](docs/ASSETS.md) and [design system](docs/DESIGN_SYSTEM.md) still apply.

## Postbox preview deployment (not performed)
The Worker is intentionally named **href-porto-growing-preview** so it cannot overwrite the existing `href-porto` production Worker merely by using its default configuration. The new Worker needs its own verified destination setup.
- Configure Email Routing / verified destination and the `SEND_EMAIL` binding for the preview Worker.
- Set Worker secret `CONTACT_DESTINATION_EMAIL` to the verified destination. Never put it in source control.
- Optional human check: set both build-time `VITE_TURNSTILE_SITE_KEY` and Worker secret `TURNSTILE_SECRET_KEY`.
- Rate-limit binding `CONTACT_RATE_LIMITER` configured with an isolated namespace; confirm no collisions in the account.
- A separate preview Worker will not inherit the existing production Worker settings. Existing Workers Builds integration may expect the production Worker name; do not force a deploy or change that integration. Coordinate the preview environment in the dashboard before publishing.
- See [Cloudflare email binding configuration](https://developers.cloudflare.com/workers/wrangler/configuration/#email-bindings) and [preview branch configuration](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/).

Production main, domain and existing Worker must remain unchanged without explicit approval. No indexing on this branch.
