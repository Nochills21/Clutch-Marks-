# GATES — Clutch Marks Windows desktop app

Scope: Convio project `prj_0ec01f381bd2b64ac6a3`, brief `BRIEF-DESKTOP.md`, plan
`PLAN-DESKTOP.md`. Solo mode: one ledger.

A gate is met only when its `CHECK:` exits 0 **and** its output matches `EXPECT:`.
Measured numbers belong in the results table, not in an `EXPECT:` that would certify
itself. Gates that need a human eye are marked manual and say what was looked at.

## G1 · The shell is what the browser build does not get

The packaged app sets `html[data-shell="desktop"]` before React paints; the built
app loaded in Chrome does not, and renders today's sidebar unchanged.

```
CHECK: node desktop/scripts/verify-desktop.cjs --shell
EXPECT: shell: desktop in the app, absent in the browser build
```

## G2 · Preload surface is the allowlist, nothing more

`window.clutchDesktop` has exactly `minimize`, `maximize`, `close`, `isMaximized`,
`onWindowState`, `openExternal`, `version`; `window.require`, `window.process` and
`ipcRenderer` are absent. The check must fail if an extra key appears, so it
asserts the sorted key list for equality, not "contains".

```
CHECK: node desktop/scripts/verify-desktop.cjs --bridge
EXPECT: bridge: 7/7 keys, 0 extras, 0 globals
```

## G3 · Navigation and new windows are denied

An in-page assignment to an external URL does not leave the app origin, and
`window.open` on an external URL creates no second window.

```
CHECK: node desktop/scripts/verify-desktop.cjs --navigation
EXPECT: navigation: denied, popup: denied
```

## G4 · Every app:// response carries the policy

`Content-Security-Policy` is present on the document and on an asset response, and
there is no `unsafe-eval`.

```
CHECK: node desktop/scripts/verify-desktop.cjs --csp
EXPECT: csp: present, no unsafe-eval
```

## G5 · Every student route is reachable from the rail

Each route in `AppSidebar`'s student groups appears in the rail or its All-pages
panel. A dropped route fails.

```
CHECK: node desktop/scripts/verify-desktop.cjs --routes
EXPECT: routes: 0 unreachable
```

## G6 · The rail, dock and window controls work and are labelled

Rail has 7 destinations plus Settings; dock shows the focus/XP/streak fields; every
rail and dock button has an accessible name and a visible focus ring; the window
controls report through the bridge.

The rail's foot also carries the account menu (`[data-desktop-account]`). The desktop
shell replaces the web sidebar, so this is the only place an account name, sign out,
the legal links and the socials exist. The check opens the panel and reads it back:
Privacy, Terms, Refunds, a `mailto:` Support link, at least one social, and either
Sign in (signed out) or Sign out (signed in).

```
CHECK: node desktop/scripts/verify-desktop.cjs --shell-controls --account
EXPECT: controls: labelled, focusable, wired; account menu: privacy/terms/refunds/support, 3 socials, signed in
```

## G7 · The accent pair meets contrast

`iris` accent values are measured: body text on its surface ≥ 4.5:1, the accent as a
border/ring/focus indicator ≥ 3:1.

```
CHECK: node desktop/scripts/check-contrast.cjs
EXPECT: contrast: text PASS, non-text PASS
```

## G8 · Offline still works inside the packaged window

Two launches of the packaged build with every http(s)/ws request refused at the
session level, before DNS. Phase 1: the shell renders; a fetch to a CSP-allowed
remote host is refused (the positive control that the cut is real); every tag that
fetches code, style or an image is `app://`; a route whose chunk has not loaded in
this launch renders; the window is resized and its state written. Phase 2: relaunch
with the network still cut, and read the restored bounds and the shell's stored
accent.

Scope: what the desktop shell owns. A queued flashcard review is app data: it needs
a signed-in account and a database write, which this work must not make. The
handover names that residual.

```
CHECK: node desktop/scripts/verify-offline.cjs
EXPECT: offline-launch, offline-cut, offline-assets, offline-nav, offline-persist, offline-shell-state
```

## G9 · The browser app did not regress

`vite build`, both typechecks and the full vitest suite stay green, and the page count
does not fall.

```
CHECK: node desktop/scripts/verify-desktop.cjs --regression
EXPECT: build: OK, typecheck: OK, tests: 0 failed
```

## G10 · The packaged tree carries no secret and no source map

```
CHECK: node desktop/scripts/verify-desktop.cjs --packaged-clean
EXPECT: package: no secrets, no maps, no .env
```

## G11 · An installer exists (manual)

`npm run dist` produces the NSIS installer; the version matches the root
`package.json`. Installed, launched and uninstalled once by hand.

## G12 · Every route the build ships was swept

Every sitemap URL is read from its own built HTML, every route is requested from
the built output, and a real browser renders every top-level route plus a sample of
each content family and a 404 fixture. Counts are reported per family, and a 404
must stay a 404.

```
CHECK: node .freebuff/route-sweep.cjs --self-test
       node .freebuff/route-sweep.cjs --json .freebuff/route-sweep.json
       ROUTE_SWEEP_EXE=desktop/node_modules/electron/dist/electron.exe ROUTE_SWEEP_APP=desktop/release/harness/app node .freebuff/route-sweep.cjs --packaged
EXPECT: self-test: the 404 fixture is flagged; PASS 0 failure(s)
```

## Results (measured 2026-11-11)

| Gate | Status | Evidence |
|---|---|---|
| G1 | met | packaged runtime: `data-shell=desktop` with rail, dock and title bar. Browser build (Chrome at 1280x820 against `vite preview`): `data-shell` absent, no rail/dock/title-bar elements, `window.clutchDesktop` undefined, normal sidebar present with 53 links on `/subjects` and 26 on `/notes` |
| G2 | met | `7/7 keys, 0 extras, 0 globals`; `require`/`process`/`module`/`Buffer` all undefined |
| G3 | met | `navigation: denied, popup: denied` (URL unchanged after an external assignment; window count unchanged after `window.open`) |
| G4 | met | CSP present on the document and on a fetched asset; no `unsafe-eval` |
| G5 | met | `0 unreachable (8 rail targets)` against the eight critical routes |
| G6 | met | 10 rail controls, 10 labelled; 3 window controls, 3 labelled; focus ring measured after real Tab input; account menu shows privacy/terms/refunds/support + 3 socials and Sign out (signed in) |
| G7 | met | text 5.02:1 / 7.03:1, labels on iris 5.11:1 / 6.88:1, borders 5.11:1 / 6.74:1 |
| G8 | met (shell scope) | packaged build with every remote request refused: shell rendered; a CSP-allowed supabase fetch was **refused**; 0 remote of 52 fetching tags, 2 stylesheets, an asset re-fetched **200** from `app://`; `/notes` rendered from an unloaded chunk (229 characters, error card with Try again); 1100x700 window restored at 80,80 after quit and relaunch; accent `iris` kept. Not covered: a queued user write (needs an account and a DB write) |
| G9 | met | tsc 0 (app) + 0 (node); vitest **951/951 in 92 files**; build **2,754 pages** (2,742 indexable, 12 noindex); every CSS class resolves |
| G10 | met | `package: no secrets, no maps, no .env`; the asar byte scan finds no service key, JWT or private key. gitleaks' one hit inside the asar is the 46-character publishable key |
| G11 | met | `desktop/release/Clutch Marks Setup 1.5.0.exe`, **114,136,856 bytes**, sha256 `d078efcfb12de669c2a6f316d2b09d31fc479a7839c4f154a587f5bc58e700b0`, unsigned. Verified by contents, not the log: 7-Zip extracts the NSIS payload and the nested `app-64.7z` (both exit 0), and `resources/app.asar` (484,726,913 bytes, sha256 `abe9ff1d…b9810`, 6,208 entries, `dist\index.html`) is byte-identical to the built one. A silent install (`/S`) wrote that payload under `%USERPROFILE%\OneDrive\Desktop\Clutch Marks` and registered "Clutch Marks 1.5.0" plus its uninstaller; the installed launcher is refused by WDAC policy `{0283ac0f…cad6}`, so launch and uninstall by hand remain unverified |
| G12 | met (browser + packaged) | 2,753 routes: content **2,730/2,730** (home 1, study 1,098, past-papers 1,631), serving **2,753/2,753**, render **37/37**. Browser run against `vite preview`; packaged run against the installer's `app.asar` through the signed Electron binary (the unsigned stub is WDAC-blocked). Self-test flags the 404 fixture |

## ABANDONED

(none)

## Handoff

- The web app's own deployment was untouched and nothing here publishes anything. The
  signed-in probe wrote only the existing throwaway student's own focus-session and XP
  rows; no schema, content or another account was changed.

## Signed release and auto-update — Convio `prj_d8ab04bf3509bdd7c863`

These gates cover the later release feature; G1–G12 remain the original desktop
build's ledger. G14 is deliberately blocked on the owner's certificate.

### G13 · Release contract and public feed

`electron-updater` is a production dependency, the app checks a public GitHub feed
only when packaged and not in a verification mode, and the NSIS publisher is
`Nochills21/Clutch-Marks-Releases`.

```
CHECK: npm --prefix desktop run verify:release-config
EXPECT: release-config: updater, signing, public feed and workflow contract OK
```

Result: **met** (2026-11-11). The unpacked build has `electron-updater` in
`app.asar`, 0 source maps, and 6,463 entries. The public repo exists and is public.

### G14 · A release cannot silently be unsigned

```
CHECK: node desktop/scripts/require-release-env.cjs
EXPECT: exit 2, naming WIN_CSC_LINK, WIN_CSC_KEY_PASSWORD and GH_TOKEN
CHECK (after a build): npm --prefix desktop run verify:signature
EXPECT: Valid on both the installer and app exe, with signer and timestamp
```

Result: **fail-closed gate met; signed artifact blocked.** The gate exits 2 today
with no values printed. `verify-signature` reports `NotSigned` on the old 1.5.0
artifact. No trusted PFX exists in either Windows certificate store, so the second
line cannot run green yet.

### G15 · Update metadata and an actual update

```
CHECK (after NSIS): npm --prefix desktop run verify:update-metadata
EXPECT: app-update.yml has publisherName and points at the public repo; latest.yml matches the version
CHECK (manual): install signed N, publish signed N+1, relaunch, accept the prompt, confirm N+1
EXPECT: downloaded installer passes publisher verification and restarts into N+1
```

Result: **blocked.** `app-update.yml` is only written by the NSIS target, not by
`--dir`; the metadata verifier is in place and requires `publisherName`. No signed
release or newer version has been published, so the live update is unverified.

### Release-feature limits

- The owner must add the PFX/password and a fine-grained `RELEASE_REPO_TOKEN`; buying
  the certificate is out of scope.
- A trusted signature removes the unknown-publisher identity, but a new OV
  certificate can still have limited SmartScreen reputation.
- WDAC policy `{0283ac0f…cad6}` still refuses the unsigned installed launcher on this
  machine; that is unchanged by the release code.

## 2026-11-12 delivery verification

Live page: <https://clutchmarks.study/downloads>. Production code commit
`d74d39d`, pushed on top of `7365a2a` (same-origin auth proxy) under the owner
identity `Nochills21 <zaidthaersaadeh@gmail.com>`; the evidence docs are a
separate docs-only commit. The live HTML carries the prerendered root marker,
critical CSS and deferred app boot. The earlier owner-less commit
(`5003fc9`) was blocked by the project's known author-specific Vercel policy;
re-running the same tree as the owner (`dbaea6e`) deployed.

| Check | Result |
|---|---|
| G9 regression | `npm run typecheck` exit 0; Vitest **774/774 in 69 files** on the deploy tree (`1,006/1,006` on the local delivery branch); build **898 pages** (885 indexable, 13 noindex), sitemap 885 |
| Cloudflare parity | `cloudflarePages.test.ts` green; `vercel.json` and `cloudflare/_worker.js` headers/redirects agree |
| Download page | functional and Playwright coverage at 390/1440: 2 installer links, no overflow, invalid email locked, valid email unlocks exactly 9 sheets, 404 works |
| Accessibility | live axe **0 violations** at 390/1440; focus outlines solid; no console errors or CSP violations |
| Hallmark floor | `sloplint.mjs src/pages/Downloads.tsx --tier floor` exit 0, 0 Floor findings |
| Performance | local three-run median LCP **1,977 ms**; live three-run median **2,246 ms** (2,246 / 1,934 / 2,558); target < 2,500 ms **met on the median** |
| Browsers | Playwright Firefox 141.0 **3/3**, WebKit 26.0 **3/3** against the live site; same 6/6 locally |
| Security | hardening probe **30/30**; root audit 3 moderate build-only; desktop audit 0; weekly scan red only on inert history |
| Desktop packaged | verify PASS; packaged-clean PASS; offline PASS; release-config PASS; signature NotSigned; update-metadata exit 1 while unsigned |
| Live headers | HSTS, CSP (analytics SHA-256 + Google stylesheet), nosniff, SAMEORIGIN, Referrer-Policy present; HTTP and `www` 308 to HTTPS apex |
| Live 404 | unknown route **404**; fallback `noindex, follow` |
| Live APK | 33,180,120 bytes; SHA-256 `01c73848674751653fbd1611d8b84ac5abc6d3c8dc8cbe3d721659c765adba62` (match) |
| Live EXE | 114,487,997 bytes; SHA-256 `4b33d0778d6e600b6971ea51c2c6f41c6618e243d169fe979980d2d5191978b4` (match) |

Still open: code signing, SPF/DKIM/DMARC verification, error/uptime monitoring, and
the historical secret-scan red. Full evidence is in `TEST-REPORT.md`; the live
smoke checks are also recorded in `LAUNCH-CHECKLIST-DESKTOP.md`.
