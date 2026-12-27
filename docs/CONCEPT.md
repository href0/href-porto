> Historical v3.1 baseline. See [Refined decision record](REFINED.md) for current navigation, content source, Postbox API and QA.

# Creative brief — Seasonal Pixel Editorial

## Context & evolution
- Brand: **byhref**, the personal brand and portfolio of Hermansyah Efendi (backend developer, Jakarta; hobbies include Dota and Harvest Moon: Back to Nature).
- v2: functional engineering-focused graphite/lime redesign. Audit found weak brand identity, repetitive layout, generic hero, small diagram labels, contributions less prominent, monolithic UI and deployment naming ambiguity.
- v3.0: The Systems Cartographer, editorial engineering with an interactive atlas, olive/parchment palette, exploration and network metaphors.
- v3.1: **The Art of Growing**, a deliberate simplification after reviewing both a 3D world and a 2D proposal. The owner preferred retro/pixel rather than expensive 3D or game development, because the actual product is a portfolio.
- Reference prototypes: [Cartographer](https://byhref-systems-cartographer-v3.charmingalpaca130.chatgpt.site) and [Seasonal Pixel Editorial](https://byhref-seasonal-pixel-v31.charmingalpaca130.chatgpt.site). The latter was judged better and is the approved direction for the development branch. Sites prototypes are private and not production dependencies.
- Starting commit of branch: `615f9ef5f0e0d061f78cde76dd4ec1a3e760c53c` (main, v2).

## Intent
A visitor remembers the person behind the code: warmth, curiosity, careful engineering, and continuous growth. Keep the editorial and authoritative recruiter experience, with a nostalgic countryside atmosphere as a signature rather than a gimmick.

Primary headline: **Good things grow with time.**
Supporting philosophy: Good systems, like gardens, grow with care.
Creative proportion (qualitative, not a metric): 65% professional portfolio, 25% cozy nostalgia, 10% meaningful interaction.

| Analogy | Engineering meaning |
| --- | --- |
| Soil and roots | Architecture and foundations |
| Seeds | Ideas and prototypes |
| Tending | Maintenance and iteration |
| Harvest | Releases and outcomes |
| Seasons | Career development and reflection |

## References and limits
Harvest Moon: Back to Nature is an atmospheric reference: seasons, countryside, patience, steady progress. Dota is a secondary philosophical reference: deliberate strategy and interconnected skills. **Do not reproduce** original game maps, UI, character designs, sprites, game soundtracks, melodies, logos, or specific game levels. Nostalgia should come from original illustrations, general retro visual language, and original audio.
No player, inventory, quest, NPC system, in-game currency, game engine, or 3D world. No fictional project progress or skill levels. No automatic music.

## Information architecture
| Public label | Role |
| --- | --- |
| Origin | Name, role, value proposition, work and CV CTA, landscape |
| The Garden (Projects) | Five actual projects, featured INSW contributions, Enterprise/Open source filter, project detail dialog |
| The Journey | Actual experience timeline and role details |
| Skill Tree | Actual technology categories and connections to project evidence |
| Workshop | envx and Bun Hono Drizzle Starter; source/package/docs links |
| Field Notes | Preview journal topics backed by existing contributions, not fabricated published articles |
| Beyond the Code | Background and hobbies, personal philosophy |
| The Postbox | Email, GitHub, LinkedIn and résumé |

**Explorer:** defaults to full editorial experience, optional atmosphere controls. **Recruiter:** hides decorative scene, stops music, provides direct overview/links, keeps any substantive section accessible. Both use the same profile and project data. Navigation stays conventional; never require discovery or gameplay to view professional content.

## Success criteria
Recognizably byhref and professionally readable; four consistent seasonal scenes; clear roles and project ownership; quick résumé/contact access; responsive, keyboard-accessible, reduced-motion-aware; no additional dependencies, network audio/art requests, or fictional claims. Aesthetic decisions remain revisable, not mandatory to keep indefinitely.
