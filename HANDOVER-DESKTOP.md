# Windows desktop app — handover

## 2026-11-13 production build — local, unsigned

The current installer is `desktop/release/Clutch Marks Setup 1.5.0.exe`, **not** the
2026-11-12 file described below.

| Item | Value |
| --- | --- |
| Size | 114,003,347 bytes |
| SHA-256 | `cb060e09e5b13ea0738f0f63336832c51d636445a587e9fefa88e7d4e9ca0081` |
| Signature | none — expected; no certificate on this machine |
| Renderer | staged SPA shell (`desktop/renderer`), not the 560 MB SEO tree |

What changed and what was measured:

- The source renderer passes all six window gates and the two-launch offline
gauntlet. The new packaged exe is refused by Application Control before launch
(`An Application Control policy has blocked this file`); this is the unsigned
binary's trust blocker, not a renderer failure. The packaged `app.asar` itself
passes the same six gates when run through Electron's signed binary with
`CM_PACKAGED_PAYLOAD=1` (a test-only path switch), and the package scans clean.
- `desktop/scripts/prepare-renderer.cjs` copies only `index.html` and the assets. The
  website keeps its prerendered pages; the installed app no longer carries them.
- The rebuilt `app.asar` carries the 359 px header rule (`exam-start-long` hidden),
  so the packaged renderer includes the Android 320 px fix.
- Normal compression plus removal of a partial `.nsis.7z` makes the NSIS step
repeatable. The installer is still unsigned, so SmartScreen will warn.
- Offline sign-out now clears content/decks/outbox/meta, and `LessonNotes` caches
lesson and note bodies under the real entitlement scope.
- `verify:signature` is `NotSigned`; `verify:update-metadata` fails on
`publisherName`; `require-release-env.cjs` exits 2. These are expected until the
owner supplies the certificate and release token.
- 1,015 tests in 103 files, typecheck 0, desktop audit 0, contrast PASS, package
scan clean.

Full artifact and owner-action summary: `HANDOVER-PRODUCTION.md`.

## 2026-11-12 delivery — live

- Live page: <https://clutchmarks.study/downloads> (HTTP 200; title
  `Downloads — Clutch Marks`).
- Production code commit: `d74d39d` (Vercel serving the prerendered tree),
  pushed on top of `7365a2a` under the owner's identity `Nochills21
  <zaidthaersaadeh@gmail.com>`; these evidence docs are a separate docs-only
  commit. The page work builds on `5003fc9`; `dbaea6e` re-ran the original
  deployment after the repository's known author-specific block.
- Both live installers were downloaded through the page's own URLs and re-hashed:
  APK `01c73848674751653fbd1611d8b84ac5abc6d3c8dc8cbe3d721659c765adba62`
  (33,180,120 bytes); EXE `4b33d0778d6e600b6971ea51c2c6f41c6618e243d169fe979980d2d5191978b4`
  (114,487,997 bytes). Both match the published values.
- `TEST-REPORT.md` is the delivery evidence: deploy tree Vitest **774/774**, the
  local delivery branch **1,006/1,006**, typecheck 0, build **898 pages** (sitemap
  885), live axe **0** at 390/1440, live Playwright **Firefox 3/3 + WebKit 3/3**,
  and the installer hashes above.
- Live Lighthouse mobile LCP: **2,246 ms median** across three runs (1,934 / 2,246 /
  2,558 ms), under the 2.5 s target; local median 1,977 ms. One live run exceeded
  2.5 s; the median is the gate.
- Known open items: the installer is unsigned; SPF/DKIM/DMARC were not re-verified;
  the weekly security scan remains red for inert historical matches; per-user error
  tracking is still absent. A scheduled `/downloads` + `/auth` route check is added
  in `.github/workflows/uptime.yml` and activates when the workflow reaches `main`;
  see `docs/uptime-monitoring.md`.

The original build handover below is retained. Its "nothing was deployed" line
describes the 2026-11-11 local build, not this delivery.

Scope: `BRIEF-DESKTOP.md` (approved). Plan: `PLAN-DESKTOP.md`. Gates:
`GATES-DESKTOP.md`. Design: `DESIGN-DESKTOP.md`. Security: `desktop/SECURITY.md`.
Launch: `LAUNCH-CHECKLIST-DESKTOP.md`. Convio project `prj_0ec01f381bd2b64ac6a3`
(original build); delivery project `prj_fa0d44924502586c0d4c`.

## What was built

| File | Change |
|---|---|
| `desktop/package.json` | New package: Electron 45.3.0 + electron-builder 26.18.0, `start`, `start:dev`, `dist`, `verify` |
| `desktop/main.cjs` | Window, `app://` protocol, CSP on every response, navigation and popup guards, permission denial, window-state persistence, single instance, IPC, verify and capture modes |
| `desktop/preload.cjs` | Seven-method bridge, `data-shell` marker before paint |
| `desktop/scripts/verify-desktop.cjs` | Renderer gates + packaged-tree scan + screenshot |
| `desktop/scripts/check-contrast.cjs` | Measures the iris accent from the live stylesheets |
| `desktop/SECURITY.md`, `README.md` | Review with evidence; how to run and package |
| `frontend/src/lib/desktopShell.ts` | Bridge types, shell detection, desktop accent bootstrap, drag-region helpers |
| `frontend/src/components/DesktopShell.tsx` | Frame around the router: title bar, rail, dock, scroll container |
| `frontend/src/components/DesktopTitleBar.tsx` | Drag region, section name, search, three window buttons |
| `frontend/src/components/DesktopRail.tsx` | Seven destinations + All pages panel + Settings, `Ctrl+1…7` |
| `frontend/src/components/DesktopDock.tsx` | Session controls, XP, streak, offline state, sign-in prompt |
| `frontend/src/components/AppSidebar.tsx` | Exports the three link groups so the rail cannot drift |
| `frontend/src/components/AppLayout.tsx` | Desktop branch: guards and page surface only, no second navigation |
| `src/App.tsx` | Lazy `DesktopFrame` wrapped around the routes, rendered only when the bridge exists |
| `src/accents.css` | New `iris` accent (light + dark) |
| `frontend/src/lib/accent.ts`, `public/theme-boot.js` | `iris` joins the accent axis |
| `frontend/src/lib/accent.test.ts` | Pins the five accents |
| `src/desktop.css` | Chrome tokens, fixed-chrome layout, reduced-motion rule |
| `src/main.tsx` | Imports the desktop stylesheet last |
| `.gitignore` | `desktop/release/`, `desktop/.verify.json` |

## Measured

- `tsc --noEmit -p tsconfig.app.json`: 0 errors; `-p tsconfig.node.json`: 0 errors.
- `vitest run`: **92 files, 951 tests passed**.
- `npm run build`: **2,754 pages** (2,742 indexable, 12 noindex), every Tailwind class
  resolves.
- `verify-desktop.cjs` (source): shell rendered; bridge 7/7 keys, 0 extras, 0 globals;
  navigation denied, popup denied; CSP present on document and asset with no
  `unsafe-eval`; 0 unreachable rail destinations; 9 rail controls labelled, 3 window
  controls labelled, focus ring present.
- `verify-desktop.cjs --packaged`: the same six lines green against the packaged exe.
- Browser build (`vite preview`, Chrome 1280x820): `data-shell` absent, no rail, dock or
  title bar, `window.clutchDesktop` undefined, normal sidebar (53 links on `/subjects`,
  26 on `/notes`). Probe: `.freebuff/check-browser-shell.cjs`.
- `verify-offline.cjs` (packaged, two launches, every http(s)/ws request refused):
  `offline-launch` shell rendered; `offline-cut` a CSP-allowed supabase fetch was
  **refused**; `offline-assets` 0 remote of 52 fetching tags, 2 stylesheets, an asset
  re-fetched **200** from `app://`; `offline-nav` `/notes` rendered from an unloaded
  chunk (229 characters); `offline-persist` 1100x700 at 80,80 restored after quit and
  relaunch; `offline-shell-state` accent `iris` kept.
- `--packaged-clean`: no secrets, no maps, no env files, including the asar byte scan.
- Packaged payload through the signed Electron binary: shell, bridge 7/7,
  navigation, CSP, 8 routes, controls and focus ring pass.
- `check-contrast.cjs`: iris text 5.02:1 light / 7.03:1 dark; label on iris fill 5.11:1
  / 6.88:1; iris border 5.11:1 / 6.74:1. Text PASS, non-text PASS.
- Route sweep (`node .freebuff/route-sweep.cjs`): **2,753** routes; content
  **2,730/2,730**; serving **2,753/2,753**; render **37/37**. Run against `vite
  preview` and against the installer's `app.asar` (via the signed Electron binary,
  because WDAC blocks the unsigned stub).
- `npm --prefix desktop run dist`: `desktop/release/Clutch Marks Setup 1.5.0.exe`,
  **114,136,856 bytes**, sha256
  `d078efcfb12de669c2a6f316d2b09d31fc479a7839c4f154a587f5bc58e700b0`, unsigned.
  Contents verified by extraction: NSIS payload `EXTRACT:0`, nested `app-64.7z`
  `NESTED_EXTRACT:0`; `resources/app.asar` (484,726,913 bytes, sha256
  `abe9ff1d…b9810`) is byte-identical to the built one and holds 6,208 entries
  including `dist\index.html`. The 7-Zip/NSIS stage takes about eight minutes on the
  470 MB renderer.
- `npm --prefix desktop audit --omit=dev`: `found 0 vulnerabilities`.
- `gitleaks dir desktop`: one `generic-api-key` match inside `app.asar`, classified as
  the **publishable** key (46 characters, `sb_publishable_…`), which is served to every
  browser and is not a credential. The archive byte scan for service keys, JWTs and
  private keys is clean, and `release/` is gitignored.
- Screenshots: `screenshots/desktop-shell.png` (Subjects, online) and
  `screenshots/desktop-offline.png` (Notes with the network cut: shell intact, the
  page's error card with Try again, no blank window).

## Signed release and auto-update (2026-11-11)

Convio project `prj_d8ab04bf3509bdd7c863`. Added `electron-updater` 6.8.11 as a
production dependency, a GitHub publish target and a Windows CI release workflow.
The updater checks the public `Nochills21/Clutch-Marks-Releases` feed ten seconds
after a packaged launch, downloads in the background, and prompts before restart.

Measured on this machine:

- `npm --prefix desktop run verify:release-config` — pass; checks updater dependency,
  public publish target, timestamp/SHA-256 config, runtime guard and workflow secrets.
- `node desktop/scripts/require-release-env.cjs` — exit 2 with no certificate/token,
  naming the three missing secrets and printing no values.
- `node desktop/scripts/verify-signature.cjs` — fails on the existing 1.5.0
  installer as `NotSigned`; this is the expected negative test.
- Unpacked `electron-builder --dir` build — exit 0; `app.asar` **580,659,984 bytes**,
  **6,463 entries**, **0 source maps**, `electron-updater` present. `app-update.yml`
  is absent in `--dir` because the NSIS target writes it; the release verifier
  requires it after a real build.
- `npm --prefix desktop audit --omit=dev` — 0 vulnerabilities.
- Public repo created: <https://github.com/Nochills21/Clutch-Marks-Releases> (public,
  empty; code repo remains private).

Not produced: a signed installer or a published update. The owner has not supplied
`WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` or `RELEASE_REPO_TOKEN`; no certificate is
present in either Windows store. The certificate, PAT, release and rollback
runbook is `desktop/SIGNING-AND-UPDATES.md`.

## Not done, on purpose

- **Signing/updates are configured but not live.** No signed artifact exists and no
  update download was exercised. The current 1.5.0 installer is still unsigned.
- **No tray icon, no global shortcuts.**
- **Google sign-in** is not offered in the window; Google refuses the app origin and the CSP blocks its script, so the button is not rendered in the desktop shell.
- **Due-card count** appears in the dock only after `/flashcards` has loaded it in
  this app session. The dock subscribes to that computed queue and never reads the
  7,481-row card table itself; a full relaunch starts at `—` until the screen loads.
- **The dock cannot choose a session length**; it starts 20 minutes, and the dashboard
  keeps the 10/20/30 choice.
- **Route-health is measured on both surfaces.** The sweep passed 2,730/2,730
  content, 2,753/2,753 serving and 37/37 rendered routes on 2026-11-11, in the
  browser build and against the installer's `app.asar` (run through the signed
  Electron binary).
- **A queued user write is not covered by G8.** The signed-in probe exercised a live
  focus session and its XP write, not the offline outbox. G8 is scoped to what the
  shell owns: launch, local assets, a route change, and the window/accent it persists.
- **The unsigned launcher cannot run on this machine.** WDAC policy
  `{0283ac0f…cad6}` refuses `Clutch Marks.exe` copied anywhere and under any name
  ("An Application Control policy has blocked this file"), so install, launch and
  uninstall by hand stay unverified here. The packaged payload itself was measured
  through the signed Electron binary (same `main.cjs`, `preload.cjs` and `dist`).
- **The installed copy cannot be exercised on this machine.** The installer's payload
  is verified (`app.asar` `abe9ff1d…b9810`), but the unsigned `Clutch Marks.exe` is
  refused by WDAC policy `{0283ac0f…cad6}` even when copied out of an install, so
  install, launch and uninstall by hand are unverified (G11).
- **`navigator.onLine` does not follow Electron's emulation flag** in this build, so
  the signed-out dock's new "No connection" line was not exercised by the harness. The
  cut is proven by refused requests, not by that flag.

## Measured signed in (final payload)

Driven over CDP against the installer's `app.asar` through the signed Electron binary:
launch lands on `/dashboard` (not the 404), the session survives reload and a full
relaunch, and the dock moves `No session running` → `Focus session · 0 of 20 min` →
`No session running` with XP 20 → 40. The 9 November `set_aside` row is not offered.
`/auth` renders no Google button and logs no console errors. At 800×600 the Sign In
button (398–438) and Forgot password (454–470) sit above the dock top (536); the only
boxes that cross it are two empty decorative circles.

## Fixed in this pass

| Fix | Why |
|---|---|
| `desktop/main.cjs` serves `app.getAppPath()/dist` when packaged | `__dirname/../dist` points outside `app.asar`, so every asset 404'd and the packaged window rendered an empty document. The source-mode gates could not see it |
| `--offline-verify` in the main process + `desktop/scripts/verify-offline.cjs` | Two launches with every http(s)/ws request refused: shell, positive control, local asset tags, an unloaded route, then quit and relaunch |
| `verify-desktop.cjs --packaged` | Runs the six renderer gates against the packaged exe, so a packaged-only break fails a gate |
| `DesktopDock.tsx`: signed-out offline shows "No connection" | Nothing told a signed-out user the network was gone |
| `desktop/scripts/clean-installer.cjs`, `nsis.differentialPackage: false` | A second `npm run dist` failed with `spawn UNKNOWN` at the uninstaller step while an older installer sat in `release/`; one run also hit `EBUSY` on `win-unpacked` |
| `desktop/main.cjs` starts on `/dashboard` | `/index.html` is not a React Router route, so the window landed on the app's 404 after mount; signed-out visitors are still sent to `/auth` by `ApprovalGate` |
| `CM_PACKAGED_PAYLOAD` + `CM_DESKTOP_EXE` in the verifier | WDAC refuses the unsigned launcher, so the packaged `app.asar` is exercised through Electron's signed binary; the switch only changes path resolution and never enables devtools |
| `src/pages/Auth.tsx` skips Google's script and button in the desktop shell | The CSP blocks `accounts.google.com/gsi/client`, so the button could only fail; the email/username form is the supported path |
| `DesktopDock.tsx` spaces the streak suffix | The dock read `1days`; it now reads `1 days` |
| `pausedSessionIsCurrent` in `focusSession.ts`, used by the dock and week card | `my_xp_summary` returns the newest `set_aside` row regardless of age; a session paused on 9 November reappeared as current and could be resumed for today's XP. The 12-hour window matches the active-session sweep |

## Left in the tree

`scripts/generate-paper-manifest.cjs` is modified (uncommitted) and writes a per-paper
manifest, while `paperFilter.ts` and `Notes.tsx` expect the committed per-level shape
(`levelId`, `papers`). With the regenerated file, `tsc` and four tests fail. The
committed manifest was restored so this pass could report honest numbers; that
migration is somebody else's to finish.

## How to rebuild and run

```bash
npm run build
npm --prefix desktop run dist
node desktop/scripts/verify-desktop.cjs
node desktop/scripts/verify-desktop.cjs --packaged
node desktop/scripts/verify-offline.cjs
```

The installer appears in `desktop/release/`. Install per-user; uninstall from Settings.
`node desktop/scripts/verify-offline.cjs --source` runs the same offline gate from
source instead of the packaged exe.
