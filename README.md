# Clutch Marks

Cambridge IGCSE / AS / A2 revision platform: syllabus-matched notes, instant
topic questions, a past-paper archive, flashcards, AI marking, and a study
planner. Vite + React + TypeScript on the front end, Supabase (Postgres, Auth,
Edge Functions, Storage) behind it.

- Design system and its rules: [`DESIGN.md`](DESIGN.md)
- Security review: [`SECURITY-REVIEW.md`](SECURITY-REVIEW.md)
- Test plan and last results: [`TEST-PLAN.md`](TEST-PLAN.md), [`TEST-REPORT.md`](TEST-REPORT.md)
- Launch checklist: [`LAUNCH-CHECKLIST.md`](LAUNCH-CHECKLIST.md)
- 1.5.0 Windows/Android release checklist: [`LAUNCH-CHECKLIST-PRODUCTION.md`](LAUNCH-CHECKLIST-PRODUCTION.md)
- Agent/engineering notes: [`AGENTS.md`](AGENTS.md)

## Run it locally

Requires Node.js 20+ and npm.

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
cp .env.example .env          # if you do not already have .env
npm run dev                   # http://localhost:8080
```

`.env` needs two values, both from Supabase → Project Settings → API:

```
VITE_SUPABASE_PROJECT_ID=<project ref>
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_…
```

Both are **public** by design (they ship in the browser bundle); row-level
security and the revoked `anon` grants are the control, never the key.

### Useful commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | Vite dev server on 8080 |
| `npm run build` | Production build, prerendered SEO pages, CSS class check |
| `npm run preview` | Serve the built app (use this for screenshots and audits) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest (unit and guard tests) |
| `npm run verify` | Typecheck + tests + build |
| `npm run check:css` | Every Tailwind class in the source resolves |
| `npm run check:project-ref` | No tracked copy of the Supabase project ref disagrees |

Audits that drive real Chrome over the built app:

```sh
node .freebuff/route-health.cjs --base http://localhost:4173 --only page
node .freebuff/ui-overflow-probe.cjs          # exact-viewport overflow probe
npx --yes lighthouse@13 http://localhost:4173/ --only-categories=performance,accessibility
```

## Deploy

Production is a Vercel project serving `clutchmarks.study` from `npm run build`.

- **Vercel environment variables** are the source of truth for the build.
  `VITE_SUPABASE_PUBLISHABLE_KEY` **must** be set there: Vite will not let a
  `.env` file override an existing process environment, so changing
  `.env.production` alone does not change what a deployment ships.
- `.env.production` is tracked on purpose — it holds only public build config.
- Edge functions deploy separately:
  `"$BUN" .freebuff/redeploy-manage-accounts.cjs <slug>` (`--public` for
  pre-auth functions such as `login-with-username`).

## Secrets

| Secret | Where it lives |
|--------|----------------|
| Supabase publishable key | `.env`, `.env.production`, Vercel env — public |
| Supabase management token (`sbp_…`) | `.freebuff/get-keys.cjs` (git-ignored) |
| Supabase secret key / function env | Supabase dashboard → Edge Functions (never in the repo) |
| Stripe, Google OAuth, AI provider keys | Provider dashboards and Supabase function secrets |
| Backup passphrase + bucket credentials | Operator machine (see `docs/database-backup-and-restore.md`) |

No secret belongs in the client bundle. `.githooks/pre-commit` runs gitleaks over
the staged diff; activate it per clone with
`git config core.hooksPath .githooks`.

## Roll back

1. **Front end:** Vercel → Deployments → the previous good deployment →
   *Instant Rollback*. It switches traffic without a rebuild.
2. **Code:** `git revert <sha>` and push — Vercel redeploys `main`.
3. **Database:** restore from the nightly encrypted dump with
   `npm run restore:db -- <file> --verify`, then follow
   `docs/database-backup-and-restore.md`. This project has no PITR, so the
   nightly job is the recovery path.

## Accounts and ownership

| Service | Owns | Notes |
|---------|------|-------|
| Supabase | database, auth, storage, edge functions | live DB is production; treat every query as such |
| Vercel | hosting, build env, domains | |
| Stripe | subscriptions | webhooks point at the production functions |
| Google Cloud | OAuth client for sign-in | `https://clutchmarks.study` must stay in Authorized JavaScript origins |
| Cloudflare / DNS | domain, HSTS at the edge | |

## Still open

See `LAUNCH-CHECKLIST.md` for the items this pass could not close (email DNS
records, error tracking and uptime monitoring, and the production deployment of
this redesign).
