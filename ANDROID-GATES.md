# Gates: Clutch Marks Android APK

Scope: an installable Android APK built from the existing Vite SPA through
Capacitor 8, plus a signed release APK and the toolchain to rebuild both.
Everything lives under `mobile/`; `dist/`, `src/`, `frontend/`, the root
`package.json` and `vite.config.ts` are unchanged by this work.

- [ ] G1: the user-local toolchain has JDK 21 and Android SDK 36
  CHECK: node mobile/scripts/verify-android.cjs toolchain
  EXPECT: android-toolchain: jdk 21 + sdk 36 ready
  EVIDENCE: pending

- [ ] G2: the native bridge puts the right URLs outside the WebView
  CHECK: node mobile/scripts/test-native-bridge.cjs
  EXPECT: native-bridge: 21/21 checks passed
  EVIDENCE: pending

- [ ] G3: the web app still type-checks untouched
  CHECK: node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json && node -e "console.log('typecheck: clean')"
  EXPECT: typecheck: clean
  EVIDENCE: pending

- [ ] G4: the debug APK builds from the current web app
  CHECK: node mobile/scripts/build-apk.cjs debug
  EXPECT: build-apk: debug APK ready
  EVIDENCE: pending

- [ ] G5: the APK carries the right identity (package, version, SDK levels, label)
  CHECK: node mobile/scripts/verify-android.cjs identity debug
  EXPECT: apk-identity: ok
  EVIDENCE: pending

- [ ] G6: the APK really contains the app plus the injected native shell
  CHECK: node mobile/scripts/verify-android.cjs assets debug
  EXPECT: apk-assets: ok
  EVIDENCE: pending

- [ ] G7: the release APK builds and is signed with a modern scheme
  CHECK: node mobile/scripts/build-apk.cjs release && node mobile/scripts/verify-android.cjs signature release
  EXPECT: apk-signature: verified
  EVIDENCE: pending

- [ ] G8: the APK installs and signs in with Google on a real Android phone, through consent and the deep-link return
  CHECK: node mobile/scripts/verify-google-signin.cjs --apk mobile/.toolchain/clutchmarks-authtest-debug.apk --wait 300
  EXPECT: google-signin: PASS — provider=google, /dashboard; evidence in mobile/.toolchain/google-signin/<timestamp>/
  RUNBOOK: docs/android-google-signin.md (maintenance-off build required; only clutchmarks.study is an authorised origin)
  EVIDENCE: pending (needs the owner's phone and Google account; no credentials belong in this repo or chat)
  SELF-TEST: PASS 2026-11-07 — mobile/.toolchain/google-signin/2026-11-07T14-28-51/report.txt (deep link + GoTrue exchange; not Google consent)

- [ ] G9: the native sign-in deep-link parser accepts only our scheme and code
  CHECK: node node_modules/vitest/vitest.mjs run frontend/src/lib/nativeAuthUrl.test.ts
  EXPECT: 7 passed
  EVIDENCE: pending

- [ ] G10: the built APK routes study.clutchmarks.app://auth-callback to the app
  CHECK: node mobile/scripts/verify-android.cjs deeplink debug
  EXPECT: apk-deeplink: ok
  EVIDENCE: pending
