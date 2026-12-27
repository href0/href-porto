# byhref / The Systems Beneath

A portfolio v3 design experiment for Hermansyah Efendi. Built from Beneath the Village, with original Art of Growing cozy seasonal illustrations, the richer Almanac content and a compact career identity from Guild Save. See [concept, technical design and decisions](docs/SYSTEMS_BENEATH.md) and [design system](design-system/byhref/MASTER.md). The base experiment remains documented in [Beneath the Village](docs/VILLAGE.md).

Use Node 22.12+ or Node 24 LTS.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
node --experimental-strip-types --test tests/*.mjs
npx tsc -p tsconfig.worker.json --noEmit
npm run preview
```

Edit professional data in `src/content.ts`. The [public CV](public/cv-hermansyah-efendi.pdf) is the exact Almanac edition. See [content and asset provenance](docs/CONTENT_AND_ASSETS.md) before editing or regenerating it. The fictional granary simulation uses no live data. Contact uses email links.

The Worker is named `byhref-systems-preview` and the preview requests no indexing. No production deployment or merge without explicit approval.
