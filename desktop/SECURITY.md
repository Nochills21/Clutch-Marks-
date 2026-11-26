# Desktop shell — security review

## 2026-11-13 release re-check

- **Source launch passes:** `node desktop/scripts/verify-desktop.cjs` rendered the
  shell, bridge 7/7, denied navigation/popups, carried the CSP, reached all 8 rail
  routes, and found the labelled controls and focus ring. The **new packaged exe**
  is refused by Application Control before launch (`An Application Control policy
  has blocked this file`); that is the unsigned-binary trust blocker, not a renderer
  failure, and `--packaged-clean` passes.
- **Source offline passes:** two launches with every remote request refused, local
  assets served, `/notes` rendered and window/accent persisted. The packaged offline
  run is blocked by the same policy.
- **Package is clean:** `--packaged-clean` reports no secrets, source maps or `.env`.
- **Installer is still unsigned:** 114,003,347 bytes, sha256
  `cb060e09e5b13ea0738f0f63336832c51d636445a587e9fefa88e7d4e9ca0081`.
  `verify:signature` is `NotSigned` and `verify:update-metadata` still fails in
  `publisherName` because no certificate exists. This is an owner blocker, not a
  vulnerability, and the release path still fails closed.
- **Working-tree secrets:** `gitleaks dir .` is clean; root audit has 3 moderate
  build-only advisories and 0 high/critical; desktop audit is 0.

Scope: `desktop/` only. The web app's own controls (RLS, the revoked `anon` grants,
the answer-key column revoke, the AAL2 admin gate, the paid-feature predicates) are
unchanged and were not touched. Nothing here changes the live database.

Convio pipeline stage 7. Every claim below names the check that proves it.

## Threat model

The renderer runs code the project ships, plus content from the database. The risks
worth designing against are:

1. **Escaping the sandbox** — injected script trying to reach Node, the filesystem or
   the shell. Prevented structurally, not by filtering strings.
2. **Leaving the app origin** — a link or an injected redirect turning the window into
   a browser pointed at an attacker, or a popup farm.
3. **Reading local files through the protocol** — path traversal on `app://`.
4. **Shipping a secret** — a key ending up inside the installed package.
5. **Losing the web app's header protections** — a bundled window does not receive
   Vercel's response headers, so a missing CSP is a real regression, not a detail.

## Controls, and what proves each

| Control | Implementation | Evidence |
|---|---|---|
| Context isolation, no Node in the renderer | `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, `webSecurity: true` | `verify-desktop.cjs --bridge`: `typeof window.require/process/module/Buffer` are all `undefined` |
| Minimal bridge | Preload exposes exactly `minimize, maximize, close, isMaximized, onWindowState, openExternal, version` | `--bridge` prints `7/7 keys, 0 extras, 0 globals`, sorted-list equality (an extra key fails) |
| No IPC leakage | `ipcRenderer` is captured in the preload closure and never exposed | `--bridge` asserts `ipcRenderer`/`send` absent from the bridge |
| Navigation confined to the app | `will-navigate` cancels anything not on `app://clutchmarks` | `--navigation`: assigning `location.href = https://example.com` leaves the URL unchanged |
| No popup windows | `setWindowOpenHandler` denies every request | `--navigation`: `window.open` returns no handle and the window count is unchanged |
| External links allow-listed | `openExternal` accepts https/http only, and only `clutchmarks.study`, `*.supabase.co`, `*.stripe.com`, `accounts.google.com`, `*.google.com` | `desktop/main.cjs` `isAllowedExternal`; the IPC handler refuses anything else before calling `shell.openExternal` |
| Path traversal refused | `path.resolve` + prefix check on the resolved `dist` root, 403 on escape | `desktop/main.cjs` `serveAppRequest`; a `../` request cannot resolve inside `dist` |
| CSP on every response | `protocol.handle` attaches the policy to documents and assets | `--csp`: header present on the document **and** a fetched asset, no `unsafe-eval` |
| No permission prompts | `setPermissionRequestHandler`/`setPermissionCheckHandler` deny every permission | code path; the app requests none (the marker uploads a chosen file, which needs no permission) |
| No webviews | `will-attach-webview` prevented | code path |
| Devtools closed in a release | `devTools: !PACKAGED` | packaged build only; `PACKAGED` is `app.isPackaged` and the test-only `CM_PACKAGED_PAYLOAD=1` path does not enable devtools |
| No secrets in the package | Only `main.cjs`, `preload.cjs`, `package.json` and the built `dist` are packed | `verify-desktop.cjs --packaged-clean`: no `.env`, no `.map`, no `sb_secret`/`service_role`/JWT/private-key match |
| Analytics not loaded | Desktop CSP omits `plausible.io`; the injected tag is blocked | policy review; the allow-list is the single source |
| Single instance | `requestSingleInstanceLock`; a second launch focuses the first window | code path |
| Network cut is a test tool, not a shipping behaviour | `cutRemoteNetwork()` registers a session-level `webRequest` refusal only when `--offline-verify` is on the command line | `desktop/main.cjs`; the guard is read once at startup, and a normal launch registers no request filter |

## What the review deliberately does not claim

- **The installer is unsigned.** No certificate exists for this project, so Windows
  SmartScreen warns on first run and the binary's publisher is unknown. That is
  documented in the launch checklist rather than hidden.
- **Auto-update is configured but not live.** `electron-updater` is packaged and the
  public release feed is wired, but no signed release has been published and the
  current 1.5.0 installer has no updater. The release gate refuses to build without
  a trusted certificate; see the addendum below.
- **The `.asar` is not content-scanned file-by-file.** The scan covers the unpacked
  tree; the archive is built from three known files plus `dist`, and `--packaged-clean`
  already fails on a source map or env file anywhere unpacked. Inspect it from
  `desktop/` with `npx --no-install asar list release/win-unpacked/resources/app.asar`.
- **Google sign-in is absent, not broken.** Google Identity Services refuses a
  non-https origin, so the button is not rendered in the desktop build.
- **`unsafe-inline` remains in `style-src`.** The app's design system and Radix both
  set inline styles; `script-src` is strict, which is where the risk is.

## Findings (measured 2026-11-11)

1. **gitleaks reports one `generic-api-key` inside `app.asar`.** The match is 46
   characters and begins `sb_publishable_`: the Supabase publishable key, which ships
   to every browser by design and is not a credential. `--packaged-clean` now scans the
   archive's bytes for `sb_secret_`, `service_role`, `eyJhbGciOi` and `PRIVATE KEY` and
   fails on any of them; it passes. The hit exists only under `desktop/release/`, which
   is gitignored, so the pre-commit scan never sees it.
2. **No production dependencies.** `npm --prefix desktop audit --omit=dev` reports
   `found 0 vulnerabilities`. Electron and electron-builder are devDependencies, and no
   `node_modules` is packed: the archive holds three source files plus `dist`.
3. **No other finding.** Navigation, popups, the bridge surface, traversal, CSP,
   permissions and the packaged tree each have a check above that fails when broken.
4. **`fix` in this pass, security-adjacent.** A packaged window resolved its bundle as
   `__dirname/../dist`, which points outside `app.asar`; every asset 404'd and the
   window rendered an empty document. It now serves `app.getAppPath()/dist`, and the
   renderer gates run against the packaged exe as well as source so that class of bug
   fails a gate instead of passing one.

## Re-run the review

```bash
node desktop/scripts/verify-desktop.cjs              # renderer gates, source
node desktop/scripts/verify-desktop.cjs --packaged   # same gates, packaged exe
node desktop/scripts/verify-offline.cjs              # offline, two launches
node desktop/scripts/verify-desktop.cjs --packaged-clean
node desktop/scripts/check-contrast.cjs
npm --prefix desktop audit --omit=dev
```

Expected: six green renderer lines in both runs, six green offline lines,
`package: no secrets, no maps, no .env`, `contrast: text PASS, non-text PASS`, and
`found 0 vulnerabilities`.

## Signing and auto-update addendum (2026-11-11)

Scope: the new release path in `desktop/main.cjs`, `desktop/scripts/*`, and
`.github/workflows/desktop-release.yml`. The renderer, its RLS, its paid-content
predicates and the web deployment are untouched.

| Control | Implementation | Evidence |
|---|---|---|
| No unsigned release | `require-release-env.cjs` runs before electron-builder; it requires the PFX, password and release token | exits `2` with the three missing names; no secret values printed |
| Authenticode | SHA-256 plus RFC 3161 timestamp under `win.signtoolOptions` | `verify-signature.cjs` requires `Valid`, a signer and a timestamp on both the installer and app exe |
| Update source | Public GitHub Releases at `Nochills21/Clutch-Marks-Releases`; no token in the app | `app-update.yml` is generated by the NSIS target and checked by `verify-update-metadata.cjs` |
| Update publisher pin | electron-builder derives `publisherName` from the signing certificate; the release check fails if it is absent | `verify-update-metadata.cjs`; without this `electron-updater` skips signature verification |
| Update payload integrity | HTTPS download, SHA-512 from `latest.yml`, Authenticode publisher verification | library code (`NsisUpdater.verifySignature`) plus the release checks |
| Test isolation | updates skip source, `--verify`, `--offline-verify` and `--capture` runs | guard in `setupAutoUpdate`; contract test asserts it |
| No update token in the package | only the public feed config is packaged; the PAT lives in GitHub Actions and is passed as `GH_TOKEN` to the build | package scan; no token in `desktop/` |
| Source maps excluded | `!node_modules/**/*.map` in `build.files` | unpacked check: 6,463 entries, 0 maps |

### Limits of this review

- **No signed artifact exists.** The owner selected a PFX route but has not supplied
  the certificate or the three repository secrets. The existing 1.5.0 installer is
  still unsigned and is not evidence that the signed path works.
- **No live update was exercised.** A real download, publisher match and NSIS
  restart need a signed release newer than the installed version. The code and
  metadata checks do not replace that test.
- **The public release repo is a trust boundary.** A compromised PAT or release-repo
  account can publish a new installer, but a correctly configured `publisherName`
  makes `electron-updater` reject a file not signed by the certificate; the GitHub
  account itself should have 2FA. The PAT should be fine-grained to this one repo.
- **New OV certificates may still get SmartScreen warnings** until reputation
  accrues. A trusted signature removes the unknown-publisher identity; it does not
  guarantee instant reputation.
- `app-update.yml` is written by the NSIS target, so the `--dir` package check cannot
  prove it; the release verifier fails if it is missing.

## Delivery re-run (2026-11-12, historical)

Checks against the 2026-11-12 packaged build. The 2026-11-13 unsigned rebuild is
blocked from launching by this machine's Application Control policy; see the
current section at the top of this file.

- `node desktop/scripts/verify-desktop.cjs --packaged`: **PASS** — desktop shell, 7/7
  bridge keys, 0 extras/globals, navigation and popup denied, CSP present without
  `unsafe-eval`, 8/8 rail routes reachable, 9 labelled rail controls, 3 labelled window
  controls, focus ring present, version 1.5.0.
- `node desktop/scripts/verify-desktop.cjs --packaged-clean`: **PASS** — no secrets, source
  maps or `.env` in the packaged tree.
- `node desktop/scripts/verify-offline.cjs`: **PASS** — two launches with every remote
  request refused; shell rendered, a Supabase fetch refused, local assets served from
  `app://`, `/notes` rendered offline, window 1104×703 at 80,80 restored, iris accent kept.
- `node desktop/scripts/check-release-config.cjs`: **PASS**.
- `node desktop/scripts/require-release-env.cjs`: exit **2**, naming the missing PFX,
  password and release token; the release path fails closed.
- `node desktop/scripts/verify-signature.cjs`: **NotSigned** on the current installer
  (expected; the published 1.5.0 build is unsigned).
- `node desktop/scripts/verify-update-metadata.cjs`: exit **1**, `app-update.yml` has no
  `publisherName`; expected while the build is unsigned.
- `npm --prefix desktop audit --omit=dev`: **0 vulnerabilities**.
- `gitleaks dir` over `desktop` source/build/scripts: **0 leaks**. The four matches under
  `desktop/release/*` are the Supabase publishable key inside built artifacts, not a
  credential; `--packaged-clean` rejects real secret shapes.
- Project-wide shared-secret rotation and the web scan results are recorded in
  [`../SECURITY-REVIEW.md`](../SECURITY-REVIEW.md) under the 2026-11-12 delivery addendum.
  The desktop app itself uses the modern publishable key and no shared cron secret.

**Open critical/high findings: none.** The unsigned installer and the WDAC limitation remain
product/owner limitations, not new vulnerabilities.
