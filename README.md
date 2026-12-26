# byhref / Beneath the Realm

A preview of Hermansyah Efendi’s backend portfolio, derived from the four-season Almanac. Start with the [design decisions and release checklist](docs/REALM.md).

[Desktop preview](docs/realm-desktop.jpg) · [Mobile preview](docs/realm-mobile.jpg) · [Public CV](public/cv-hermansyah-efendi.pdf)

Use Node 22.12+ or Node 24 LTS.

```sh
npm ci
npm run dev
```

Before sharing a build, regenerate the CV after any profile change and review the resulting PDF.

```sh
npm run build:cv
npm run lint
node --experimental-strip-types --test tests/*.mjs
npx tsc -p tsconfig.worker.json --noEmit
npm run build
npm run preview
```

Edit shared career data in src/profile.json and project notes in src/content.ts. Choose one of four towns. Each town offers a different [local engineering simulation](docs/quests.png). No live services or credentials are involved. Contact uses email links. No email binding or proxy is required.

The Worker is named byhref-realms-preview. Keep preview deployments separate from production routes. The preview requests no indexing.
