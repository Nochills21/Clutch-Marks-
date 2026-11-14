# Launch checklist — Clutch Marks for Windows

What actually ships, what a student must know, and what is deliberately absent.
The **2026-11-12 delivery is live**; the 2026-11-11 local-build notes below are
retained as history.

## 2026-11-13 production rebuild

This is a new local build from the production-readiness pass. **It has not been
uploaded**, so the live `/downloads` page still serves the 2026-11-12 files below.

| Local asset | Size | SHA-256 |
| --- | ---: | --- |
| `Clutch Marks Setup 1.5.0.exe` | 114,003,347 | `cb060e09e5b13ea0738f0f63336832c51d636445a587e9fefa88e7d4e9ca0081` |
| `clutchmarks-1.5.0-release.apk` | 21,079,181 | `6cae47b8b2a26802c209572ca1cc228968b616bb8ea6b26b35273f1a66b75d88` |
| `clutchmarks-1.5.0-aab.aab` | 21,267,603 | `3bdef37c63828d02ae0e05f4b15455d7739e3569fd3a93fdf5685d3952568471` |

- [x] Renderer build, typecheck, 1,015 tests and native bridge 21/21 pass.
- [x] Source desktop gates pass: shell, bridge, navigation, popup, CSP, 8 routes,
  labelled controls and focus ring.
- [x] Source offline gauntlet passes twice with every remote request refused.
- [x] Packaged payload passes shell, bridge, navigation, CSP, routes, controls and
  focus ring through Electron's signed binary with `CM_PACKAGED_PAYLOAD=1`.
- [ ] **Installer launcher is blocked by this machine's Application Control policy**
  for the new unsigned binary; `--packaged-clean` still passes. Owner signing is
  required before the launcher itself can be exercised.
- [x] Electron package scan finds no secrets, maps or `.env`.
- [x] APK identity, assets, deep link and v2 signature pass; only `INTERNET`
  permission; `allowBackup=false`. Signed AAB is ready for Play upload.
- [x] **Unsigned state is explicit:** `verify:signature` is `NotSigned` and
  `verify:update-metadata` fails on `publisherName`; `require-release-env.cjs`
  exits 2 until the certificate and release token exist.
- [ ] **Owner — publish these files only after accepting the hashes.** Replace the
  live download assets and update the page's published hashes together.
- [ ] **Owner — signed Windows release.** Supply `WIN_CSC_LINK`,
  `WIN_CSC_KEY_PASSWORD` and `RELEASE_REPO_TOKEN`, then run `dist:release`.
- [ ] **Owner — Android Play upload + physical-phone Google consent.** The signed
  AAB is ready locally; upload and consent were not done in this pass.

## 2026-11-12 launch checklist

Live page: <https://clutchmarks.study/downloads>. Production code commit
`d74d39d`; the evidence in these documents is committed separately (docs-only).
Vercel is serving the prerendered tree (`data-prerender-body="downloads"`,
critical CSS and deferred app boot). Evidence: `TEST-REPORT.md`.

| Live asset | Size | SHA-256 |
| --- | ---: | --- |
| `clutchmarks-1.5.0-release.apk` | 33,180,120 | `01c73848674751653fbd1611d8b84ac5abc6d3c8dc8cbe3d721659c765adba62` |
| `Clutch-Marks-Setup-1.5.0.exe` | 114,487,997 | `4b33d0778d6e600b6971ea51c2c6f41c6618e243d169fe979980d2d5191978b4` |

### Deploy

- [x] **Production build passes.** `npm run build` exit 0; **898 pages** verified
  (885 indexable, 13 noindex), sitemap 885 URLs, unchanged from the live tree.
  The local delivery branch builds 2,760 pages; it also carries 1,015 tests.
  Known warning: `[check:css]` skips its indirect pass with an internal Tailwind
  compatibility message while the direct class check passes; not introduced by
  this delivery.
- [x] **Environment and secrets.** The only client build value is the public
  Supabase publishable key. No secret was added to the repo or the client bundle.
  Vercel holds the authoritative `VITE_SUPABASE_PUBLISHABLE_KEY`; the rotateable
  shared secrets remain in Supabase function env / `private.app_secrets`.
- [x] **Database migrations.** None in this delivery; no schema, policy or function
  changed. The existing backup/restore runbook is unchanged
  (`docs/database-backup-and-restore.md`). This project still has no PITR; the
  nightly encrypted backup is the restore path.
- [x] **Domain, HTTPS and HSTS.** Apex returns 200; `http://clutchmarks.study` and
  `https://www.clutchmarks.study` both 308 to the HTTPS apex. HSTS is present;
  CSP, `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy` are
  present on `/downloads`.
- [x] **Previews are not indexed.** The build reports 13 noindex pages and the
  SPA fallback is `noindex, follow`; the live unknown route returns 404, not a
  catch-all 200.

### Performance and browsers

- [x] **Mobile LCP target.** Lighthouse 12.8.2, mobile emulation, three live runs:
  2,246 / 1,934 / 2,558 ms, **median 2,246 ms**, under 2.5 s. One run was over the
  target; the median is the gate. Local three-run median: 1,977 ms.
- [x] **Firefox and WebKit.** Playwright 1.55.0, Firefox 141.0 and WebKit 26.0:
  **3/3 tests passed on each engine** against the live site, 6/6 total. Coverage:
  390 px gate and nine-sheet unlock, 1440 px gate and unlock, unknown-route 404.
- [x] **Live accessibility.** axe at 390 and 1440: **0 violations**; every focused
  anchor has a solid outline. No console errors or CSP violations on the live page.

### Search and sharing

- [x] **Titles, descriptions, canonical and `lang`.** Live `/downloads` and `/auth`
  carry their own title, description and canonical; `<html lang="en">` is set.
- [x] **Open Graph and Twitter cards**, including the 1200×630 `og.png`.
- [x] **`robots.txt`, `sitemap.xml` and JSON-LD** are unchanged and still build.
- [x] **Favicon and app icons**, plus a real 404 page (verified live).

### Commerce

- [x] **N/A.** Stripe prices, plans, Checkout and the webhook were not touched by
  this delivery; no test order was run.

### Email

- [ ] **OPEN — owner action.** SPF, DKIM and DMARC for the sending domain were not
  re-verified from this repository. Signup and reset deliverability is unchanged
  and should be spot-checked before an admissions season.

### Legal and privacy

- [x] **Privacy policy and terms** are published (`/privacy`, `/terms`) and linked
  from the app footer.
- [x] **Cookie consent.** N/A: Plausible is cookieless; the loader honours the
  stored opt-out before it fetches the script. The CSP now permits only the
  SHA-256-hashed loader.
- [x] **Contact details** are in the footer and `SITE.supportEmail`.

### Observability

- [ ] **OPEN — activation and per-user tracking.** A scheduled synthetic check
  for `/downloads` and `/auth` is added in `.github/workflows/uptime.yml`; it
  opens a GitHub issue when a route is down, returns a non-200, loses its page
  markers or drops CSP/HSTS, and closes the issue on recovery. It activates once
  the workflow is committed to `main`. Per-user JavaScript error tracking is
  still not wired and needs an error tracker account and DSN. Runbook:
  `docs/uptime-monitoring.md`.
- [x] **Analytics** is installed and cookieless; it now loads without a CSP error.

### Handover

- [ ] **OPEN — owner action.** The 1.5.0 installer is still unsigned. The signed
  release pipeline is configured but no certificate or release token is present;
  the unknown-publisher SmartScreen warning is disclosed on the page.
- [x] **README** covers local run, deploy, secrets, rollback and account ownership.
- [x] **Reports linked:** `TEST-PLAN.md`, `TEST-REPORT.md`, `SECURITY-REVIEW.md`,
  `GATES-DESKTOP.md` and this checklist.
- [x] **Next steps** are named below and in `HANDOVER-DESKTOP.md`.

## Historical 2026-11-11 local build

Nothing in this historical section was published by the original build pass; the
installer table below describes that local artifact, not the live release.

## The artefact

| Item | Value |
|---|---|
| Installer | `desktop/release/Clutch Marks Setup 1.5.0.exe` |
| Size | 114,136,856 bytes (109 MiB) |
| Sha256 | `d078efcfb12de669c2a6f316d2b09d31fc479a7839c4f154a587f5bc58e700b0` |
| Unpacked build | `desktop/release/final/win-unpacked/Clutch Marks.exe` |
| Signature | **none** — unknown publisher, SmartScreen warns on first run |
| Architecture | x64, Windows 10/11 |
| Version source | `desktop/package.json`, mirroring the root `package.json` |

## What a student can do on day one

- Sign in with the same email/password or username they use on the site.
- Use every student page: dashboard, subjects, notes and the reader, lessons,
  flashcards, quizzes, practice, past papers, progress, planner, exam plan, command
  words, AI marker, leaderboard, settings.
- Start, pause, resume and finish a focus session from the dock.
- Close the window and reopen it: the session, the window size and the accent survive.
- Open the app and move between pages with no connection: the window, the rail and
  every page come from the installed bundle, and a page that needs data says so and
  offers Try again. Cached notes/decks and a queued review are the app's offline
  layer; that half was not exercised signed in (see the handover).

## What must be said plainly

1. **Unsigned (current 1.5.0).** Windows will say "Windows protected your PC" on
   first run. This artifact predates the signing pipeline and is still unsigned; it
   is not a sign the app is unsafe. A trusted-certificate build is configured but has
   not been produced.
2. **Google sign-in is not offered inside the app.** Google's identity service refuses
   the app's origin. Use the email/username form; the website still has the Google
   button.
3. **No auto-update in this 1.5.0 artifact.** The updater is wired into the release
   path, but no signed release has been published. Once one is, the installed app
   checks the public release feed and offers a restart.
4. **The due-card count appears after Flashcards has loaded once.** The dock reads
   the queue the screen computed and decrements it as cards are rated; after a full
   relaunch it shows `—` until `/flashcards` loads. The dock never queries the cards.
5. **No Snap Layouts on the maximise button.** The window is frameless with its own
   controls, so Windows 11's hover-grid does not appear. `Win`+arrow keys still snap.

## Checks before handing the installer to anyone

```bash
npm run build                                    # 2,754 pages, CSS classes resolve
node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json
node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json
node node_modules/vitest/vitest.mjs run          # 951 tests in 92 files
node desktop/scripts/verify-desktop.cjs          # 6 renderer gates, source
node desktop/scripts/verify-desktop.cjs --packaged   # same 6 against the packaged exe
node desktop/scripts/verify-offline.cjs          # 6 offline gates, two launches
node .freebuff/check-browser-shell.cjs           # browser build has no shell (vite preview on 4173)
node desktop/scripts/verify-desktop.cjs --packaged-clean
node desktop/scripts/check-contrast.cjs
npm --prefix desktop audit --omit=dev            # 0 vulnerabilities
```

All passed on 2026-11-11. The by-hand install and launch are still blocked by WDAC;
installing silently and exercising the packaged payload over CDP covered sign-in,
the dashboard, the notes/subjects/flashcards lists, dock start/finish, reload and a
full relaunch (a flashcard rating and the window buttons were not exercised). The
route sweep passed against the built app and against the packaged payload on the same
date — 2,753 routes, content **2,730/2,730**, serving **2,753/2,753**, render
**37/37** in both (every top-level route, six study routes, six past-paper pages, the
home page and a 404 fixture):

```bash
node .freebuff/route-sweep.cjs --json .freebuff/route-sweep.json   # needs vite preview on 4173
node .freebuff/route-sweep.cjs --self-test                          # the classifier must flag a 404
ROUTE_SWEEP_EXE=desktop/node_modules/electron/dist/electron.exe ROUTE_SWEEP_APP=desktop/release/harness/app node .freebuff/route-sweep.cjs --packaged
```

`desktop/release/harness/app` is the installer's `app.asar` extracted with
`@electron/asar`, with its `dist` junctioned one level up so `main.cjs` finds it in
unpacked mode. The signed Electron binary is the launcher because WDAC refuses the
unsigned stub.

The packaged build is `desktop/release/Clutch Marks Setup 1.5.0.exe` —
**114,136,856 bytes**, sha256 `d078efcf…e700b0`, unsigned. It was built to
`release/final`. It was checked by extraction, not by its log: 7-Zip extracts the
NSIS payload (`EXTRACT:0`) and the nested `app-64.7z` (`NESTED_EXTRACT:0`), and the
`app.asar` inside is byte-identical to the built one (`484,726,913 bytes`, sha256
`abe9ff1d…b9810`, 6,208 entries including `dist\index.html`). `npm --prefix desktop run dist` spends about eight minutes in the
7-Zip/NSIS stage on the 470 MB renderer; runs that looked dead were cut by the
290-second command timeout or a runner restart, not by NSIS.

Windows application control still refuses to start the unsigned launcher: a copy of
`Clutch Marks.exe` in `%TEMP%` under a different name is blocked by the same policy
(`{0283ac0f…cad6}`; CodeIntegrity event 3077, "did not meet the Enterprise signing
level requirements"). The packaged render was therefore measured through the signed
Electron binary running the extracted `app.asar` — same payload, same route surface —
and the refusal is a machine limit, not a product failure.

## Install, use, uninstall

1. Run the installer, choose a folder (per-user install, no admin prompt).
2. Launch from the Start menu shortcut "Clutch Marks".
3. Sign in, open a note, start a 20-minute session, close the window, reopen it.
4. Uninstall from Settings → Apps → Clutch Marks. No data lives in the app directory:
   the session store and window state sit under `%APPDATA%/Clutch Marks`.

**Measured limitation:** the installer can write the payload, but the installed
`Clutch Marks.exe` is refused by this machine's WDAC policy `{0283ac0f…cad6}`
("An Application Control policy has blocked this file"), so steps 2–4 above are
unverified here. The packaged payload itself was exercised through the signed
Electron binary: launch, sign-in, routes, dock and relaunch.

## Rollback

The desktop app changes no web route and adds no schema. It writes the same
student-owned focus-session, XP and preference rows the website does, so rollback is
uninstalling the app; those rows stay in the account. The website is unaffected.

## Signed release pipeline — configured, not run

The signed path is implemented and its contract check passes, but it has not
produced an installer. The three repository secrets are still absent:
`WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` and `RELEASE_REPO_TOKEN`. The release
target is the separate public repo
[`Nochills21/Clutch-Marks-Releases`](https://github.com/Nochills21/Clutch-Marks-Releases);
the code repo stays private.

```bash
npm --prefix desktop run verify:release-config   # passes today
npm --prefix desktop run dist:release            # fails closed without the secrets
npm --prefix desktop run verify:signature        # fails on the old unsigned 1.5.0 installer
npm --prefix desktop run verify:update-metadata   # requires a real NSIS release
```

The workflow is `.github/workflows/desktop-release.yml`; it runs on `desktop-v*`
tags or manual dispatch on Windows. The full certificate, PAT, release and rollback
runbook is `desktop/SIGNING-AND-UPDATES.md`. A trusted certificate removes the
unknown-publisher warning; a new OV certificate may still have limited SmartScreen
reputation. No signed installer is claimed by this checklist yet.
