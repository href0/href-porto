> Historical v3.1 baseline. See [Refined decision record](REFINED.md) for current navigation, content source, Postbox API and QA.

# Handoff & roadmap

## Current status
- Branch `redesign/portfolio-v3.1` from main at `615f9ef5f0e0d061f78cde76dd4ec1a3e760c53c`. Existing `redesign/portfolio-v3` branch intentionally untouched.
- User chose pixel/retro seasonal editorial over full 3D because this is a portfolio, not a game. User reviewed private Sites v3.1 and requested implementation on a separate branch with documentation.
- Implemented all approved core sections in React, reuse actual v2 content, four seasonal images, ambient Canvas 2D weather, time selection and optional audio, direct recruiter view, project filters/dialogs, technical skill graph, timeline, journal previews, and contact.
- Assets included in branch, not dependent on ChatGPT Sites. No new runtime dependencies.
- Local npm ci, TypeScript/Vite production build and ESLint completed. Desktop browser smoke test of React migration completed: winter scene and night/snow, audio play and Recruiter pause, route toggle, open-source filter and dialog, skill selection, timeline, dark theme, persisted season/theme and no autoplay after reload. No app console errors observed in the tested browser flow. Full responsive, keyboard and accessibility verification remains before release. Browserslist baseline data warning is pre-existing dependency housekeeping, not a build failure.
- No PR, merge, Cloudflare publish or domain edits. New preview Worker name only in branch config.

## Decisions to preserve
1. Function first: recruiter must see professional information without navigating a world.
2. Visual distinction via original landscapes and icons, not copied game assets or artwork.
3. Four season images and lightweight effects; no 3D, NPC, game-state engine, crop simulation, quests or invented achievements.
4. Music original and optional. No autoplay, no reconstruction/embedding of existing game soundtrack.
5. Maintain one canonical data source. Add or modify facts only after user confirmation or grounded evidence.
6. UI UX Pro Max is a design-method reference; do not install it as a runtime dependency. Prior audit is baseline, fresh CLI generation is a follow-up when needed.
7. Keep production main untouched until explicit approval.

## Prioritized next steps
| Priority | Work | Acceptance |
| --- | --- | --- |
| P0 | Complete responsive visual checks at 375/768/1024/1440px, portrait/landscape | No horizontal overflow, collisions, clipped titles or unreachable controls |
| P0 | Test all four seasons × light/dark, time options, weather, reduced motion and resume links | Correct palette/scene, every control keyboard-operable, preference fallback safe |
| P0 | Test audio + route transitions, ability to pause, session reload | No autoplay, no continuation into recruiter, correct soundtrack, volume stays consistent |
| P0 | Verify contact/links, project content and current experience against source | No invented information, correct public contacts, current dates/links confirmed |
| P1 | Check WCAG contrast and keyboard/dialog focus, track browser console errors | Fix verified AA failures, focus restored, no runtime errors |
| P1 | Test edge cases and automate Playwright interaction smoke tests in CI | Reproducible checks, test failures actionable before merge |
| P1 | Review performance (LCP, static asset caching, reduced-motion) and audio/visual quality | No asset failures, no needless loading, reasonable mobile experience |
| P1 | Refresh UI UX Pro Max on local dev agent and consolidate CSS with visual regression snapshots | Document upstream version/result; preserve chosen direction |
| P2 | Improve authentic project case studies, journal posts, and subtle pixel details | Only evidence-backed and user-approved updates |
| Release | Verify Cloudflare preview only, canonical/social metadata, target Worker branch/domain, review PR then explicit approval | Production remains unchanged until approved merge/deploy |

## Session handoff
Start by reading README, AGENTS.md, and the five docs in this directory. Use branch `redesign/portfolio-v3.1`, not main. Run npm ci, npm run dev, npm run lint, npm run build. Review working tree and git log before modifying. Treat the private Sites v3.1 as visual reference, not source-of-truth code. Inspect src/content.ts for real data. If user requests imagery or music, follow asset rules in ASSETS.md. Update docs with material decisions and verification results. Never silently promote to production.
