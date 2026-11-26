# Launch checklist — UI/UX refinement (2026-11-10)

Every item from `convio/launch-checklist`, marked done, not applicable, or open.
Evidence is from this pass unless stated otherwise.

## Deploy

- [x] **Production build passes.** `npm run build` exit 0; `[check:css]` reports
      1,702 classes resolving; prerender wrote 25 route pages + 872 study pages.
- [x] **Environment and secrets.** No secret is in the client bundle — the only
      build-time value is the public publishable key. Vercel holds the
      authoritative `VITE_SUPABASE_PUBLISHABLE_KEY`; nothing in this pass added
      or moved a secret.
- [x] **Database migrations.** None. This pass changed CSS, layout and copy only;
      no schema, policy or function was touched. Backup job and restore runbook
      unchanged (`docs/database-backup-and-restore.md`).
- [x] **Domain, HTTPS, HSTS.** Unchanged and already connected;
      `vercel.json` still sends HSTS, COOP and the CSP. Re-verified in config,
      not by a new production deployment.
- [x] **Previews are not indexed.** The SPA fallback ships `noindex`, `/auth`
      ships `noindex`, and the prerenderer verified 885 indexable / 12 noindex
      pages in the last build.

## Search and sharing

- [x] **Titles, descriptions, canonical, `lang`.** Generated per route by the
      prerenderer (`SEOHead` + `ROUTE_META`); `seoConsistency.test.ts` compares
      the shell's fallbacks against them and passes in the 839-test run.
- [x] **Open Graph and Twitter cards**, with a 1200×630 `og.png`.
- [x] **`robots.txt`, `sitemap.xml`** (885 URLs in the last build) and JSON-LD
      where it helps.
- [x] **Favicon and app icons** (192/512/180 + `favicon.ico`), and a real 404 —
      the route-health self-test asserts a 404 page with an `h1`.

## Commerce

- N/A this pass. Stripe prices, plans and webhooks were not touched, and no
  pricing copy changed beyond layout.

## Email

- [ ] **OPEN — owner action.** SPF, DKIM and DMARC for the sending domain are
      configured in DNS, outside this repository, and were not re-verified here.
      Deliverability of signup and reset mail should be spot-checked before an
      admissions season, not before this redesign.

## Legal and privacy

- [x] **Privacy policy and terms** are published (`/privacy`, `/terms`) and
      linked from every footer.
- [x] **Cookie consent.** N/A: analytics is Plausible, which sets no cookies. The
      tag is only injected when `VITE_PLAUSIBLE_DOMAIN` is set, so local builds
      and previews ship no analytics at all.
- [x] **Contact details** in the footer (WhatsApp and support email) plus
      `SITE.supportEmail` in the shell metadata.

## Observability

- [ ] **OPEN — owner action.** No error tracker or uptime check is wired into
      this repository. Recommend Sentry (front end) plus an uptime monitor on
      `/` and `/auth` with an alert to the owner's address.
- [x] **Analytics** respects consent by construction (cookieless).

## Handover

- [x] **README** now covers run, test, deploy, secrets, rollback and accounts.
- [x] **Reports linked**: `TEST-REPORT.md`, `TEST-PLAN.md`, `SECURITY-REVIEW.md`,
      plus `DESIGN.md` for the design contract and its two accepted deviations.
- [x] **Security re-check**: `node .freebuff/probe-security-hardening.cjs` —
      **30/30 checks passed** against the live catalog after this pass.
- [x] **Next steps** listed for the first week below.

## Open at handover

1. **Production deployment of this redesign** — not performed. Deploying the
   live site was not part of the request, and it is the owner's call. `main` →
   Vercel is the release; roll back with Instant Rollback if needed.
2. **Email DNS records** (SPF/DKIM/DMARC) — verify once.
3. **Error tracking and uptime alerts** — recommended, not wired.
4. **Home LCP 3.3 s on throttled mobile** — see `TEST-REPORT.md`; needs bundle
   work (46 KiB unused in `ui-*.js`), not a design change.

## First week after release

- Watch Vercel analytics and Plausible for drop-off on `/` → `/auth`.
- Watch Supabase logs for 4xx spikes on `login-with-username` and `billing`.
- Re-run `node .freebuff/route-health.cjs` against production to confirm the
  live host renders the same pages the preview did.
