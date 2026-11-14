# Android APK and Play AAB

The Android app is the existing web app in a Capacitor 8 shell. Nothing in
`src/`, `frontend/`, `vite.config.ts` or the root `package.json` changes: the
web build is produced with `vite build --outDir mobile/www`, so `dist/` (which
the deploy pipeline owns) is never written, and the native-only edits are
injected into that copy by `mobile/scripts/prepare-www.cjs`.

```
mobile/
  capacitor.config.ts     appId study.clutchmarks.app, webDir www, SystemBars/Keyboard
  overlay/                injected only into mobile/www
    native-bridge.cjs     external links, window.open, Android back button
    native.css            overscroll/tap-highlight only
  scripts/                prepare-www, build-apk, verify-android, icons, keystore, bridge test
  android/                generated Capacitor project (committed)
  www/                    build output (gitignored)
  artifacts/              built APKs/AABs (gitignored)
  .toolchain/             JDK 21 + Android SDK 36 (gitignored, ~3 GB)
  keystore/               release key + password (gitignored — back this up)
```

## Toolchain

There is no system JDK or Android SDK on this machine; both live in
`mobile/.toolchain` and need no administrator rights. To rebuild that from
nothing:

```bash
mkdir -p mobile/.toolchain && cd mobile/.toolchain
curl -fL -o jdk21.zip "https://api.adoptium.net/v3/binary/latest/21/ga/windows/x64/jdk/hotspot/normal/eclipse"
unzip -q jdk21.zip
curl -fL -o cmdline-tools.zip "https://dl.google.com/android/repository/commandlinetools-win-11479570_latest.zip"
unzip -q cmdline-tools.zip && mkdir -p android-sdk/cmdline-tools && mv cmdline-tools android-sdk/cmdline-tools/latest
JAVA_HOME="$(cygpath -w "$PWD/jdk-21.0.13+9")" android-sdk/cmdline-tools/latest/bin/sdkmanager.bat \
  --sdk_root="$(cygpath -w "$PWD/android-sdk")" --licenses
JAVA_HOME="$(cygpath -w "$PWD/jdk-21.0.13+9")" android-sdk/cmdline-tools/latest/bin/sdkmanager.bat \
  --sdk_root="$(cygpath -w "$PWD/android-sdk")" "platform-tools" "platforms;android-36" "build-tools;36.0.0"
```

`build-apk.cjs` finds the newest `jdk*` directory and `android-sdk/` on its own,
so neither `JAVA_HOME` nor `ANDROID_HOME` needs to be set in the shell.

## Build

```bash
cd mobile
npm install            # once
npm run apk:debug      # -> mobile/artifacts/clutchmarks-<version>-debug.apk
npm run apk:release    # -> mobile/artifacts/clutchmarks-<version>-release.apk (signed)
npm run aab:release    # -> mobile/artifacts/clutchmarks-<version>-aab.aab (Play, signed)
```

All modes rebuild the web app first, so an artifact can never carry a stale
bundle — a change landed in `src/` or `frontend/` (including from another session)
reaches the next APK or AAB without any native step.

The version is not written in Gradle. `build-apk.cjs` reads the root
`package.json` and passes `versionName` plus `versionCode` (`1.5.0` → `10500`),
so bumping the app version is the only version bump needed.

`npm test` runs the bridge's URL rules; `node scripts/verify-android.cjs
<toolchain|identity|assets|signature> [debug|release]` checks the toolchain or a
built APK (package id, version, min/target SDK, bundled assets, signature). Verify
the AAB's upload signature with `jarsigner -verify`; Play re-signs the uploaded
bundle with the app-signing key.

## Signing

`mobile/scripts/create-keystore.cjs` created
`mobile/keystore/clutchmarks-release.jks` (RSA 4096, alias `clutchmarks`) and
`mobile/keystore/keystore.properties` with a generated password. Both are
gitignored.

**Back this folder up now.** Google Play will not accept an update signed with a
different key, and without the password the keystore is unusable — there is no
recovery for either. Copy `mobile/keystore/` to the same durable place as the
database backups.

To build on another machine, restore `mobile/keystore/` and keep the relative
path in `keystore.properties` (`storeFile=../../keystore/clutchmarks-release.jks`,
resolved from `mobile/android/app/`).

## What the native layer actually changes

- **External URLs leave the app.** Capacitor already sends any other origin to
  the system browser, so Stripe Checkout, the billing portal, Supabase signed
  URLs, Zoom and past-paper links open in Chrome. `MainActivity` extends that to
  document files (`.pdf`, `.zip`, `.csv`, `.xlsx`, `.docx`) on the app's own
  origin — a WebView has no PDF viewer, so the bundled formula sheets would
  otherwise land on a blank page.
- **`window.open`** is rewritten to a same-frame navigation, because an Android
  WebView has no popup window; the native client then routes that navigation out.
- **Back button** pops history and exits only at the root.
- **Safe areas**: Android 15+ enforces edge-to-edge and `env(safe-area-inset-*)`
  is wrong on WebView < 140, so `SystemBars.insetsHandling: "native"` insets the
  WebView, and the copy of `index.html` uses `viewport-fit=contain`.
- **Keyboard** uses the Keyboard plugin's native resize (API 35+ ignores
  `adjustResize`).
- **Session**: the WebView origin is `https://clutchmarks.study`, which is the
  origin Google Identity already authorises and the one the site itself uses.
  `allowBackup="false"` keeps the Supabase session out of Google's cloud backup.

## Known limits

- **Google sign-in uses the redirect handshake, not the web GIS button.** The
  end-to-end phone check has its own runbook and harness:
  [docs/android-google-signin.md](android-google-signin.md) and
  `node mobile/scripts/verify-google-signin.cjs`. It needs a maintenance-off
  APK and a phone; only `https://clutchmarks.study` is an authorised JavaScript
  origin, so a local host cannot stand in for it. The hook that finishes the
  return is installed by `installNativeAuthBridge()` in `src/main.tsx` — without
  that call the deep link is delivered and silently ignored. `build-apk.cjs`
  greps the built entry chunk for that call's boot marker and refuses to package
  the APK without it. Google
  refuses OAuth in an embedded WebView, so inside the app the button opens the
  provider URL in Chrome; GoTrue returns to
  `study.clutchmarks.app://auth-callback?code=…`, the manifest's VIEW filter
  delivers it to `MainActivity`, and the web app exchanges the PKCE code (the
  verifier stayed in the WebView). This needs two pieces of configuration that
  are easy to lose:
    1. `study.clutchmarks.app://auth-callback` in Supabase → Authentication → URL
       Configuration → Redirect URLs (`node .freebuff/add-native-auth-redirect.cjs`
       adds it, preserving existing entries). The harness above checks the
       installed app, not this list — run the dry-run script too.
    2. the `<data android:scheme=… android:host=…>` filter in
       `android/app/src/main/AndroidManifest.xml`.
  Email/username + password sign-in is unaffected either way.
- **Payments complete in the browser.** Stripe refuses WebViews. A student who
  subscribes returns to the app by reopening it.
- **Play Billing policy.** Selling a digital subscription inside an app
  distributed on Google Play requires Play Billing, not Stripe. This APK is
  fine to sideload; publishing it on Play with Stripe Checkout inside the app
  would need either Play Billing or hiding the upgrade path in the Play build.
- **No push notifications.** Offline body caching and the native auth deep link
  are built; see the offline and Google-sign-in sections above.
- Play Console: new apps must target API 36 (this one does), and personal
  developer accounts created after 13 Nov 2023 need a closed test with 12
  testers for 14 days before production.
