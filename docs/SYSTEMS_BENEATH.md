# The Systems Beneath — Portfolio v3 design experiment

> Historical first-iteration rationale below. The current cozy art and complete Almanac data supersede the original asset and content choices; read [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md).

## Decision record (2026-12-27, Asia/Jakarta)

The owner compared Almanac, Guild Save and Beneath the Village and approved a selective synthesis, not a merge. The goal: a portfolio with a recognizable identity, not a typical developer landing page or a game UI. The production site and previous experiments must remain untouched.

- Base: `redesign/beneath-the-village` at `ac5732587d0b38bd8fa668b7656b3aa86068524d`. Retain its original village illustration, professional content, navigation anchors, public CV and deterministic inventory model.
- From `redesign/guild-save` (`ab492a27aaaeec887457d10dc3d7c88f2267c253`): compact identity, career records with save-slot rhythm. No locked menus or fake stats.
- From `redesign/portfolio-v3-almanac` (`3a10700e8881fc51133d3711fee67491171c7ba9`): season, atmosphere, architecture interaction. No replicated quests, siege, audio or command palette.
- Design reference: [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) README checked at main commit `6ee57c6a2942d0ab868b022229f5a20c306e9f9a`. Apply its checklist for contrast, focus, responsive widths, resilient labels and reduced motion; do not copy upstream code. Generator CLI was not run on this iteration; the custom village concept takes precedence over generic recommendations.

## Central metaphor

The surface is the part of the system people see; the granary and infrastructure beneath it are the engineering that keeps that experience running. The village is an original fictional educational world, not a recreation of Harvest Moon. Nostalgia is conveyed through pixel-scale weather, harvest cycles and the cutaway world, and the Dota support philosophy is conveyed through the existing personal note. Do not use protected game sprites, soundtrack, layout, lore or logos.

Two visitor paths share content: recruiters see name, role, current work, CV and plain-language links immediately; curious visitors choose the atlas, inspect the village and proceed to an engineering illustration or a real project record. No required interaction, splash, scrolling lock, score, artificial level, or duplicated sections.

## Interaction map

| Element | Behavior | Purpose |
| --- | --- | --- |
| World atlas | Four spatial markers and equivalent text controls select an entry; a stable reading panel links to the matching project or simulation | Connect scenery to real work, keyboard and touch alternative |
| Seasons | Spring petals, summer motes, autumn leaves, winter snow; palette and surface-only image treatment | Atmosphere independent of content and night setting |
| Day/night | Changes surface lighting; underground lighting remains visible | Separate from theme; preserve map topology |
| Motion | Explicit pause, persisted; system reduce overrides all animations | User control, no JS game loop |
| Last Sack | Three deterministic steps, animated paths, receipts, conflict/fix; replay and reset | Show stale write and guarded reservation distinction |
| Career log | All real positions visible, most recent marked current | RPG character history without hiding information |
| Skill tree | Select Services, Data, Delivery to see actual tools and related case; all-skills disclosure | Explain domain connections without fake skills or proficiency |
| Content | Native expandable project details, plain links and old deep links | Accessible direct path |
| Theme | Independent light/dark persisted separately from day/night | Reading comfort |

Initial season follows a stylized northern-hemisphere month mapping using Jakarta time; this is a fictional world, not Indonesian weather. The four atmospheres reuse the existing WebP with a clipped CSS color grade and lightweight particles. Winter is not a newly painted snow-covered scene. The image is the same geometry in every season; mobile shows the entire map rather than cropping landmarks. No external requests, audio, new asset generation or runtime dependency were added.

## Architecture and ownership

- `src/profile.json`, `src/content.ts`: source of professional facts unchanged; CV unchanged.
- `src/world.ts`: location metadata, season calendar, validated storage, enum types.
- `src/components/WorldAtlas.tsx`: single selection source for both controls and reading panel; CSS percentages are aligned to the 1536×1024 illustration.
- `src/components/LastSack.tsx`: step/mode presentation only; `src/market.ts` unchanged, no database or live system claims.
- `src/components/SkillTree.tsx`: domain mapping to existing projects.
- `src/index.css`: CSS tokens, world effects, responsive layout; native HTML buttons and links, aria-pressed, live updates, focus and reduced motion.
- `tests/world.mjs`, `tests/market.mjs`: deterministic unit tests, storage failures, geometry metadata and market invariants.

## QA and release gate

Run `npm ci`, `npm run lint`, `npm run build`, `node --experimental-strip-types --test tests/*.mjs`, `npx tsc -p tsconfig.worker.json --noEmit`. This experiment was built with existing installed dependencies from a sibling portfolio project (Vite 7.2.2), not a fresh lockfile install. The browser executable in this environment was missing, so cross-viewport render/interaction QA is still required; do not claim a verified visual audit or accessibility conformance. On a working browser, test 320, 375, 390, 768, 1024, 1440 px, all 8 theme/season combinations, reduced motion, keyboard focus order, deep links, both inventory scenarios, skill/atlas selection, persisted preferences and CV download. Verify that selection or theme changes do not scroll unexpectedly.

Preview only: `byhref-systems-preview` Worker; robots noindex preserved; no deploy command or production routes. Do not merge to main or deploy unless owner explicitly approves. Review public CV and professional claims with owner before publication (see FIELD_NOTES.md). Historical screenshots in VILLAGE.md describe the base, not the new design.

## Next improvements (only after visual review)

1. Verify art marker positions at phone sizes and real devices; tune text contrast and interaction states.
2. Ask owner whether to commission composition-matched seasonal art layers; do not add unrelated landscape art or a game engine.
3. Test with a recruiter: identify owner in 10 seconds, open one project and download CV without exploration; test a developer: explain stale read and correct guarded reservation.
4. Optional original, opt-in ambience only after user asks; never embed protected game soundtracks. Consider no audio as the default to preserve performance.
