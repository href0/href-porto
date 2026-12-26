# Content notes (branch `claude/project-thread-rrr9tl`)

This branch starts from `redesign/portfolio-v3-almanac` and keeps its design
(4-season diorama, guild card, save slots, siege drill). What changed is the
copy, a few safety fixes, and one small new component. Read this before
editing copy again.

## 1. Internal details toned down

Government work is now described at the level of **problem, approach, result**.
Removed from the public site and the CV:

| Removed | Now reads |
|---|---|
| Internal framework name ("Lnest", `@lnest/*`, `@lnest-cli`) | "internal NestJS platform framework" |
| SSO Next Gen + RS256 JWKS verification flow | "token verification at the service edge" |
| Legacy weaknesses (shared database, synchronous in-memory retries, race conditions across pods) | the need itself: billing and transport growing apart, events delivered once and in order |
| Fine internals (fencing tokens, lease-based delivery, encrypted secrets, 15 s retry, 10 s drain, SELECT-only role) | retries, dead-letter handling, graceful shutdown, least-privilege read-only |

The quest id `lnest` became `platform-framework` (old `?quest=lnest` links fall
back to the first quest).

**To restore the original wording**, the untouched source is still on the
almanac branch:

```bash
git show origin/redesign/portfolio-v3-almanac:src/content.ts
git show origin/redesign/portfolio-v3-almanac:src/components/QuestBoardChapter.tsx
git show origin/redesign/portfolio-v3-almanac:src/components/StatusChapter.tsx
git show origin/redesign/portfolio-v3-almanac:scripts/build-cv.mjs
```

Public service names (INSW, SSm Pengangkut, Single Billing, PAB, MPN) stay,
because they are public government services.

## 2. Game flavour rules

The copy borrows the *mood* of Dota 2 (support play, wards, patch notes),
Ragnarok Online (novice, job change, party), Harvest Moon: Back to Nature
(seasons, morning routine, shipping bin) and Stronghold Crusader (granary,
supply lines, siege). Rules for anyone adding more:

- Write original lines. Never copy a real voice line, quote, dialogue,
  character name, place name, item name, logo, art or music.
- Game titles may be named only where they describe the owner's hobbies
  (`offDutyGames`).
- The old "Kafra Warp" quick jumper is now **Warp Scroll** (`WarpScroll.tsx`),
  because "Kafra" is a Ragnarok Online proper name.
- Professional first: every bark must still make sense to a recruiter who has
  never played these games.

Voice lines live in `src/content.ts` (`voiceLines`, `siegeLines`) and render in
`src/components/VoiceLine.tsx`, a dialogue box at the top of each chapter.
Toggling the siege drill swaps in a siege line.

## 3. Safety fixes

- `wrangler.jsonc` name is `href-porto-v3-almanac-preview`. The live Worker is
  `href-porto`; rename only when this version is approved to go live.
- `POST /api/contact` now rejects requests with no `Origin`, allows same-origin
  (any preview URL), `byhref.dev`, `www.byhref.dev` and localhost only.
- Optional per-IP rate limit: `CONTACT_RATE_LIMITER` binding in
  `wrangler.jsonc` (5 per 60 s). If the binding is missing the check is skipped.
- Optional Cloudflare Turnstile: set `VITE_TURNSTILE_SITE_KEY` at build time
  and the secret `TURNSTILE_SECRET_KEY` on the Worker. With neither set the
  form works as before. Set **both or neither**: a secret without the site key
  rejects every message.

## 4. Left for the owner to decide

- Phone number is still on the site and the CV (`profile.phone`).
- Figures to confirm or remove: "40+ template releases", ">= 90% test
  coverage", "6+ years" (CV summary).
- Whether the remaining INSW detail level is fine with the employer.
