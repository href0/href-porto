# Design system

## Style direction
Editorial developer portfolio with detail from original retro pixel art. High contrast, strong typography, warm paper and green tones, asymmetrical hero text, full-width panoramic scene, restrained borders and small illustrations on relevant section headers. Do not turn the entire site into pixel typography or emulate a game menu.

## Tokens
CSS custom properties in `src/index.css`, values derived from the approved v3.1 prototype.

| Season | Paper | Panel | Accent | Mood |
| --- | --- | --- | --- | --- |
| Spring | #FAF8EE | #F0F1E3 | #4A733C | Learning & growth |
| Summer | #FBF6E4 | #F1ECD6 | #84601D | Building |
| Autumn | #F9EEE0 | #EEE0CB | #98512E | Craft & reflection |
| Winter | #EEF3EF | #E2EAE7 | #416681 | Preparation |

Light ink #273D2D, muted #566853. Dark palette uses season-specific near-black tones, cream ink #F3EEDC and lighter accents. **Theme and season are independent:** theme controls interface readability; time of day modifies landscape only. Re-test all eight season/theme combinations for contrast; target WCAG AA (not yet a formal conformance claim).

## Typography
- Fraunces (display/title, italic accent), IBM Plex Sans (UI/body), DM Mono (technical labels). Local font files, OFL notices in `public/portfolio-v3/fonts`.
- Body 16–19px, labels usually ≥14px (technical metadata may be 12–13px), fluid editorial titles. Avoid pixel fonts for long content.
- Keep links and buttons recognizable; keyboard focus visible, minimum target size 44px where practical. Honor system reduced-motion and explicit user toggle.

## Season and atmosphere
| Season | Art | Ambient effect | Original music |
| --- | --- | --- | --- |
| Spring | Blossoming orchard and lush green countryside | Pink petals | Seeds of Curiosity |
| Summer | Sunny green fields | Floating light motes | Under the Golden Sun |
| Autumn | Golden trees and fields | Falling amber leaves | What We Have Built |
| Winter | Snow-covered cottage and landscape | Falling snow | A Quiet Tomorrow |

Same geographical composition, same cottage, river, path, mountains. Four independently exported WebP panels. Time settings Morning / Day / Evening / Night / Local time affect CSS lighting, not the UI theme; this is intentionally a low-cost lighting approximation, not separate day/night artwork. Weather Seasonal / Clear / Rain / Snow can override particle style. A season update changes all page palettes, Home and About landscapes, labels, all six icon types, seasonal particle defaults and soundtrack. Theme is an independent preference (4 seasons × 2 themes). Header season selector is available on every route; Home offers the same global selection. Auto follows the fictional four-season calendar using Jakarta time: Mar–May spring, Jun–Aug summer, Sep–Nov autumn, Dec–Feb winter. Explicit manual selections persist until Auto is chosen. It is not a weather feed or a representation of tropical Indonesian climate. Audio defaults to OFF and requires a user action; changing route to Recruiter stops music. Animation is optional; user controls volume; clips are short repeating cues, not gapless dynamic music.
Pixel icons: greenhouse (projects), signpost (experience), oak tree (skills), workshop (open source), journal, mailbox. Images use empty alt text when adjacent headings already communicate their purpose.

## Layout and interaction
Max content width 1320px; desktop 48px side margins. At 800px switch hero, experience and skills to single columns; 500px tighten spacing and format season buttons into two columns (including Auto). Maintain readable headings, no clipped content or sideways scroll; mobile QA pending. Prefer normal section anchors, native controls, semantic HTML, dialogs, and clear status messages. No scroll-jacking. Reduce animations under prefers-reduced-motion; canvas persists only while enabled and visible document. Avoid decorative badges, arbitrary indicators, and filler.

## UI UX Pro Max reference
Upstream: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
Prior audit used Scroll-Triggered Storytelling and editorial engineering inspired by selected upstream recommendations (not raw brutalism). For this version, apply product/portfolio pattern, restrained palette, typographic hierarchy, responsive layouts, native controls, contrast, focus, motion preferences, and clear CTA. The current iteration inherits the earlier output and manually applies its README checklist; it does not copy or vendor code, and the CLI was not rerun. Before material changes, read the current upstream README/SKILL and rerun the official design-system workflow; document version/output/decisions and resist blindly overriding the chosen creative identity. Do not introduce upstream dependencies in the browser simply for the design process.

## Refined edition

Keep the original hero, palette, artwork and type. Full professional content is now split into hash-routed pages with compact editorial project rows and timeline details. Page transitions are short and reduced-motion-aware; contact is a native form with clear labels, validation, retained draft and real Worker dispatch status. See [Refined](REFINED.md).

## Seasonal favicon
Caprasimo lowercase h in cream (#f7efdb) on a rounded square, with small seasonal emblem aligned at lower right. Spring: green #36563d / sprout #bfe58e; summer: gold-brown #65532a / sun #f3d16c; autumn: brown #75472f / leaf #eca06b; winter: blue #304d60 / ice crystal #b6d9f3. Keep the letter silhouette and position identical; the emblem must read as a compact accent when small. This is not a site-wide font or logo replacement. Neutral h-dot PNG at stable /favicon.png remains the HTML fallback. See ASSETS.md.
