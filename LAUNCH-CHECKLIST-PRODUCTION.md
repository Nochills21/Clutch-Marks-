# Launch checklist — Clutch Marks 1.5.0

Date: 2026-11-13. This is the Convio `launch-checklist` pass. It records what was
verified, what is not applicable, and what only the owner can finish. Nothing was
deployed to production, signed, uploaded to Play, or committed.

## Deploy

- [x] Production build passes: `npm run build` wrote **2,760 HTML documents**
  (2,747 indexable, 13 noindex) and `check-css-classes` resolved **1,869** classes.
  `npm test` is **1,015/1,015** in 103 files; typecheck exits 0.
- [x] Host secrets stay server-side: Vercel carries `VITE_SUPABASE_URL` /
  `VITE_SUPABASE_PUBLISHABLE_KEY`; edge functions read their keys from the Supabase
  environment. The client bundle contains only the publishable key, which is public
  by design. No service-role key is in `dist`.
- [x] No database migration is part of this release; the Supabase schema, RLS and
  functions are unchanged. No production data was written or deleted.
- [x] HTTPS and canonical host: `https://clutchmarks.study/` → **200** with HSTS;
  `http://clutchmarks.study/` → **308** to HTTPS; `https://www.clutchmarks.study/` →
  **308** to the apex.
- [x] Preview builds are noindex: `VERCEL_ENV` is read at build time and every page
  of a preview/development build is `noindex, nofollow`.
- [ ] **Custom 404 is ready but not live.** `public/404.html` is a branded,
  script-free page that returns HTTP 404; local checks pass. The deployed host still
  serves Vercel's default 404, which has no description and three CSP-blocked inline
  scripts. Deploy the current build to replace it.

## Search and sharing

- [x] Live `/`, `/downloads` and `/auth` each have a unique title, description,
  canonical and `lang="en"` (Convio browser check, 390 and 1440).
- [x] Open Graph image is present on those pages. Twitter card tags were not
  separately re-checked this pass.
- [x] `sitemap.xml` has **2,747** URLs; `robots.txt`, JSON-LD and canonical rules
  are unchanged and the build audit passes.
- [x] Favicon and app icons are present. The **404**: ready locally, not deployed
  (see above).

## Commerce

- [ ] Stripe was **not re-exercised** this pass. A real checkout spends money; the
  existing test/live mode and webhook configuration are unchanged. The owner should
  place one low-value live order and refund it before treating commerce as launched.
- [ ] Tax/VAT, receipts and order emails were not re-checked this pass; owner/host
  configuration.

## Email

- [ ] No SPF TXT record was found for the apex; DMARC is `v=DMARC1; p=none`. Auth
  mail is sent through Supabase, not this domain, so this is not a release blocker
  for the app, but the owner should confirm Supabase auth delivery and add an SPF
  record if the domain is used as a sender.

## Legal and privacy

- [x] `/privacy` and `/terms` routes exist and are linked from the app and the 404.
- [x] Plausible is cookieless; no non-essential cookie consent gate is required for
  the current analytics. No new trackers were added.

## Observability

- [ ] Error tracking (Sentry or equivalent) and uptime checks are **not configured**
  in this repository. This is an open owner decision.
- [x] Plausible analytics is the only analytics loaded, and it is cookieless.

## Handover

- [x] `README.md` covers local run and deployment; `docs/infrastructure.md` covers
  secrets, accounts and rollback; `HANDOVER-PRODUCTION.md` is the release summary.
- [x] `TEST-REPORT.md` and `SECURITY-REVIEW.md` are current and linked.
- [x] The owner has the next steps below: what is live, what is blocked, and what to
  watch in the first week.

## Artifacts

| Platform | File | Size | SHA-256 |
| --- | --- | ---: | --- |
| Windows | `desktop/release/Clutch Marks Setup 1.5.0.exe` | 114,003,347 | `cb060e09e5b13ea0738f0f63336832c51d636445a587e9fefa88e7d4e9ca0081` |
| Android APK | `mobile/artifacts/clutchmarks-1.5.0-release.apk` | 21,079,181 | `6cae47b8b2a26802c209572ca1cc228968b616bb8ea6b26b35273f1a66b75d88` |
| Android AAB | `mobile/artifacts/clutchmarks-1.5.0-aab.aab` | 21,267,603 | `3bdef37c63828d02ae0e05f4b15455d7739e3569fd3a93fdf5685d3952568471` |

## Owner actions

1. **Deploy the current web build** to `clutchmarks.study` when ready. This is what
   publishes the branded 404 and any future download-link change; it does not publish
   the Windows or Android binaries.
2. **Sign Windows:** set `WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` and
   `RELEASE_REPO_TOKEN`, then run `npm --prefix desktop run dist:release` and the
   signature/update checks. The current installer is unsigned and this machine's
   Application Control policy refuses to launch it.
3. **Android distribution:** upload `clutchmarks-1.5.0-aab.aab` to Play internal
   testing and complete the Google consent return on a physical phone with the
   owner's account. The signed AAB is built locally; Play upload was not authorized
   here. The Play build also needs a Play Billing decision if the in-app Stripe
   upgrade path remains visible.
4. **Commerce/email/observability:** run the low-value Stripe check, confirm auth
   mail delivery and SPF, and choose an error-tracking/uptime service.
5. **Replace the published download assets** only after accepting the hashes above.

## What to watch in the first week

- 404 rate and any CSP console errors on `/auth` (Google GSI is blocked on loopback
  by Google; live is clean).
- The `/downloads` page's installer links and their hashes; the site still serves the
  2026-11-12 files until the owner uploads these.
- Windows SmartScreen reputation once a signed build exists.
- Android first-run offline reads and queued flashcard reviews on a real device.
