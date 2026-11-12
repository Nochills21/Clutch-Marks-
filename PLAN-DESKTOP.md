# Plan — Clutch Marks Windows desktop app

Source of truth for scope: `BRIEF-DESKTOP.md` (approved). This file is the build
order. A task is done when its check printed the expected thing, not when the code
compiles. Acceptance gates live in `GATES-DESKTOP.md`.

Initial Convio project `prj_0ec01f381bd2b64ac6a3`; delivery pass `prj_fa0d44924502586c0d4c` (web-app, 2026-11-12).

Nothing here changes a route, a paid gate, an RPC, or the database. The renderer is
the app that already exists; `desktop/` is the only new package.

## What the code does today (measured, not assumed)

- `src/main.tsx` mounts React into `#root`; `public/theme-boot.js` writes
  `html[data-skin|data-accent|class]` before first paint from localStorage.
- `frontend/src/components/AppLayout.tsx` is the shell: `SidebarProvider` +
  `AppSidebar` + sticky top bar (SidebarTrigger, SearchPalette, ThemeToggle,
  NotificationCenter) + `max-w-[1400px]` routed content. It renders for signed-out
  visitors on public content paths.
- Navigation data is one array per role in `AppSidebar.tsx` (`studentLinkGroups`,
  `adminLinks`, `parentLinks`). A rail that hard-codes its own list would drift from
  the sidebar, so the rail reads these groups.
- Appearance is two independent axes: `next-themes` owns light/dark, `SkinProvider`
  owns `data-skin` (classic|studio), `AccentProvider` owns `data-accent`
  (gold|crimson|emerald|royal, palettes in `src/accents.css`, storage key
  `clutch-marks-accent`). A new accent is one entry in three places: `accents.css`,
  `ACCENT_IDS`/`ACCENTS` in `frontend/src/lib/accent.ts`, and the `ACCENTS` array in
  `public/theme-boot.js` (`accent.test.ts` pins the key and the order).
- Focus sessions already exist end to end: `useXP()` reads `my_xp_summary`
  (which carries `today_active_session`, `paused_session`, `xp_today`, `streak`),
  and `FocusSession.tsx` owns start/pause/finish plus the 5-minute heartbeat. The
  dock renders that state; it must not start a second timer or a second heartbeat.
- Offline is built: `frontend/src/lib/offline/{db,cache,outbox,useOnline}.ts` and
  `OfflineSync`/`OfflineStrip`; `useOnline(userId)` exposes `{online, pending,
  refresh, flushNow}`. Notes cache through `contentBodies.ts`.
- The web app's security headers live in `vercel.json` (CSP with `script-src 'self'`,
  `connect-src` limited to Supabase/Plausible/pwnedpasswords). An Electron window
  receives none of them, so the same policy has to be applied to the app protocol.
- `mobile/` is the precedent for a second package: its own `package.json`, scripts,
  and no change to the web app's dependencies. `desktop/` follows that shape.

## Milestones

Each milestone ends with a working app. No half-built layer is left behind.

### M1 — The window opens the real app (vertical slice)

- [ ] M1.1 `desktop/package.json` + `desktop/main.cjs`: BrowserWindow 1280×820,
      `minWidth` 940, `contextIsolation: true`, `nodeIntegration: false`,
      `sandbox: true`, `backgroundThrottling: false` (the focus heartbeat must not be
      starved by a background window). Verify: `verify-desktop.cjs` asserts the
      webPreferences values from inside the main process.
- [ ] M1.2 App protocol: register `app://` as standard + secure, serve `dist/`
      (fallback to `index.html` for extension-less paths), correct MIME types.
      Verify: `app://clutchmarks/index.html` answers 200 and `/assets/*.js` answers
      `text/javascript`; a request for `/../` is refused.
- [ ] M1.3 Build wiring: `npm run build` output (`dist/`) is what the window loads;
      a dev script points the same window at `http://localhost:8080` for iteration.
      Verify: packaged check loads `dist/`, dev check loads the dev server.
- [ ] M1.4 CSP and headers on every `app://` response, matching `vercel.json` minus
      the web-only hosts. Verify: response headers asserted; a missing
      `Content-Security-Policy` fails the check.
- [ ] M1.5 Preload bridge, exactly: `minimize`, `maximize`, `close`, `isMaximized`,
      `onWindowState`, `openExternal`, `version`. No `ipcRenderer`, no `require`, no
      `process` exposed. Verify: key set equals the allowlist, and a probe for
      `window.require`/`window.process`/`window.clutchDesktop.ipcRenderer` is absent.
- [ ] M1.6 Window chrome: `frame: false` + `titleBarOverlay` (native buttons keep
      Snap Layouts), a drag region, double-click-to-maximise, and persisted
      size/position/maximised state in `userData`. Verify: relaunch restores the
      geometry; `isMaximized()` round-trips through the bridge.
- [ ] M1.7 Single instance, and a second launch focuses the first window.
      Verify: two spawns, one window.

### M2 — The desktop shell (the look)

- [ ] M2.1 `iris` accent: `src/accents.css` (light + dark), `accent.ts`
      (`ACCENT_IDS`, `ACCENTS` entry), `theme-boot.js`. Verify: `accent.test.ts`
      still passes and a contrast script prints the measured ratios.
- [ ] M2.2 `html[data-shell="desktop"]` is set by the preload (before React paints)
      when `window.clutchDesktop` exists, so the shell is CSS-only on top of the same
      bundle. The browser build never sets it. Verify: built app in Chrome has no
      `data-shell`; packaged app has `desktop`.
- [ ] M2.3 `DesktopRail.tsx`: 56 px icon rail, destinations from the existing link
      groups, `aria-label` + tooltip per icon, `Ctrl+1…9`, active state, and an
      "All pages" panel listing every remaining route. Verify: every student route in
      the sidebar groups is reachable from the rail or that panel (a route the rail
      drops fails the check).
- [ ] M2.4 `DesktopDock.tsx`: current focus session (topic, elapsed, start/pause/
      finish), XP today, streak, due cards, offline pending. Reads `useXP` and
      `useOnline`; owns no timer of its own. Verify: dock renders the same
      `active_session` the dashboard shows, and a paused session offers resume.
- [ ] M2.5 `DesktopShell.tsx` + `AppLayout` branch: desktop shell replaces the
      sidebar/top bar only when `data-shell="desktop"`; the browser path is
      byte-identical in behaviour. Verify: existing vitest suite green; a DOM probe
      on the browser build shows no rail.
- [ ] M2.6 Tokens and glass: `--desk-*` in `:root` and `html[data-shell="desktop"]`,
      translucent rail/dock/title bar over an opaque base, no translucency behind
      body copy or the note reader. Verify: no literal colour in the new components
      (grep) and the contrast script passes on the shell pairs.
- [ ] M2.7 States and motion: hover/focus-visible/active/disabled on every control,
      one entrance per navigation, `prefers-reduced-motion` honoured. Verify: probe
      asserts a focus ring exists on rail + dock controls.

### M3 — Offline and session behaviour in the desktop window

- [ ] M3.1 The dock's pending count comes from the outbox, and `OfflineSync` flushes
      on reconnect. Verify: with the network cut, a flashcard rating increments the
      dock count; restoring the network flushes it to zero and the write lands.
- [ ] M3.2 Session truth: a signed-out or expired session shows the reason in the
      shell rather than an empty rail. Verify: forced-expiry probe on a throwaway
      account renders the reason card.
- [ ] M3.3 No secret, and no key, is added to `desktop/`. Verify:
      `node .freebuff/check-retired-keys.cjs --strict` unchanged, plus a grep for
      `sb_secret`/`service_role`/`eyJ` in `desktop/`.

### M4 — Packaging

- [ ] M4.1 `electron-builder` config: NSIS x64 installer + unpacked dir, app id
      `study.clutchmarks.desktop`, product name "Clutch Marks", icon from the
      existing brand assets, version from the root `package.json`.
      Verify: `npm run dist` produces the installer; `verify-desktop.cjs --packaged`
      passes against the unpacked build.
- [ ] M4.2 The packaged app contains no source map, no `.env`, no `node_modules`
      of the web app. Verify: an unpacked-tree listing check that fails on a match.
- [ ] M4.3 Installer run-through on this machine: install, launch, sign in, uninstall.
      Verify: manual, with the artefact path and version recorded.

### M5 — Security review (Convio stage 7)

- [ ] M5.1 Walk `desktop/SECURITY.md`: navigation denied, `window.open` denied or
      externally opened after allowlist, `webSecurity` on, devtools closed in
      production builds, no remote module, no `shell.openExternal` on unvalidated
      input, protocol path traversal refused, CSP present, no secrets in the package.
- [ ] M5.2 Probe the live app for the same list from inside the renderer.
      Verify: `verify-desktop.cjs --security` prints one line per control.
- [ ] M5.3 Re-run the repo's own gates that this work could affect:
      `check-retired-keys`, `probe-security-hardening`, and the gitleaks pre-commit
      hook on the staged diff.

### M6 — Test thoroughly, then ship (Convio stages 8 and 9)

- [ ] M6.1 `tsc --noEmit` (both configs) clean; `vitest run` green; `npm run build`
      unchanged page count.
- [ ] M6.2 Packaged-app journeys driven over CDP: cold start → sign in → dashboard;
      rail → note → reader; rail → flashcards → rate a card; dock → start focus →
      finish; window controls; reload keeps the session. Measured 2026-11-11:
      launch → dashboard, sign-in, notes/subjects/flashcards lists, dock start/finish,
      reload and relaunch all pass; a flashcard rating and the window buttons are
      still unexercised.
- [x] M6.3 Route sweep: `.freebuff/route-sweep.cjs` on the built app and the
      installer's `app.asar` — 2,753 routes, content 2,730/2,730, serving
      2,753/2,753, render 37/37; the shell is absent in the browser run.
- [ ] M6.4 `LAUNCH-CHECKLIST-DESKTOP.md`: what ships, what is unsigned, what a user
      must know, and the exact commands to rebuild.
- [ ] M6.5 Handover: `HANDOVER-DESKTOP.md` with the artefact path, the version, the
      checks that ran and their numbers, and everything left undone.

## Convio stage checkpoints

- [x] **Stage 1 — Discover**: brief written and approved.
- [x] **Stage 2 — Plan**: this file, plus `GATES-DESKTOP.md`.
- [x] **Stage 3 — Design**: tokens, type, layout, motion settled before screens.
- [x] **Stage 4 — Scaffold**: `desktop/` created, Electron installed, the window
      opens and renders the app.
- [x] **Stage 5 — Data and auth**: no schema change; the app's own auth runs inside
      the packaged window (signed-out and signed-in states measured; the session
      survives reload and relaunch).
- [x] **Stage 6 — Build features**: M2–M3.
- [x] **Stage 7 — Security review**: M5.
- [x] **Stage 8 — Test thoroughly**: M6.1–M6.3.
- [x] **Stage 9 — Ship**: M4 and M6.4–M6.5.

All nine Convio stages were advanced with `next_stage`; the artefact for each is
`BRIEF-DESKTOP.md`, this file plus `GATES-DESKTOP.md`, `DESIGN-DESKTOP.md`,
`desktop/SECURITY.md`, `LAUNCH-CHECKLIST-DESKTOP.md` and `HANDOVER-DESKTOP.md`.

## Task status after the G8 pass (measured 2026-11-11)

Met and measured: M1.2–M1.6, M2.1–M2.7, M3.3, M4.1–M4.2, M5.1–M5.3, M6.1,
M6.3, M6.4–M6.5. See the results table in `GATES-DESKTOP.md` for the numbers.

Still open, with the reason:

- **M1.7 single instance** — the code path exists; two simultaneous launches were
  not measured.
- **M3.1 queued review offline** — needs a signed-in account and a write to the live
  database, which this work is not allowed to make. The shell owns no user content.
- **M3.2 session truth** — a forced-expiry probe needs a throwaway account; the
  signed-out shell state is what was measured.
- **M4.3 / G11 install, launch, uninstall by hand** — the installer exists and its
  payload is verified by extraction, but the unsigned exe is refused by WDAC policy
  `{0283ac0f…cad6}` on this machine, so launch and uninstall by hand are unverified.
- **M6.2 signed-in journeys over CDP** — partly measured: launch, sign-in, the
  notes/subjects/flashcards lists, dock start/finish, reload and relaunch pass. A
  flashcard rating and the window controls are still unexercised.

## Delivery pass — 2026-11-12

This pass does not add product features. It closes the release around the already-built
1.5.0 artifact.

- [ ] D1 Point `src/pages/Downloads.tsx` at the public GitHub release assets and
      remove the local binaries from `public/downloads`. Verify: source contains the
      two `v1.5.0-downloads` URLs; `dist/downloads` has no APK/EXE.
- [ ] D2 Run this pass's desktop evidence: `verify-desktop.cjs --packaged`,
      `verify-offline.cjs`, `--packaged-clean`, `check-contrast.cjs`, release config,
      `npm --prefix desktop audit --omit=dev`, focused web tests, typecheck, build.
- [ ] D3 Record the commands and results in `GATES-DESKTOP.md`,
      `desktop/SECURITY.md`, `LAUNCH-CHECKLIST-DESKTOP.md` and `HANDOVER-DESKTOP.md`
      with the 2026-11-12 date; close Convio stages 7, 8 and 9 on those measurements.
- [ ] D4 Commit the desktop source and the download-page change without staging the
      unrelated dirty worktree. Push the deploy change to the repository's existing
      `main` pipeline, watch the deployment, then fetch the live `/downloads` page.
- [ ] D5 Follow both live installer buttons and re-hash the files against
      APK `01c73848674751653fbd1611d8b84ac5abc6d3c8dc8cbe3d721659c765adba62` and
      EXE `4b33d0778d6e600b6971ea51c2c6f41c6618e243d169fe979980d2d5191978b4`.
      If push or deploy authorization is missing, stop and name the exact blocker.

## Risks and the answer to each

| Risk | Mitigation |
|---|---|
| Supabase auth refuses the `app://` origin | M1.2 spike runs before M2; fallback is a loopback static server, decided by measurement |
| The desktop shell drifts from the sidebar's route list | Rail reads the existing link groups; a route-reachability check fails if one is dropped |
| A second focus timer or heartbeat in the dock | The dock reads `useXP` and calls the same `gamification` helpers; `FocusSession.tsx` stays the only timer owner |
| Glass over body text hurts readability | Translucency is limited to rail/dock/title bar; the reader stays on opaque surfaces; contrast is measured |
| `titleBarOverlay` differs across Windows versions | Native buttons are the fallback: if the overlay is unsupported the window falls back to a frame rather than a bar with no controls |
| The browser build regresses | One bundle, one test suite; the browser path is asserted to have no shell |
| An unsigned installer alarms the user | Documented in the launch checklist and in the app's own handover, with the exact rebuild commands |
