# Content and assets — Art of Growing cozy edition

## Source of truth (2026-12-27, Asia/Jakarta)

The owner asked that this iteration **not reuse Beneath the Village assets** and that the richer profile, content and CV come from Almanac. The owner then clarified that the previous **The Art of Growing** cozy art was a better personal fit than the ornate architectural cutaway.

- Professional content: `redesign/portfolio-v3-almanac` at `3a10700e8881fc51133d3711fee67491171c7ba9`, source `src/content.ts` blob `ac18a7569115bd91b69086478a8704e4572b4635`. Imported into `src/content.ts` as the single professional data source (old simplified profile JSON removed). Includes 7 projects; problem, decisions, contributions, links, stack; 5 career records with highlights and conceptual workflows; 30 technologies across 5 groups with descriptions/synergies and related evidence; education; 3 working principles; 4 hobbies; public email channels and links. Preserve existing anchors. Treat all employer-related flows as conceptual, not live infrastructure.
- CV: the requested two-page ATS PDF from the same Almanac commit, exact blob `e55ffa82fbd8465df0de1e381bb91b8dd6ac242f`, kept byte-for-byte. The corresponding Almanac generator was also copied; do not regenerate casually, because the PDF snapshot is what the owner requested. Generator has separate content, so synchronize deliberately when career facts change.
- Almanac's CONTENT-NOTES.md flags 40+ template releases and >=90% coverage as figures requiring owner verification; they are generalized in the **web** copy, and the phone/WhatsApp are not repeated in the web UI. The supplied CV itself is unchanged (it contains the contact and metrics). Owner should verify the metrics, contact exposure, and employer publication permission before production. No new achievement is invented.

## Visual direction

Return to The Art of Growing: quiet stone cottage, orchard, garden, flowing river, mountain backdrop. The village atlas concept becomes the homestead atlas. The artwork is the actual original generated four-season set from the earlier Seasonal Pixel Editorial prototype, **not** the inherited Beneath image. All four compositions align in geography:
- `public/art-of-growing/spring.webp`: blossom meadow.
- `public/art-of-growing/summer.webp`: ripe fruit and green garden.
- `public/art-of-growing/autumn.webp`: golden leaves and harvest.
- `public/art-of-growing/winter.webp`: snow and warm windows.

These were originally generated with ImageGen for the user's byhref prototype, 768×512 WebP each. The actual artwork changes on season selection; only night and weather use CSS overlays. Four atlas markers now correspond to real visible landmarks: garden → inventory simulation, footpath → commerce, cottage → tooling, river → logistics/billing. The separate original cozy cellar illustration (ImageGen, 1536×1024 source, 960×640 WebP export) under the garden visually connects the surface to the simplified Last Sack engine.

A newly generated ornate village asset was considered then rejected in response to the owner's cozy art preference. The inherited `public/village.webp` and unused React artwork were removed, the favicon replaced with a bespoke geometric mark. Historical screenshots in the base docs remain history, not runtime assets. No external music or game art used. No new audio added.

## Interaction and QA

Project descriptions visible before opening, full records in native details; role summaries visible with expandable contributions, conceptual flow, and technology stack; skills connect to related projects/roles with actual source tags, no artificial proficiency score. Existing direct links and recruiter navigation retained. World is still optional, no game engine, no required play to access professional content. Ensure all seasons align marker positions, check desktop/mobile and keyboard on real browser. The skill controls and role history should not cause horizontal overflow at 320 px.
