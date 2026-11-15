# Clutch Marks for Windows

The desktop app is the existing web app in a window of its own, with a desktop shell:
a 56 px icon rail, a 40 px title bar with the real window controls, and a 64 px dock
that shows the focus session, XP and streak. The renderer is the same bundle the site
serves; `desktop/` is the window, the protocol and the installer.

## Commands

```bash
# from the repo root
npm run build                      # the renderer this package packs (writes dist/)

cd desktop
npm start                          # opens the built app from ../dist
npm run start:dev                  # opens http://localhost:8080 instead (Vite must be running)
npm run verify                     # six renderer gates against a real window
npm run dist                       # unsigned local installer -> release/Clutch Marks Setup <version>.exe
npm run dist:release               # signed release + public update feed (needs secrets)
npm run dist:store                 # Microsoft Store package -> release-store/ (needs Partner Center identity)
npm run verify:store               # AppxManifest identity inside that package
npm run verify:release-config      # release contract, no certificate needed
npm run verify:signature           # Authenticode on a built release
npm run verify:update-metadata     # app-update.yml + latest.yml
```

`npm run dist` is the unsigned local build; it still shows the unknown-publisher
prompt. `npm run dist:store` builds the Store package instead, which needs neither
certificate nor PFX: the Store re-signs it. It reads `STORE_PUBLISHER` and
`STORE_IDENTITY_NAME` from the environment because those must match the identity
reserved in Partner Center exactly. Runbook: `SIGNING-AND-UPDATES.md`. `npm run dist:release` is the signed path and refuses to start unless
`WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` and `GH_TOKEN` are present. It builds and
verifies the signed artifacts; the release workflow publishes them to the public
`Nochills21/Clutch-Marks-Releases` repo only after those checks pass, never to the
private code repo. The installer on disk is still unsigned.

## Installer artwork

`build/` holds the generated 24-bit NSIS sidebar/header BMPs, the multi-size
`icon.ico`, and PNG previews. Regenerate them from `public/brand/mark-512.png`;
do not hand-edit the binaries:

```bash
cd desktop
node scripts/generate-installer-art.cjs          # write assets and previews
node scripts/generate-installer-art.cjs --check  # reproducibility gate
node scripts/check-installer-design.cjs          # sizes, contract, page copy
```

The page copy lives in `build/installer.nsh`. MUI2 shares `MUI_WELCOMEPAGE_*` and
`MUI_FINISHPAGE_*` between the installer and uninstaller, so each build sets its
own text inside `customWelcomePage`, `customUnWelcomePage` or
`customUninstallPage`. `MUI_UNTEXT_*` are language strings, not page settings;
the design checker rejects them.

## Signed releases and auto-update

`electron-updater` checks the public GitHub release feed 10 seconds after a packaged
launch, downloads a newer version in the background, and asks before restarting.
Source and verification runs never phone home. The setup, secrets and certificate
requirements are in `SIGNING-AND-UPDATES.md`; no release can be built until the
owner adds the three secrets.

The version comes from `desktop/package.json`; keep it in step with the root
`package.json` before a build.

## How the window loads the app

`main.cjs` registers `app://` as a **standard, secure** scheme and serves `../dist`
from it. That is not a detail: `file://` is an opaque, insecure origin, where
localStorage, history routing, `fetch` and Supabase auth do not behave as they do on
the web. `app://clutchmarks` gives the renderer a real origin, so the same code runs
unchanged.

Extension-less paths get `index.html`, which is what makes client-side routes work
without the Vercel rewrites. The same policy the site sends as response headers is
attached to every `app://` response — a bundled window never sees Vercel's headers, so
without this there would be no CSP at all.

## The bridge

The preload exposes seven methods, nothing else:

```
minimize() maximize() close() isMaximized()
onWindowState(fn) openExternal(url) version()
```

`openExternal` refuses anything that is not http(s) and not on
`clutchmarks.study`, `*.supabase.co`, `*.stripe.com`, `accounts.google.com` or
`*.google.com`. The full review is in `SECURITY.md`.

## Verification

`scripts/verify-desktop.cjs` launches the real window, evaluates the page, and prints
one line per gate. It fails on an extra bridge key, a navigation that leaves the app,
a popup, a missing CSP, a dropped rail destination, an unlabelled control or a missing
focus ring. `--packaged-clean` scans the unpacked build for secrets, source maps and
env files. `scripts/check-contrast.cjs` measures the iris accent rather than trusting
it.

`node scripts/capture-packaged-runtime.cjs` is the packaged-only proof: it launches
`release/win-unpacked/Clutch Marks.exe` with a temporary user-data dir, attaches over
CDP, reloads once with error listeners installed, and writes the window screenshot,
DOM, computed glass styles and logs to `build/evidence/`. It kills only that process
tree and removes the temporary profile. The setup is never installed.

## What is not here

No tray icon, no global shortcuts, no macOS/Linux targets. Signing and auto-update
are wired for releases but not live until a trusted PFX and the release secrets are
added; the current local installer is unsigned. The dock's **Due cards** figure is
filled by the flashcards screen after that screen loads; the dock subscribes to the
computed queue and never reads the flashcards table itself. A full relaunch starts at
`—` until `/flashcards` has loaded, and rating a due card decrements the figure.
