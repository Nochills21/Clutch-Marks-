# Cloudflare Pages production target

Cloudflare Pages is an **additional** frontend target. The live site remains on
Vercel until the custom domain is moved deliberately; this repository now has a
reproducible Pages build and no DNS change is made by it.

## Project settings

| Setting | Value |
|---|---|
| Project name | `clutchmarks` (`wrangler.toml`) |
| Production branch | `main` |
| Build command | `npm run build:cloudflare` |
| Build output directory | `dist` |
| Node version | `20` or `22` (the repo requires `>=20`) |

Set the same public build variables as the Vercel project:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SITE_URL=https://clutchmarks.study`
- `VITE_PLAUSIBLE_DOMAIN` (optional)
- `VITE_API_URL` (optional)

Do not use `npm run build` for Pages: it deliberately leaves the Vercel output
alone and does not emit `_worker.js`, `404.html` or `_redirects`.

## Why there is a worker

The Vercel target has 12 named rewrites to `spa-fallback.html`, not a catch-all.
Porting them to `_redirects` would not work:

- Cloudflare applies `_redirects` **before** static assets, so a rule matching
  `/study/:slug/:level/:topic/notes` would shadow the 872 prerendered study
  pages that Vercel serves as files.
- Cloudflare does **not** apply `_redirects` or `_headers` to responses from a
  Pages Function. Once `_worker.js` exists it answers every request, so
  redirects and headers have to be in the worker.

`cloudflare/_worker.js` is an advanced-mode Pages Function that:

1. applies the 23 permanent redirects from `vercel.json`;
2. calls `env.ASSETS.fetch(request)` first;
3. only when that returns 404 for one of the 12 declared file-less shapes, fetches
   `/spa-fallback.html` and returns it with status 200;
4. applies the Vercel header rules to every response, including the fallback,
   redirects and 404s.

`scripts/prepare-cloudflare-pages.cjs` compares the worker's `REDIRECTS`,
`FALLBACK_SOURCES` and `HEADER_RULES` to `vercel.json` by deep equality. If
either target changes without the other, the Cloudflare build fails rather than
shipping a different site.

The script also copies `spa-fallback.html` to `dist/404.html`. A top-level
`404.html` is what disables Pages' built-in SPA fallback, which otherwise serves
the indexable homepage for missing assets. Unknown URLs therefore get the
noindex shell with a real 404 instead of a 200 homepage.

`dist/_redirects` is generated too, as a portable copy of the 301s, but the
worker is authoritative because Pages does not apply that file to Function
responses.

## Preview deployments

Cloudflare Pages previews are public. Two controls keep them out of search:

- `frontend/src/lib/deploymentEnv.ts` treats `CF_PAGES_BRANCH` other than `main`
  as `preview`, so the prerenderer writes `noindex, nofollow` on every page.
- The worker adds `X-Robots-Tag: noindex, nofollow` to any response served from
  a `*.pages.dev` host, including previews built from `main`.

Production must use the custom origin (`https://clutchmarks.study`); a
`pages.dev` host is not the canonical site.

## CLI

```sh
# Build the Pages-specific output (Vite build + parity check + worker/404)
npm run build:cloudflare

# Local Pages emulator, on http://127.0.0.1:8788
npm run preview:cloudflare

# Deploy; requires `npx wrangler login` or CLOUDFLARE_API_TOKEN in the env
npm run deploy:cloudflare
```

`wrangler` is run through `npx` so it is not another runtime dependency. Do not
commit a Cloudflare token; a Git-integrated project can build the same command
without one, but the current `clutchmarks` project is Direct Upload.

## Maintenance deploys

`MAINTENANCE_MODE` in `frontend/src/lib/maintenance.tsx` is a build-time
constant, so every maintenance toggle requires a new deployment. The current
project is Direct Upload, has no Git source, and cannot be converted to Git
integration; Pages deploy hooks therefore cannot build it. Use the Wrangler
path for the current project. A deploy hook requires a new Git-connected project
and is only useful once that project serves the domain. See
[maintenance-deploy-hook.md](./maintenance-deploy-hook.md) for the complete
workflow and rollback.

The maintenance page is deliberately `index, follow`; do not change its robots
policy as part of a routine toggle.

## Verification

```sh
curl -sI https://<pages-host>/ | grep -i -E 'content-security-policy|x-frame-options|strict-transport'
curl -sI https://<pages-host>/homework | grep -i -E '^HTTP|^location'
curl -sI https://<pages-host>/admin/accounts | grep -i -E '^HTTP|^x-robots-tag'
curl -s  https://<pages-host>/study/mathematics/ol/not-a-topic/notes | grep -o 'noindex[^"]*'
```

Expected:

- `/homework` → `301` to `/quizzes`
- `/admin/accounts` → `200` with the noindex fallback
- `/study/mathematics/ol/not-a-topic/notes` → `200` with the noindex fallback
- `/study/mathematics/ol/not-a-topic` (no `/notes`) → `404`, matching Vercel's
  shape-specific rewrites
- `/definitely-not-a-route` → `404`
- a real prerendered study URL → `200` with its canonical, not the fallback
- `/auth` → `X-Robots-Tag: noindex, nofollow`
- `/assets/<hash>.js` → `Cache-Control: public, max-age=31536000, immutable`

`node scripts/probe-cloudflare-pages.cjs` runs the same checks through
`wrangler pages dev` and is the gate to re-run after touching the worker.

## Custom domain

The `clutchmarks.study` zone is already active on Cloudflare nameservers; the
apex and `www` are currently proxied to Vercel. Moving them to Pages is a
record change, not a nameserver change. Follow the staged cutover and rollback
runbook in [cloudflare-cutover.md](./cloudflare-cutover.md); do not attach or
cut over the domain as part of a code change.

## Vercel target

`vercel.json`, `npm run build` and the existing Vercel project are unchanged.
The Cloudflare files are not part of the Vercel output: the worker lives in
`cloudflare/`, and `404.html` is written only by `build:cloudflare`.
