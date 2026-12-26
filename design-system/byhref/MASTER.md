# Design System Master: byhref — The 4-Season Engineer's Almanac & Realm

> **Direction:** Anti-Mainstream 16-bit/PS1-Inspired Tactile RPG Almanac & Living Pixel Realm (`E-Ink / Paper` + `Nature Distilled` + `Pixel Art Accents` + `Tactile Digital`)
> **Owner:** Hermansyah Efendi (`byhref` · `https://byhref.dev`)
> **Cultural & Technical DNA:** Backend Software Engineering × Stronghold Crusader (Supply Chains, Siege Defense & Backpressure, Scribe Ledger) × Harvest Moon: Back to Nature (4 Seasons, Living Village, Rucksack, Shipping Bin) × Ragnarok Online (Character Sheet, Job Tree, Item Lore, Warp Scroll) × Dota 2 (Pos-5 Support Mindset, Patch Notes, Synergy)

---

## 1. Anti-Mainstream Architecture (No Generic Scrolling Template)

1. **Above Ground / Below Ground Metaphor** — A handcrafted 2D pixel-art village diorama (`shape-rendering="crispEdges"`) shifts visually across all **4 Seasons** above ground, while an unseen **Backend Infrastructure Pipeline** (`API → RabbitMQ → Redis → PostgreSQL`) flows underneath keeping the realm alive.
2. **App-Like Compendium Shell** — Persistent Character Sheet (left) + 5-Chapter Interactive Compendium (right) + clickable Pixel Diorama Landmarks (top) + Handheld Console Dock on mobile (`375px`). Zero repetitive SaaS hero-card-accordion scrolling.
3. **100% Original 2D Pixel Art** — All sprites, emblems, seasonal scenery, and underground schematics are handcrafted inline SVG pixel art (`crispEdges`) with zero third-party copyrighted assets and zero external image bloat.

---

## 2. Four-Season Semantic Color System (WCAG AA Verified)

Every season meets `>= 4.5:1` contrast across all body, secondary, muted, accent, and button pairs:

| Season | Mood | Canvas / Surface / Inset | Ink / Muted | Accent / Accent 2 | Min Text Ratio |
|---|---|---|---|---|---|
| **Spring** *(Default)* | Blossom Meadow & Warm Almanac | `#F2ECE0` / `#FCF8EF` / `#E7DEC9` | `#211B15` / `#5E5042` | `#246338` / `#A33B53` | `5.38:1` |
| **Summer** | Sunlit Coastal Harbor & Linen | `#EBF2F5` / `#FAFDFF` / `#DCE7ED` | `#132229` / `#465F6D` | `#165783` / `#9C4A0A` | `5.35:1` |
| **Autumn** | Harvest Parchment & RO Tavern | `#F1E5D6` / `#FBF4E9` / `#E4D2BC` | `#261810` / `#664A37` | `#9A3914` / `#7E5109` | `4.80:1` |
| **Winter** *(Dark)* | Night Raid Obsidian & Snowlight | `#10141D` / `#181F2C` / `#212A3B` | `#EFF4FA` / `#92A3BC` | `#60A5FA` / `#FBBF24` | `5.61:1` |

---

## 3. Typography System (`ui-ux-pro-max` Retro-Editorial Balance)

- **Pixel HUD Accents (`font-pixel`)**: `Silkscreen`, `JetBrains Mono`, monospace — used **strictly** for compact HUD tags, chapter badges, season pills, quest ranks, and level markers (`>= 12px`). Never used for long paragraphs.
- **Editorial Body & Headings (`font-sans`)**: `IBM Plex Sans`, `Inter`, sans-serif — crisp, warm technical readability (`16px` base, `1.6` line-height).
- **Specs, Patch Versions & Code (`font-mono`)**: `JetBrains Mono`, monospace — tabular dates, endpoints, CLI commands, item counts (`>= 12px`).

---

## 4. Accessibility & Interaction Contract

- Visible 2px focus ring (`:focus-visible`) on every interactive element, map landmark, inventory slot, and warp dialog control.
- Full keyboard navigation: `1`–`5` switch Compendium chapters (inactive when focus is in an input), `↑`/`↓`/`Enter`/`Esc` navigate Save Slots in Guild Hall, `⌘K` / `Ctrl+K` opens **Warp Scroll** quick jumper.
- Interactive enhancements stay strictly zero-lag (CSS GPU-composited animations + inline SVG + React state, zero canvas loop), recruiter-first (front of 3D flippable Guild Card exposes role, CV & contact immediately), and optional 8-bit Web Audio SFX defaults to OFF.
- Touch targets `>= 44×44px` on all tabs, season switches, buttons, and mobile handheld dock items.
- `@media (prefers-reduced-motion: reduce)` immediately disables seasonal particles, diorama motion, 3D card flip transitions, blueprint dashes, and pipeline packet animations.

---

## 5. Voice & Copy

- Professional but warm: first person, plain verbs, short sentences. A recruiter who never played these games must still understand every line.
- Game nods carry the *mood* only (support play, job changes, morning farm routine, castle supply lines). All lines are original; no real voice lines, character, place or item names. See `docs/CONTENT-NOTES.md`.
- Each chapter opens with a `VoiceLine` dialogue box (static text, no typewriter loop, `aria-live="polite"`).
