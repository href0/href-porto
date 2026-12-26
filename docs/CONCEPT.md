# Guild Save: concept and decisions

## Idea
The portfolio is a guild member card beside a 1990s-style save file screen.
The owner, Hermansyah Efendi, is a backend developer whose work is mostly internal company systems, and who plays Dota 2, Ragnarok Online and Harvest Moon: Back to Nature (PS1). The design borrows the *feel* of those games, not their assets.

Approved by the owner on 2026-12-26 after a prototype (earlier directions tried and rejected: Patch Notes, a single-screen pixel "Server Farm", and the v3.1 seasonal editorial). The owner's own words: v3.1 still felt like a template; he wanted something not "gitu-gitu saja".

## Structure
- **Guild card (left, always visible):** name, class (role), guild (current company), quest (current project), base, since 2019, arms (main stack), Résumé / Mail / GitHub / LinkedIn. Turns over to show hobbies. On phones it sits on top and hides Quest and Since.
- **Save screen (right):** tabs Save files, Workshop, Codex, Mail.
  - Save files: one slot per `experience` record, newest first; the current role reads "Continue". Play time is computed from the real period.
  - Loaded slot: period, project, play time, highlights, a conceptual data flow, stack.
  - Workshop: open source `projects` (envx, Bun Hono Drizzle Starter) and the full stack list.
  - Codex: the data flows of the four development roles.
  - Mail: email (copy button), GitHub, LinkedIn, résumé.
- Keyboard: arrows choose slots and tabs, Enter loads (on the start screen it continues the newest save), Esc returns. Hash routes: `#saves`, `#slot-1`..`#slot-5`, `#workshop`, `#codex`, `#mail`.

## Rules to keep
1. Facts only from `src/content.ts`. `src/presentation.ts` adds looks (short names, icons, conceptual flows) and must not add claims.
2. No levels, EXP, stats, invented metrics, quests to complete or NPCs. "Quest" and "Arms" are labels only.
3. Nothing copied from any game or console: no maps, menus, sprites, logos, music or names. Icons are original 10 x 10 pixel drawings.
4. Light and instant: no canvas, no animation loop, panels change at once (one 140 ms fade, off under reduced motion). The owner rejected a heavier version for lag.
5. A recruiter reaches role, résumé and contact on the first screen without playing anything.

## Not done yet
- Not checked in a real browser (only lint, build and a DOM test). Check 375 / 768 / 1440 px, keyboard focus, contrast.
- Canonical URL and OG image; release is the owner's decision. `wrangler.jsonc` uses a preview Worker name so production is not overwritten.
- Browserslist data is old (`npx update-browserslist-db@latest`), pre-existing.
