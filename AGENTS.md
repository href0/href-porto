# byhref portfolio — agent working instructions

Read README.md and docs/CONCEPT.md, docs/DESIGN_SYSTEM.md, docs/ARCHITECTURE.md, docs/ASSETS.md, and docs/ROADMAP.md before major UI/UX work. Follow the approved Seasonal Pixel Editorial (The Art of Growing) direction. Keep professional usability first.

- Work on the explicitly chosen development branch; do not merge to main or deploy production without user approval.
- Preserve accurate profile/project/experience content in src/content.ts. No fabricated claims, percentages or article publication.
- Maintain modular React+TypeScript+Vite; prefer simple CSS and Canvas 2D. No unnecessary 3D/game engine or runtime dependencies.
- Preserve seasonal visual consistency, accessible controls, independent dark/light theme, opt-in audio, reduced-motion support, responsive layout and direct recruiter navigation.
- Use original assets/audio. Retain OFL font notices; do not recreate protected game content or embed protected soundtrack material.
- Use UI UX Pro Max as design guidance, checking current upstream when making major new design choices; record version and decisions. Don't vendor upstream code without reviewing licensing.
- Run npm run lint and npm run build on changes. Test the affected interactions and mobile layout where possible. Report any unverified checks.
- Record material changes, constraints and follow-up items in docs so another agent can continue without relying on chat history.
