# Going live — Clutch Marks production runbook

Stack: **Vercel** (frontend SPA) · **Render** (backend API) · **Supabase**
(Postgres + Auth + Storage + Edge Functions). Domain: `clutchmarks.study`.

See `docs/infrastructure.md` for what lives where and
`docs/deploy-vercel-render.md` for the original topology notes.

## 1. Supabase (do this first — the app assumes this schema)

Project ref: `zzliiazovezhxbmfeqco` (`backend/supabase/config.toml` must match).

### Migrations

The client and the edge functions are written against the migrations in
`backend/supabase/migrations/`. **A migration on disk that has not been applied
to the live project looks exactly like a broken feature at runtime** — PostgREST
answers `42703 (column does not exist)` or `PGRST205 (table not found)`, and the
UI shows an empty list or a failed submit rather than an error. This already
happened: five migrations (`announcement_read_state`, `study_plans_ai_persist`,
`ai_correction_rls`, `payment_receipts`, `past_papers_subject_level`) sat
unapplied and broke payment requests, AI marking persistence, the AI study
planner and the announcements badge in production.

Apply them with the Supabase CLI (needs `supabase login`):

```sh
supabase link --project-ref zzliiazovezhxbmfeqco
supabase db push                       # applies anything outstanding
```

`supabase db push` tracks what it has applied in `supabase_migrations.schema_migrations`.
Every migration in this repo is written to be **idempotent** (`if not exists`,
`drop policy if exists`), so re-running one is safe.

**Verify after applying** — probe the REST API with the publishable key from
`.env.production`; a missing column returns HTTP 400 `42703`:

```sh
curl -s -o /dev/null -w '%{http_code}\n' \
  -H "apikey: $VITE_SUPABASE_PUBLISHABLE_KEY" \
  "https://zzliiazovezhxbmfeqco.supabase.co/rest/v1/subscriptions?select=payment_method&limit=0"
# 200 = applied, 400 = still missing
```

### Edge functions

```sh
supabase functions deploy study-planner quiz-feedback generate-questions \
  manage-accounts resolve-login-email serve-material \
  serve-external-paper welcome-email weekly-digest email-events feedback-alert \
  past-papers-harvest ai-correction billing stripe-webhook
```

(One slug at a time without the CLI: `node .freebuff/deploy-one.cjs <slug> [verify_jwt]`,
which always reads from `backend/supabase/functions/`.)

`past-papers-harvest` is invoked by pg_cron, so deploy it with
`--no-verify-jwt` and set its shared secret: `supabase secrets set
HARVEST_SECRET=<value>` must match the `past_papers_harvest_secret` row in
`private.app_secrets` (both are created by
`20261003150000_past_papers_harvest_cron.sql` / seeded out of band).

Always deploy from `backend/supabase/functions/`, which is the source of truth.
The top-level `supabase/functions/` tree is a mirror that lags behind for
several slugs (`frontend/src/lib/edgeFunctionSources.test.ts` fails when a
function is missing from the source-of-truth tree altogether — that is how
`billing` once shipped without `allow_promotion_codes`, and `stripe-webhook` while it was the only copy). `billing` and `stripe-webhook` are now mirrored byte-for-byte into `backend/` and listed in `.freebuff/deploy-functions.cjs`; `ai-explain` is the only slug still mirror-only. `stripe-webhook` deploys public (`verify_jwt: false`) because Stripe cannot present a Supabase token — its HMAC signature over `STRIPE_WEBHOOK_SECRET` is the gate, so a JWT-protected deploy would 401 every delivery. The mirror — deploying it once shipped `serve-material` without its
entitlement gate and without the CORS header on the PDF branch, so every
download silently fell back to an unwatermarked signed URL.

`ai-correction` **is deployed** (since 2026-10-08) and is the worker behind both
the AI marker at `/ai-marker` and the timed paper-practice flow
(see `docs/past-papers.md`). It requires `CLOUDFLARE_API_KEY` +
`CLOUDFLARE_ACCOUNT_ID` as function secrets (both are set) and refuses any
caller without an active plan — see `public.has_active_plan()`, added by
`backend/supabase/migrations/20261008140000_ai_corrector_plan_gate_uploads.sql`.
That live refusal is testable end to end:
`node .freebuff/probe-ai-correction-live.cjs` creates throwaway accounts
(planless / subscribed / admin), asserts the gate, the per-account upload
isolation, the PDF and photo marking paths and the audit row, then deletes them.
`study-planner`, `generate-questions` and `quiz-feedback` call Gemini with the
`GEMINI_API_KEY` function secret (model `GEMINI_MODEL`) — the same key
`ai-correction` marks with. Without it the planner serves its deterministic
offline plan, and the other two answer 500 `AI is not configured`.

## 2. Vercel (frontend)

Import the repo; settings come from `vercel.json`:

| Setting | Value |
|---|---|
| Framework | vite |
| Build command | `npm run build` |
| Output directory | `dist` |

`vercel.json` carries a rewrite to the SPA fallback for each route shape the
build cannot prerender (`/notes/:materialId`, `/lessons/:lessonId/notes`,
`/admin/:screen`, `/study/:slug/:level[/:topic/{notes,papers,quiz}]`, and the
four other file-less pages) — a `noindex` document, see
`frontend/src/lib/spaRoutes.ts`; it is not `/index.html`, which is the indexable
homepage. There is deliberately **no `/(.*)` catch-all**: it answered every
unknown URL with a 200 and the shell, which made a missing page and a present
file indistinguishable by status (F-CATCHALL-200 in the 3 November assessment),
so everything the list does not name now gets the platform's 404. `seoRobots.test.ts`
fails if a catch-all comes back or a declared SPA-only shape loses its rewrite.

The file also carries 301s for the legacy alias routes, cache headers for
`/assets/*`, `Access-Control-Allow-Origin` pinned to the site origin rather than
the platform's `*`, and the security headers (`nosniff`, `Referrer-Policy`,
`X-Frame-Options`).

**Build-time environment variables.** These are public values that ship inside
the client bundle — the publishable key is protected by Row Level Security, not
by secrecy. Set them in the Vercel dashboard (Production + Preview):

| Variable | Required | Purpose |
|---|---|---|
| `VITE_SUPABASE_URL` | yes | `https://zzliiazovezhxbmfeqco.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | yes | anon/publishable key |
| `VITE_SITE_URL` | recommended | canonical/OG origin (`frontend/src/lib/site.ts`) |
| `VITE_PLAUSIBLE_DOMAIN` | optional | enables Plausible analytics |
| `VITE_API_URL` | optional | Render origin, e.g. `https://clutchmarks-api.onrender.com` |

`.env.production` is committed as a fallback carrying the same public values, so
a build can never silently produce an app with an undefined Supabase URL. Real
dashboard variables take priority over it (Vite does not let `.env` files
override an existing process variable), so rotating a key in the dashboard needs
no commit.

Never put a service-role key in a `VITE_*` variable.

## 3. Render (backend API)

`render.yaml` at the repo root is a Blueprint: one Node web service,
`rootDir: backend-api`, `npm install` + `npm start`, health check `/healthz`,
Node 22. It fronts the edge functions at stable `/fn/<slug>` URLs, adds
`/sync/webhook`, and holds server-only secrets so they never reach the bundle.

Set when prompted: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SYNC_WEBHOOK_SECRET`
(any long random string). Verify after deploy:

```sh
curl -s https://clutchmarks-api.onrender.com/healthz     # -> ok
```

## 4. Post-deploy verification

1. `https://clutchmarks.study/` returns the app (not a platform error page).
2. Sign-in, sign-out and password reset work end to end.
3. A deep link with several path segments — e.g.
   `/study/mathematics/OL/types-of-number-sets-powers-and-roots-1-1/notes` —
   loads on **hard refresh** (this is what the SPA fallback exists for).
4. Browser console is clean; in the network tab no request answers 400/404
   against `zzliiazovezhxbmfeqco`.
5. `/pricing` can submit a plan request with a receipt (needs the
   `payment_receipts` migration).
6. `https://clutchmarks.study/robots.txt` and `/sitemap.xml` are reachable.

The deploy is only done when all six pass — a platform "success" page says
nothing about the schema being current.
