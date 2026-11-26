# Production handover — desktop and Android (2026-11-14)

Both apps are built from the current tree and have passed their local checks.
The Windows build is **unsigned**, so its signed-release gate is still closed;
the Android build is signed with the existing release keystore. Neither artifact
has been uploaded to the live download page, Play Store or the public release feed.

## Artifacts

| Platform | Artifact | Size | SHA-256 | Signing |
| --- | --- | ---: | --- | --- |
| Windows | `desktop/release/Clutch Marks Setup 1.5.0.exe` | 114,003,347 bytes | `cb060e09e5b13ea0738f0f63336832c51d636445a587e9fefa88e7d4e9ca0081` | **Unsigned** |
| Android APK | `mobile/artifacts/clutchmarks-1.5.0-release.apk` | 21,079,181 bytes | `6cae47b8b2a26802c209572ca1cc228968b616bb8ea6b26b35273f1a66b75d88` | v2, `CN=Clutch Marks` |
| Android AAB | `mobile/artifacts/clutchmarks-1.5.0-aab.aab` | 21,267,603 bytes | `3bdef37c63828d02ae0e05f4b15455d7739e3569fd3a93fdf5685d3952568471` | JAR verified, `CN=Clutch Marks` |

Android version: `study.clutchmarks.app` 1.5.0 (10500), minSdk 24, targetSdk 36.
Windows version: 1.5.0, x64, per-user NSIS installer.

## Launch status

The live site `https://clutchmarks.study` remains up on its existing deployment;
**nothing in this pass was published**. The current build adds a branded, script-free
`public/404.html` (HTTP 404, axe clean, no overflow) because the live host still serves
Vercel's default 404 with three CSP-blocked inline scripts. That improvement, and any
new download-link/hash change, needs the owner to deploy the current build.

[`LAUNCH-CHECKLIST-PRODUCTION.md`](LAUNCH-CHECKLIST-PRODUCTION.md) records every
launch item, the host/DNS checks, and the owner-only items.

## What changed in this pass

- The UI/performance pass cut the home page's preloaded JavaScript from 206 kB to
  186 kB gzip by removing the blanket Radix vendor chunk; preloads the mono face
  used by the exam labels; disables the sticky-header blur on phones; gives
  mobile level chips and tool links 36–44 px hit targets; and adds a return link
  and Exam Desk typography to `/downloads`.
- The 320 px home header now uses the short `Start` label below 360 px; the
  previous full label overflowed by 13 px. Chrome and the API 36 emulator both
  measure 320 px with no horizontal scroll.
- Signing out, a rejected refresh token and a displaced live session now clear all
  app-owned offline stores (`content`, `decks`, `outbox`, `meta`).
- Lesson and note bodies cache under the same paid/admin/teacher scope as the note
  reader, so an offline lesson does not lose its entitlement metadata.
- The Android bundle shares one local stylesheet across the 2,759 route documents
  (2,762 HTML files including the 404 and fallbacks). The APK fell from 106.6 MB to 20.1 MB; deep links and offline routes
  still work because every document remains in the package.
- The Windows package stages only the SPA shell and assets instead of 560 MB of SEO
  HTML. The source renderer passes every window and offline gate. The packaged
  payload also passes the six renderer gates when launched through Electron's signed
  binary with the test-only `CM_PACKAGED_PAYLOAD=1` path; the installer's own
  unsigned executable is still refused by this machine's Application Control policy
  before launch, which is the signing blocker below, not a renderer failure.
- Desktop packaging uses normal compression and removes a partial NSIS payload
  before rebuilding, so a failed compression cannot be appended to.

## Checks actually run

| Check | Result |
| --- | --- |
| `npm run typecheck` | exit 0 |
| `npm test` | 103 files, 1,015 tests passed |
| `node mobile/scripts/test-native-bridge.cjs` | 21/21 |
| `node desktop/scripts/verify-desktop.cjs` | source window gates pass |
| `node desktop/scripts/verify-offline.cjs --source` | source offline, two launches, pass |
| Playwright | 18/18 local on Chrome/Firefox/WebKit; 9/9 live |
| axe | 0 serious/critical on `/downloads` + `/auth` at 390/1440 |
| Lighthouse live | 1.514 s median LCP, CLS 0, performance 0.95–0.97 |
| `node desktop/scripts/verify-desktop.cjs --packaged` | launcher **blocked by Application Control policy** |
| Packaged payload via signed Electron | shell, bridge, navigation, CSP, 8 routes, controls, focus ring — pass |
| `node desktop/scripts/verify-desktop.cjs --packaged-clean` | no secrets, maps or `.env` |
| `node desktop/scripts/check-contrast.cjs` | text PASS, non-text PASS |
| `npm --prefix desktop audit --omit=dev` | 0 vulnerabilities |
| `npm audit --omit=dev` | 3 moderate build-only, 0 high/critical |
| `gitleaks dir .` | 0 findings |
| Android identity/assets/deeplink/signature | all pass |
| Android AAB | 1.5.0 (10500), 2,762 HTML pages, JAR signature `CN=Clutch Marks`; `bundletool validate` passes |
| Android emulators (API 34 + 36) | installed 10500; API 34 home/subject index/Mathematics/back/airplane; API 36 edge-to-edge home, subject index, offline relaunch at 360/411 CSS px; no fatal errors |
| Android artifact scan | APK and AAB clean for service secrets, legacy service-role markers, JWTs and private keys |
| APK manifest | only `INTERNET`; `allowBackup=false`; provider not exported |
| `npm --prefix desktop run verify:release-config` | pass |
| `node desktop/scripts/require-release-env.cjs` | exit 2, fails closed |
| `npm --prefix desktop run verify:signature` | `NotSigned` (expected) |
| `npm --prefix desktop run verify:update-metadata` | fails on missing `publisherName` (expected) |

`semgrep`, `osv-scanner`, MobSF and OWASP ZAP are not installed on this machine.
The review used the typed tests, Electron gates, Android tooling, npm audit and
gitleaks instead. That gap is recorded in `SECURITY-REVIEW.md`.

## Owner actions still required

1. **Windows trust:** provide `WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` and
   `RELEASE_REPO_TOKEN`, then run `npm --prefix desktop run dist:release` and the
   signature/update checks. Until then the installer is unsigned, SmartScreen will
   warn, and this machine's Application Control policy may refuse to launch it.
2. **Android distribution:** upload `clutchmarks-1.5.0-aab.aab` to Play internal
   testing (the signed bundle is ready locally; no Play credentials were used),
   complete the Google consent return on a physical phone with the owner's Google
   account (`node mobile/scripts/verify-google-signin.cjs ...`), and decide whether
   the in-app Stripe upgrade path needs Play Billing for the Play build.
3. **Publishing:** deploy the current web build to publish the branded 404, then
   replace the old live download assets only after the owner accepts these hashes.
   The current `/downloads` page still serves the 2026-11-12 files.
4. **Keystore:** `mobile/keystore/` cannot be recreated. Back it up beside the
   database backups.

## Deliberately not claimed

- No signed Windows installer or live auto-update.
- No Play Store upload or production download-page update.
- No physical-device Android run and no Google sign-in completion on a device.
- No MobSF/ZAP dynamic scan.
