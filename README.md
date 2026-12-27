# byhref / The Systems Beneath

A portfolio v3 design experiment for Hermansyah Efendi. Built from Beneath the Village, with the seasonal atmosphere of Almanac and a compact career identity from Guild Save. See [concept, technical design and decisions](docs/SYSTEMS_BENEATH.md) and [design system](design-system/byhref/MASTER.md). The base experiment remains documented in [Beneath the Village](docs/VILLAGE.md).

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

Edit career data in `src/profile.json` and project notes in `src/content.ts`. Regenerate and review the [public CV](public/cv-hermansyah-efendi.pdf) with `npm run build:cv` after changing career data. The fictional granary simulation uses no live data. Contact uses email links.

The Worker is named `byhref-systems-preview` and the preview requests no indexing. No production deployment or merge without explicit approval.
