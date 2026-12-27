# byhref portfolio — Art of Growing Refined

Read README.md and docs/REFINED.md, docs/DESIGN_SYSTEM.md, docs/ASSETS.md before major UI/UX changes. Historical CONCEPT/ARCHITECTURE/ROADMAP document v3.1; Refined supersedes conflicting details.

- Work on the requested development branch only. No main merge, production deploy, changes to the existing Worker or domain without approval.
- The Art of Growing is the design foundation: cozy original seasonal art, professional plain navigation, restrained meaningful motion, dense editorial content. Do not add a game engine or force world exploration.
- Almanac is source of professional facts. Keep src/content.ts canonical; no fabricated claims, metrics or publications. Maintain exact supplied PDF until approved review.
- Postbox sends via Cloudflare Worker /api/contact, not mailto. Preserve fixed sender allowlist, verified private destination, validation/rate limiting/honeypot and optional Turnstile. No real test emails or deployments without approval.
- Keep keyboard focus, responsive layout, independent theme/season, user-initiated audio and reduced motion. Use original assets/audio, respect OFL and do not reproduce game assets.
- UI UX Pro Max is a methodology, not a visual template or runtime dependency.
- Run npm test, lint, build, typecheck:worker; document unverified checks and any material design or technical decision.
