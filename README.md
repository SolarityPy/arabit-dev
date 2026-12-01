# arabit.dev

Karl Arabit's portfolio. React + TypeScript, built with Vite, served at https://arabit.dev from the `arabit-dev` Cloudflare Worker (static assets).

## Run locally

```sh
npm ci
npm run dev       # dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the built site
```

## Editing content

Projects, experience, skills and contact links live in `src/data.ts`. Tabs are linkable (`/#projects`, `/#experience`, ...).

## Deploy

Pushing to `master` triggers Cloudflare Workers Builds: `npm run build`, then `wrangler deploy` with `wrangler.jsonc`, which serves `dist/` as static assets on the `arabit-dev` Worker (route `arabit.dev/*`).

`public/citron/` holds the Citron homepage and privacy policy (linked from its Google OAuth consent screen). Keep those URLs working.
