# Noverlap website

Dependency-free static marketing site, built with Node.js 22. No browser scripts, account forms, telemetry or credential collection. The demo is an illustrated entry point for the future synthetic-only browser alpha.

## Run locally

From the repository root:

```sh
docker compose up --build
```

Open http://localhost:8080. Stop with `docker compose down`.

Without Docker:

```sh
cd apps/web
npm ci
npm run build
npm test
npm start
```

`src/content.mjs` contains page content and reusable view helpers; `src/build.mjs` generates static HTML; `public/styles.css` contains the design system; `src/serve.mjs` serves generated files with restrictive headers. Tests exercise generated navigation, routes and HTTP controls. No environment secrets are required.

## Scope

The public site, research plan, pricing and illustrated rollout are informational. Login and signup are placeholders; the demo does not process credentials. Never enter real credentials into development software. Docker runtime verification remains a local acceptance step; the image uses a non-root Node runtime.
