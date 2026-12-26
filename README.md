# byhref — The Art of Growing

Personal portfolio of Hermansyah Efendi, Backend Developer in Jakarta, Indonesia. Portfolio v3.1 is a **Seasonal Pixel Editorial** redesign: professional engineering content, original cozy pixel landscapes, and lightweight seasonal atmosphere.

> This branch, `redesign/portfolio-v3.1`, is for review. Do not merge into `main`, deploy the production Worker, or change the custom domain without approval.

## Develop

Node.js 22.12+ (24 LTS recommended), npm. No new framework or game-engine dependencies.

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Read first

- [Concept & creative direction](docs/CONCEPT.md): why the design exists, narrative, references, section mapping.
- [Design system](docs/DESIGN_SYSTEM.md): palette, type, layout, seasonal behavior and UX.
- [Architecture](docs/ARCHITECTURE.md): components, content, browser state, audio, rendering, deployment.
- [Assets & attribution](docs/ASSETS.md): asset inventory, generation provenance, licenses and usage constraints.
- [Development roadmap & handoff](docs/ROADMAP.md): decisions, remaining QA and next steps.
- [Agent instructions](AGENTS.md): guardrails for continuing development.

## Content

`src/content.ts` remains the source of truth for factual profile, experience, technology and project contributions. No invented metrics, clients, endorsements or published articles. Diagram is conceptual; Field Notes are labeled journal previews. Confirm current employment, external URLs and résumé before production.

## Stack

React 19 · TypeScript · Vite · CSS · Canvas 2D · HTMLAudioElement. WebP art and MP3 tracks are local static assets. No backend service, external runtime assets, 3D or game engine is required.

## Deployment

`npm run build` creates `dist/` for Cloudflare Workers Static Assets. The branch config deliberately uses the **preview Worker name** `href-porto-v3-preview`. This change does not create or deploy a Worker. Use a separate preview environment for review; inspect the Cloudflare Git integration and intended production Worker/domain before any approved release. Do not run Wrangler deploy against the production account without explicit approval.

- Existing production: https://byhref.dev (unchanged).
- Design reference v3.0: https://byhref-systems-cartographer-v3.charmingalpaca130.chatgpt.site
- Approved direction v3.1 prototype: https://byhref-seasonal-pixel-v31.charmingalpaca130.chatgpt.site (private Sites prototype; repo version does not depend on this URL).
- Cloudflare docs: https://developers.cloudflare.com/workers/static-assets/

## Design methodology and references

The design builds on the earlier portfolio v2 audit and [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). Principles are applied manually to this prototype migration; no upstream code is vendored and the CLI was not rerun for this branch. See docs for the reasoning, UX checklist, and future upstream refresh procedure.

## Author

Hermansyah Efendi · [GitHub](https://github.com/href0) · [LinkedIn](https://www.linkedin.com/in/href0) · me@hrefdev.be
