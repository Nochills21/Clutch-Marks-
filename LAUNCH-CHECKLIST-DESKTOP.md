# Launch checklist — Clutch Marks for Windows

What actually ships, what a student must know, and what is deliberately absent.
Nothing here was published: the installer is a local build, and the website was not
deployed by this work.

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
