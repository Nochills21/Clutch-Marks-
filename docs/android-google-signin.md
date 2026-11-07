# Google sign-in on a real Android phone

This is the runbook for the one Android gate that cannot be checked from CI or an
emulator: the **full Google consent → deep-link return → session** handshake on a
physical phone. It pairs with the harness
`mobile/scripts/verify-google-signin.cjs`, which installs the APK, waits while
you consent, and writes screenshots, logcat and a pass/fail report.

The web app does not use this flow: the browser uses Google Identity Services and
`signInWithIdToken` (`frontend/src/lib/googleIdentity.ts`). The APK uses the
redirect handshake because Google refuses OAuth inside an embedded WebView — see
[docs/android-build.md](android-build.md#known-limits).

## Why a local host cannot be used

Only `https://clutchmarks.study` is an authorised JavaScript origin on the OAuth
client. That single entry is what makes the app's WebView (whose origin Capacitor
pins to `clutchmarks.study`) acceptable to Google, and it is also why
`http://localhost:8080` cannot be added for testing: Google's console rejects a
plain-http origin. A dev server therefore answers `origin_mismatch` *inside*
Google's own iframe, where the page cannot even read the error. Test the installed
APK, on the real origin — never localhost.

The redirect itself is a custom scheme, not an http origin:

```
study.clutchmarks.app://auth-callback?code=…
```

## Prerequisites (check these before touching the phone)

| Thing | Expected | How to check |
| --- | --- | --- |
| Google OAuth client | type **Web application** | Google Cloud → APIs & Services → Credentials |
| Authorised JavaScript origin | `https://clutchmarks.study` (exactly) | same client |
| Authorised redirect URI | `https://zzliiazovezhxbmfeqco.supabase.co/auth/v1/callback` | same client |
| Supabase redirect allow-list | includes `study.clutchmarks.app://auth-callback` | `node .freebuff/add-native-auth-redirect.cjs` (dry run, changes nothing) |
| Phone | Android 10+, Chrome installed and signed in, USB debugging on, Google account available | `adb devices -l` |
| APK | built with `MAINTENANCE_MODE = false` | see below |

The **shipped APK currently has maintenance on**, so it shows the maintenance page
and cannot reach `/auth`. For this test build a maintenance-off APK:

```bash
bash mobile/.toolchain/build-auth-test-apk.sh   # writes mobile/.toolchain/clutchmarks-authtest-debug.apk
```

That script restores `frontend/src/lib/maintenance.tsx` and the shipped artifact on
every exit path. Do not leave the flag off in the tree.

Both `build-apk.cjs` variants also refuse to package a bundle whose entry chunk
lacks `cm-native-auth-boot-v1`, the marker passed by the
`installNativeAuthBridge()` call in `src/main.tsx`. That is the guard against the
bug this runbook was written around: a bundle that imports the module but never
boots the bridge delivers the deep link to nothing. Check a built `mobile/www`
directly with
`node mobile/scripts/check-native-auth-boot.cjs`; `--self-test` proves it rejects
a bundle with the marker removed.

The app must be **signed out** before the run: the harness reads the session that
Google creates, and an existing password session would be indistinguishable.

## Run it

```bash
# 1. Plug the phone in, unlock it, accept the USB-debugging prompt.
mobile/.toolchain/android-sdk/platform-tools/adb.exe devices -l

# 2. Preflight: shows the device, the APK it would install, and nothing else.
node mobile/scripts/verify-google-signin.cjs --preflight

# 3. The real run (≈2 minutes of human tapping, then automatic checks).
node mobile/scripts/verify-google-signin.cjs \
  --apk mobile/.toolchain/clutchmarks-authtest-debug.apk \
  --wait 300
```

The harness then prints the three taps to perform on the phone, waits, and writes:

```
mobile/.toolchain/google-signin/<timestamp>/
  report.txt            device, app version, Chrome version, session email + provider, PASS/FAIL
  1-auth-before.png     the login screen before consent
  2-after-consent.png   the screen the app returned to
  logcat.txt            auth-callback / chromium / GoTrue lines from the run
```

### Pass criteria

- `report.txt` says `RESULT: PASS`.
- It names the Google account email and `provider=google`.
- The app is on `/dashboard`, not `/auth`.
- `2-after-consent.png` shows the signed-in dashboard.

`provider=google` is the part that matters: a stale password session would still
show `/dashboard`, so the JWT's `app_metadata.provider` is read, not just the URL.

### Self-test (no Google account, emulator fine)

This proves the plumbing around the consent without needing an account: it sends
`study.clutchmarks.app://auth-callback?code=self-test-invalid-code` to
`MainActivity` and asserts the WebView received it and called GoTrue (an exchange
error), rather than rejecting it as "not a sign-in link".

```bash
node mobile/scripts/verify-google-signin.cjs --self-test --allow-emulator
```

A PASS here does **not** verify Google consent; it verifies the deep link, the
parser, the main-thread handoff and the exchange call.

Last measured run (2026-11-07, `clutchmarks-test` emulator, Android 14):

```
google-signin: PASS (self-test) — deep link delivered and exchanged
native error: invalid request: both auth code and code verifier should be non-empty
```

The error is the point: it is GoTrue answering the exchange, so the code verifier
stored before leaving for Google is being used, not a link that was ignored.

## What is already verified (2026-11-07)

- The redirect parser handles the dotted scheme in the APK's Chromium 113, where
  `new URL()` reports an empty hostname — pinned by
  `frontend/src/lib/nativeAuthUrl.test.ts` (10 tests).
- The manifest's VIEW filter routes `study.clutchmarks.app://auth-callback` to
  `MainActivity` (`node mobile/scripts/verify-android.cjs deeplink debug`).
- `installNativeAuthBridge()` runs from `src/main.tsx`, and the APK renders the
  native button instead of the GIS iframe. **This was missing until 2026-11-07:**
  `window.__clutchmarksAuthRedirect` was undefined, so `MainActivity` delivered
  the deep link to nothing. The self-test is what caught it.
- The deep link reaches the WebView and `exchangeCodeForSession` runs: measured
  on the emulator with a bogus code, GoTrue answered `invalid request: both auth
  code and code verifier should be non-empty`
  (`mobile/.toolchain/google-signin/2026-11-07T14-28-51/report.txt`).
- The Supabase allow-list contains `study.clutchmarks.app://auth-callback`
  (8 entries; `node .freebuff/add-native-auth-redirect.cjs` dry run).
- `mobile/scripts/check-native-auth-boot.cjs` is wired into `build-apk.cjs`, and
  its negative self-test passes: a bundle without the boot marker fails the
  build instead of shipping a dead Google button.

## Not yet verified

The real consent on a physical phone. It needs the owner's device and Google
account; no credentials should ever be typed into this chat. Run the harness and
keep `report.txt` as the evidence for gate G8.

## Failure matrix

| Symptom | Cause | Fix |
| --- | --- | --- |
| App shows "Under maintenance" | APK built with `MAINTENANCE_MODE = true` | run `mobile/.toolchain/build-auth-test-apk.sh` and install that APK |
| `origin_mismatch` (web, inside Google's iframe) | origin is not authorised | use the installed APK / the live origin; localhost cannot be authorised |
| Chrome says `redirect_uri_mismatch` | the Google client lacks the Supabase callback URI | add `https://zzliiazovezhxbmfeqco.supabase.co/auth/v1/callback` |
| After consent the app says "both auth code and code verifier should be non-empty" | the PKCE verifier is gone: the app was reinstalled/cleared between starting and returning, or the flow was started in another profile | restart the flow from the app without clearing data |
| "That link is not a sign-in link." | scheme/host mismatch or a stale build | check the manifest filter and `nativeAuthUrl.test.ts`; rebuild |
| The link opens Chrome instead of the app | VIEW filter missing / app not handling the scheme | `node mobile/scripts/verify-android.cjs deeplink debug` |
| Google: "This browser or app may not be secure" | the OAuth URL was opened inside a WebView | ensure Chrome is installed and the app routes out (it does) |
| Account chooser keeps appearing | `prompt=select_account` is intentional (shared phones) | expected |
| Back in the app, `/auth` with no message | redirect handled before React mounted and the pending URL was lost | check `logcat.txt`; re-run once — cold start is covered by `__cmNativeAuthUrl` |
| Session works but disappears after restart | wrong WebView origin (must be `https://clutchmarks.study`) | check `capacitor.config.ts` `server.hostname`; do not install a build that changes it |

## Recording the result

Fill this into `ANDROID-GATES.md` G8 when the run passes:

```
date:        YYYY-MM-DD
phone:       <model> / Android <version> / Chrome <version>
app:         <versionName> (<versionCode>)
account:     <email> (provider=google)
result:      PASS
evidence:    mobile/.toolchain/google-signin/<timestamp>/report.txt + 2-after-consent.png
```
