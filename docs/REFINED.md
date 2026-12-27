# The Art of Growing — Refined Edition

## 2026-12-27 / Decision

The owner preferred the original Seasonal Pixel Editorial look over the more complex Beneath the Village / The Systems Beneath experiments. Keep the initial Art of Growing art and compositional identity as the primary design. Avoid large empty sections, redundant badges, game menus, quest systems and a mandatory engineering simulation. This is a portfolio, not a game.

Base: `redesign/portfolio-v3.1` commit `6e18ad38ab603e79ef38a2190901b6d2c57d50bd`. Do not merge in later visual experiments. Preserve original ImageGen-generated four-season cozy cottage, illustrated section icons, local OFL fonts and previously generated original optional music. The sound remains opt-in and stops when leaving Home. No copyrighted game art or audio.

Data and contact source: `redesign/portfolio-v3-almanac` commit `3a10700e8881fc51133d3711fee67491171c7ba9`. Seven complete project case studies (problem, approach, contributions, technology, public links where available), five roles with highlights and conceptual flows, 30 technology records in five groups, education, four hobbies, four contact channels. Source roles and dates are not changed. Exact CV blob `e55ffa82fbd8465df0de1e381bb91b8dd6ac242f` (2 pages) and matching generator. Unverified quantitative coverage/release counts previously flagged by Almanac CONTENT-NOTES are generalized in web copy, not asserted; exact CV remains unchanged and contains original contact/claims. Phone and WhatsApp not repeated on web UI. Review CV and remaining employer descriptions before production.

Copywriting: original headline "Good things grow with time." The Garden / Projects, Journey / Experience, Skill Tree / Toolkit, Field Notes / Journal, Beyond the Code / About, Postbox / Contact. Primary navigation uses plain labels. Gentle gardening language is limited to headings and short personal principles. Case studies are factual and professional; no invented testimonials, ranks, levels, stats, client logos, internal topology, or publication claims. Journal entries are brief notes linking to actual cases.

## Experience and implementation

- Home preserves the original editorial hero and panorama; compact current role and selected work below. Atmosphere controls, independent theme, four seasons, local-time option, ambient canvas and opt-in original audio.
- Native hash route pages for Projects (all cases, category filter, dedicated case detail), Experience (all roles accessible via timeline), Skills (selectable groups and technology with source-based project and career links), Journal, About, Contact. Recruiter overview gives CV, role history and project access immediately; no required atmosphere interaction. Hash routes survive refresh/back and map old v3 and Almanac links including `?quest=`, `?job=`, `?tab=`. No third-party router.
- Motion: short CSS entry on page change and per-record detail, seasonal image transition, original weather loop only on Home, OS reduced-motion override. No scroll-jacking. Page focus is moved to title for route changes; career selection preserves focus and does not force top scroll.
- Density: remove oversized full-page sections; project records in editorial rows instead of repeated generic card pile. Desktop uses two columns for related content only, mobile stacks. Keep title wrapping, 44px control targets, form labels/error/status and normal links.
- UI UX Pro Max upstream README reviewed at `6ee57c6a2942d0ab868b022229f5a20c306e9f9a`: focus, contrast, responsive text, reduced motion and form validation/draft retention checklist. Generator not rerun, no source vendored; maintain bespoke visual direction.

## Postbox

Almanac `worker/index.ts` at `86c668306b134224346be38feffce8e4558450cc` supplied the Cloudflare Email Routing MIME delivery pattern. UI uses `POST /api/contact` with channel/name/replyTo/subject/message/honeypot/optional Turnstile token. On success, clear draft and display confirmation only after API success; on validation, network or delivery failure, retain fields, show errors, allow retry. Do not use mailto. The channel selects only an allowlisted sender. Destination is the private Worker secret `CONTACT_DESTINATION_EMAIL`; reply-to is visitor-supplied and validated, never a sender. No database or email credentials stored in frontend or source.

Worker splits original logic into `worker/contact.ts` (testable handler with injected dispatch) and Cloudflare adapter `worker/index.ts` using `new EmailMessage` + `SEND_EMAIL.send`. Keep the source endpoint contract and four sender addresses. Same-origin required; body streamed with a byte ceiling; JSON object validation; fixed recipient and sender allowlist; header newline stripping/MIME encoding; bot honeypot, 5/IP/60s rate-limit binding; optional Turnstile verification. Rate-limiter errors return an unavailable response; no success reported if send fails. Origin testing is not bot authentication. If binding or secret is missing, return explicit 503 (draft stays in form). Do not log personal message contents. Optional Turnstile script loads only on Contact and only when site key configured; reset after attempt, never ship secret to client.

## Verification and release boundary

- Test mocked sends for all four channels, MIME reply-to, origin/method validation, body/field validation, honeypot, rate limiting, unconfigured worker, failed send, optional Turnstile token, and prototype-like channel names. Route and content consistency tests check source counts, links and legacy aliases. No real email was sent by tests.
- Commands: `npm ci`, `npm test`, `npm run lint`, `npm run build`, `npm run typecheck:worker`. Exact Almanac package lock includes pdfmake; current environment builds with existing sibling dependency install (not fresh npm ci). Existing browser executable missing, so screenshot/responsive and actual contact interaction QA remain open.
- Use a Cloudflare preview Worker named `href-porto-growing-preview`; no production Worker name, no custom domain routes, no deploy. Existing Worker that has successfully sent mail is not altered. A new preview must have its own verified Email Routing sender/destination binding and secret; if using Workers Builds, confirm intended preview configuration and production branch in dashboard. Existing integration may require matching Worker name, so do not blindly run manual deployment. Browser or Vite-only local server cannot actually deliver emails via this Worker.
- Before production, visually inspect 320/375/768/1024/1440px; all season/theme combinations, reduced motion, keyboard, page back/refresh and direct project/role links; real device/Safari, Turnstile enabled and disabled, actual test delivery to owner's verified inbox on an approved preview, CV review, content permission. Do not claim live delivery or accessibility certification without testing.

## Continuing

Preserve simplicity: no return to atlas hotspots, oversized underground scene, artificial RPG data, or large repeated section padding. Ask before adding new game systems, or deploying to any Cloudflare environment. Maintain original art and a single data source. Historical docs describe the earlier v3.1 unless explicitly updated.

## Owner-confirmed personal preferences

Dota 2 role is **Carry (Position 1)**, primarily Turbo now because ranked no longer fits the owner’s schedule. Favorite heroes: Drow Ranger (Traxex), Jakiro, Juggernaut. The previous Almanac Position 5 copy is superseded by this direct owner clarification; do not restore it from earlier branches. Off-duty game order: Dota 2 → Ragnarok Online → Harvest Moon: Back to Nature → Stronghold Crusader. Keep the carry philosophy about patient foundations, growth and timing rather than support role; personal game names are text references only. No new game art or music. Professional facts and exact CV remain unchanged.
