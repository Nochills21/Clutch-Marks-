# Test plan — Windows desktop delivery and downloads

## 2026-11-13 desktop + Android production

Scope: the Windows 1.5.0 source shell (900 and 1440 px windows; the packaged
launcher is refused by this machine's Application Control policy), the Android
1.5.0 APK (390 px phone and 1440 px tablet/desktop web), the shared web journeys,
offline behaviour, and the public `/downloads` surface. Authentication, paid
content, practice and flashcard storage stay on the existing Supabase backend.

### Platforms and sizes

| Platform | Small | Large |
| --- | --- | --- |
| Windows Electron | 900×720 (minimum usable window) | 1440×900 |
| Android WebView | 390×844 phone | 1440×900 tablet/web |
| Chromium / Firefox / WebKit | 360, 390 | 1440, 1920 |

Android has no runtime permission prompt: the manifest declares only `INTERNET`,
which is granted at install. The Google sign-in consent sheet is the only account
prompt and needs the owner's physical phone.

### Journeys

**J1 — Cold launch and shell.** Windows exe opens without a blank frame; app://
assets load; the 8 rail routes render; external navigation and `window.open` are
refused; no Node globals in the renderer. Android launches `MainActivity`, loads
the packaged `index.html` and restores its last route.

**J2 — Sign in and session failure.** `/auth` renders the email/username form; a
malformed email is rejected; signed-out protected routes redirect; a signed-out
visitor can read `/downloads`; a rejected refresh token or displaced session signs
out, shows a notice and clears offline data. Google sign-in is owner-blocked on a
physical phone and is recorded as not run.

**J3 — Notes and lessons with the paid gate.** A free account sees the lock/plan
card, never an empty "not found" page; admin/teacher/paid readers see the body; the
lesson body caches under the same scope; a refused body writes nothing offline.

**J4 — Practice and flashcards offline.** A drill submits online; a review made
offline is queued in `outbox`; reconnecting flushes it once; the queue does not
duplicate; signing out clears the queue and decks.

**J5 — Focus, planner and dashboard.** A focus session starts, heartbeats while the
tab is visible, survives a route change and restores; the planner renders a saved
plan; the dashboard shows the single `my_xp_summary` payload, including wins only
for the encouragement setting.

**J6 — Public downloads.** Both installer links, version badge, unsigned notice and
formula-sheet email gate at 390 and 1440; invalid email stays locked; valid email
unlocks exactly nine sheets; unknown route is 404.

**J7 — Offline and network failure.** With all remote requests refused, the shell
and `/notes` still render from local assets; cached content reads; a cold offline
start does not show a raw exception; a failed remote request does not blank the
shell. Online again, the app recovers without a restart.

**J8 — Windows-specific controls.** Bridge exposes exactly seven methods; the
custom window controls have accessible names; focus ring visible; Escape closes
dialogs; 200% zoom keeps content inside the window.

**J9 — Accessibility.** axe on `/downloads` and `/auth` at 390/1440: no serious or
critical violation. Keyboard-only tab order has no trap; fields are labelled;
reduced-motion does not hide content. Contrast checker passes text and non-text.

**J10 — Performance.** Lighthouse mobile on `/downloads` (local production build):
LCP < 2.5 s median, CLS < 0.1, performance recorded; no console errors or failed
requests.

**J11 — Responsive and links.** No horizontal overflow at 360, 390, 768, 1024, 1440
and 1920; tap targets at least 44 px where the page is touch; internal links on the
changed page resolve; unknown route is 404 not catch-all 200.

**J12 — Design floor.** Hallmark sloplint on the changed page has zero Floor
findings. Reflex findings are fixed or kept with a written reason.

**J13 — Release artifacts.** APK identity/signature/deep link and installer hash;
the signed-release path still fails closed without owner material.

### Failure cases included

- malformed email; invalid/expired session; offline mid-action; a refused paid body;
offline cold start; repeated queued review; unknown route; unsigned installer.

### Out of scope / blocked

Real Stripe checkout and AI marking spend money/live credits, so the existing
security review and unit tests cover them; no payment is run. The AAB is built
locally; Play upload and the physical-phone Google consent need the owner's
account/device.
No test creates or deletes production data except a throwaway test student, and
none is created in this pass.

### Exit criteria

Every automated journey above has a recorded result in `TEST-REPORT.md`; any
unavailable device or account is named as a limitation, never marked as passed.

## 2026-11-12 delivery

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

1. `verify-desktop` (source): shell renders, 7/7 bridge keys, navigation and popup
   denied, CSP present, 8 rail routes reachable, controls labelled. The `--packaged`
   variant is blocked here by Application Control.
2. `verify-offline --source`: two launches with every remote request refused;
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
