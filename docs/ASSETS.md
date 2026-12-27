# Asset inventory and provenance

All new art and audio are original generative assets created for the v3.1 private prototype, copied into this repository for local serving. Do not use assets, music, recognizable melodies, characters, maps or proprietary UI from Harvest Moon, Dota, or other games. Internet availability does not imply copyright permission. Before commercial reuse, review relevant terms and the asset rights status.

## Visual art
- `public/portfolio-v3/seasons/{spring,summer,autumn,winter}.webp`: 768x512 each, exported from an original generated 2×2 sheet. A consistent countryside cottage, garden/orchard, river and mountains. Each season has distinct vegetation/weather. Generated with ImageGen; the original sheet was retained in the source session, not required at runtime.
- Refined seasonal update: `public/portfolio-v3/icons/{spring,summer,autumn,winter}/icon-{0..5}.webp` (24 transparent 240×240 WebP icons). Order: workshop, signpost/path, oak tree, journal, mailbox, greenhouse. Four original ImageGen 3×2 sheets coordinated with the original icon composition, sliced and encoded as WebP; spring blossoms, summer flowers/fruit, autumn leaves/pumpkins, winter snow. The older non-seasonal icons are retained as historical source assets, not used at runtime. Original landscape panels and audio remain unchanged.
- Visual regeneration guide: original cozy 16/32-bit pixel illustration, fixed composition, readable pixel clusters, restrained palette, no text, no recognizable game characters or copied game geometry. Generate coordinated variants together; check boundaries and composition after slicing. Do not substitute stock images or change one season's geography without reviewing the set.
- Existing `public/logo.png` is retained from previous portfolio.

## Audio
Four original instrumental 24-second cues generated using Sound. Converted to MP3 with 0.3-second fade-in and 0.8-second fade-out for gentle repetition; originals and private continuation state are **not** committed.
| File | Title | Direction |
| --- | --- | --- |
| spring.mp3 | Seeds of Curiosity | light piano, guitar, flute; 88 BPM brief |
| summer.mp3 | Under the Golden Sun | plucked guitar, marimba, light percussion; 105 BPM brief |
| autumn.mp3 | What We Have Built | fingerpicked guitar, clarinet; 78 BPM brief |
| winter.mp3 | A Quiet Tomorrow | felt piano, celesta, strings; 66 BPM brief |

Instrument/tempo are generation briefs, not measured analysis. Verified MP3 decoding and duration (~24.024 s), non-silent levels, and browser playback in Sites. Listening-based quality verification remains a release task. No music starts automatically; user controls play/pause and volume. For future audio, create original music, never download or reconstruct protected game soundtracks; preserve a muted default.

## Third-party fonts and attribution
- Fraunces: OFL notice `public/portfolio-v3/fonts/Fraunces-OFL.txt`.
- IBM Plex Sans: OFL notice `public/portfolio-v3/fonts/IBM-Plex-Sans-OFL.txt`.
- DM Mono: OFL notice `public/portfolio-v3/fonts/DM-Mono-OFL.txt`. Used instead of IBM Plex Mono in approved prototype.
- UI UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill credited as design-method reference. No upstream source code is included; review its current license before incorporating any code or dataset.
