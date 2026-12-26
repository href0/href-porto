# href. — Hermansyah Efendi

Personal portfolio for a backend developer based in Jakarta. The v2 design prioritizes engineering work, project ownership, experience, and actionable links.

## Development

Node.js 22.12+ (or 24 LTS), npm.

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Content and design

This branch (`redesign/guild-save`) replaces the v2 interface with **Guild Save**: a guild member card beside a save file screen. Read `docs/CONCEPT.md` before changing it.

- `src/content.ts`: the only source of facts (profile, experience, projects, stack). Unchanged from v2.
- `src/presentation.ts`: how each record is shown (short name, pixel icon, conceptual data flow, play time). No new claims.
- `src/slots.ts`: joins experience records with their looks.
- `src/App.tsx`: tabs, hash routes and keyboard handling.
- `src/components/`: `GuildCard`, `Views` (save files, loaded slot, workshop, codex, mail), `Flow`, `Pixel`, `Chips`.
- `src/index.css`: plain CSS tokens and layout. Fonts are self-hosted through `@fontsource` (Cinzel, VT323, IBM Plex Sans, all OFL).

Project flows are conceptual, not production topology. No proprietary source code, live telemetry or unverified metrics are shown. No email is sent from the site.

## Deploy to Cloudflare Workers

This portfolio is static. Workers Static Assets can serve the built Vite output without a custom Worker script. The configuration in `wrangler.jsonc` uses a **separate Worker name** (`href-porto-guild-save-preview` on this branch) for safe review, and serves `dist/`. Security and hashed asset caching headers are in `public/_headers`.

### Local CLI

```bash
npm ci
npm run build
npx wrangler@4 login
npx wrangler@4 deploy
```

Run `npx wrangler@4 dev` after the build to test with Wrangler locally.

### Git integration (recommended)

1. In the Cloudflare dashboard, open Workers & Pages, create a Worker and connect your GitHub account/repository.
2. Select this repository and the v2 branch for initial review. Keep the existing production Worker and domain unchanged.
3. Set build command to `npm run build` and deploy command to `npx wrangler@4 deploy`. Use the repository root as the build directory.
4. Verify the generated `workers.dev` URL. After review, set the intended production branch and add the custom domain (e.g. `hrefdev.be`) in Settings → Domains & Routes. If the domain is already attached to a service, plan the cutover before changing it.
5. Before public production release, update the canonical/social URL metadata in `index.html` to the confirmed production domain.

Cloudflare reference: https://developers.cloudflare.com/workers/static-assets/

## Author

Hermansyah Efendi · [GitHub](https://github.com/href0) · [LinkedIn](https://www.linkedin.com/in/href0) · me@hrefdev.be
