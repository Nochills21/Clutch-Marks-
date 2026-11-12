# Test plan — Windows desktop delivery and downloads

Date: 2026-11-12. Scope: the changed public `/downloads` page, the packaged Windows
1.5.0 shell, the public installer assets, and the existing auth/permission boundaries
that the desktop renderer uses. The rest of the web app is unchanged and already has
the route and unit coverage recorded in `GATES-DESKTOP.md`.

## Roles

| Role | What must work |
| --- | --- |
| Signed out | `/downloads` opens; installer cards and formula-sheet gate are usable; `/auth` renders; protected routes redirect. |
| Student | Existing sign-in and route surface; no answer-key or paid-content leakage. |
| Parent | Scoped child reads; no profile-estate read. |
| Admin | Admin authority only with AAL2; the desktop shell does not bypass it. |

## Journeys and edge cases

### J1 — Download page and app cards

1. `/downloads` renders the heading `Downloads`, the `Clutch Marks apps` section,
   both app cards, the `Version 1.5.0` badge and the unsigned SmartScreen notice.
2. Android links to `clutchmarks-1.5.0-release.apk`; Windows links to
   `Clutch-Marks-Setup-1.5.0.exe`, both under the public `v1.5.0-downloads` release.
3. Invalid email (`not-an-email`) does not unlock the formula sheets; a valid email
   does, and the choice is remembered locally.
4. Edge: opening `/downloads` with an existing email gate already set skips the gate.
5. Correct: no console errors, no failed page requests, no horizontal scroll at
   360, 390, 768, 1024, 1440 and 1920 px.

### J2 — Public installer assets

1. Both release URLs answer 200 after redirects.
2. APK is 33,180,120 bytes and EXE is 114,487,997 bytes.
3. SHA-256 of the downloaded APK is
   `01c73848674751653fbd1611d8b84ac5abc6d3c8dc8cbe3d721659c765adba62`;
   EXE is
   `4b33d0778d6e600b6971ea51c2c6f41c6618e243d169fe979980d2d5191978b4`.
4. Edge: the links are download links, not the release page; a missing asset is a
   failure, not a silent 404.

### J3 — Packaged Windows shell

1. `verify-desktop --packaged`: shell renders, 7/7 bridge keys, navigation and popup
   denied, CSP present, 8 rail routes reachable, controls labelled.
2. `verify-offline`: two launches with every remote request refused;
   local assets load from `app://`; `/notes` still renders; window and accent restore.
3. `--packaged-clean`: no secrets, source maps or `.env` in the packaged tree.
4. Edge: an external navigation and `window.open` are refused; a missing remote
   request does not blank the shell.

### J4 — Auth and error states

1. `/auth` renders the email/username form; a malformed email is rejected by the
   browser/app; the desktop shell does not render the Google button (Google refuses
   the `app://` origin).
2. Signed-out access to a protected route redirects to `/auth`; direct `/downloads`
   remains public.
3. Edge: an unknown route renders the app's not-found state, not a blank page.
4. Correct: no raw exception text or error card on public routes.

### J5 — Permission boundaries

1. `node .freebuff/probe-security-hardening.cjs`: 30/30 live catalog checks, including
   RLS on every public table, scoped `profiles` SELECT, no anon write, no client-supplied
   parent link and no browser read of answer keys.
2. Desktop has no new privileged surface: the preload exposes exactly seven methods
   and no Node globals.

### J6 — Routes and links

1. Built `/downloads` and the key public routes serve; the existing 2,753-route sweep
   remains the broad route check.
2. `linkinator` (or the existing route/link harness) finds no broken internal link on
   the changed page.
3. The 404 fixture is still a 404, not a catch-all 200.

### J7 — Accessibility, responsiveness and performance

1. No serious axe/Lighthouse accessibility violations on `/downloads` at 390 and
   1440 px.
2. Keyboard: every control is reachable, focus is visible; the email field has a
   label; the app links are real links with accessible names.
3. Lighthouse mobile: no serious accessibility failure; record performance,
   accessibility, best-practices and SEO scores and LCP/CLS. Target LCP < 2.5 s,
   CLS < 0.1 where the page is measurable.
4. The Hallmark design floor: no invented facts, eyebrows, template trim, gradients,
   card-in-card or decorative UI. The page reuses the existing tokens and components.

### J8 — Billing and out-of-scope surfaces

Stripe checkout, subscriptions and the webhook are unchanged by this delivery. No
billing flow is re-run; this is recorded as a scope boundary, not a pass. The existing
`SECURITY-REVIEW.md` covers the webhook and plan gates.

## Exit criteria

- Every journey above has a recorded result in `TEST-REPORT.md`.
- No serious accessibility violation and no console/page error on the changed page.
- The live installer URLs and hashes match the published values.
- Any check that could not run on this machine is named with the reason, not marked
  as passed.
