# Production gates — desktop and Android

Scope: `BRIEF-PRODUCTION.md`. A gate is met only when its command exits 0 and the
expected marker appears. Owner-only signing work is separated from local release
readiness so an unsigned build cannot be mistaken for a signed one.

## Android

- [x] P1: local Android toolchain is complete
  CHECK: node mobile/scripts/verify-android.cjs toolchain
  EXPECT: android-toolchain: jdk 21 + sdk 36 ready

- [x] P2: the release APK is rebuilt from the current tree and signed
  CHECK: node mobile/scripts/build-apk.cjs release && node mobile/scripts/verify-android.cjs signature release
  EXPECT: apk-signature: verified

- [x] P3: the rebuilt APK has the right identity, assets and auth deep link
  CHECK: node mobile/scripts/verify-android.cjs identity release && node mobile/scripts/verify-android.cjs assets release && node mobile/scripts/verify-android.cjs deeplink release
  EXPECT: apk-identity: ok; apk-assets: ok; apk-deeplink: ok

- [x] P4: the bridge URL policy still passes
  CHECK: node mobile/scripts/test-native-bridge.cjs
  EXPECT: native-bridge: 21/21 checks passed

- [x] P5: Android release artifact hash and version are recorded
  CHECK: node -e "const fs=require('fs'),p=require('./package.json');const f='mobile/artifacts/clutchmarks-'+p.version+'-release.apk';if(!fs.existsSync(f))process.exit(1);console.log(f,fs.statSync(f).size,require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex'))"
  EXPECT: mobile/artifacts/clutchmarks-1.5.0-release.apk

## Windows desktop

- [x] P6: the release contract is intact
  CHECK: npm --prefix desktop run verify:release-config
  EXPECT: release-config: updater, signing, public feed and workflow contract OK

- [x] P7: the desktop verification harness runs against a real window
  CHECK: node desktop/scripts/verify-desktop.cjs
  EXPECT: shell, bridge, navigation, csp, routes and controls all pass
  NOTE: the packaged payload passes the same gates through Electron's signed
  binary with `CM_PACKAGED_PAYLOAD=1`; the installer's unsigned launcher is still
  blocked by this machine's Application Control policy.

- [x] P8: a current unsigned installer exists and packages the current renderer
  CHECK: npm --prefix desktop run dist
  EXPECT: Clutch Marks Setup 1.5.0.exe (114,003,347 bytes, sha256 cb060e09…0081)

- [x] P9: the packaged tree has no secrets, maps or env files
  CHECK: node desktop/scripts/verify-desktop.cjs --packaged-clean
  EXPECT: package: no secrets, no maps, no .env

- [x] P10: the signed release remains fail-closed without owner material
  CHECK: node desktop/scripts/require-release-env.cjs
  EXPECT: exit 2 naming WIN_CSC_LINK, WIN_CSC_KEY_PASSWORD and GH_TOKEN
  NOTE: a signed installer and live update require the owner's certificate and PAT.

## Shared release quality

- [x] P11: both TypeScript projects are clean
  CHECK: npm run typecheck
  EXPECT: exit 0

- [x] P12: the complete unit suite passes
  CHECK: npm test
  EXPECT: all tests passed

- [x] P13: the production build succeeds
  CHECK: npm run build
  EXPECT: exit 0 and the built page count is reported

- [x] P14: runtime dependency audit has no high or critical findings
  CHECK: npm --prefix desktop audit --omit=dev && npm audit --omit=dev
  EXPECT: no high/critical; accepted moderate build-only advisories are named

- [x] P15: launch and handover documents match the artifacts and blockers
  CHECK: manual review of `LAUNCH-CHECKLIST-PRODUCTION.md`, `LAUNCH-CHECKLIST-DESKTOP.md`, `HANDOVER-DESKTOP.md`, `HANDOVER-ANDROID.md` and the production handover
  EXPECT: exact sizes, hashes, signing state and blocked owner actions are stated

## Owner-only / hardware gates

- [ ] P16: Google sign-in completes consent and the deep-link return on a real Android phone
  CHECK: node mobile/scripts/verify-google-signin.cjs --apk mobile/.toolchain/clutchmarks-authtest-debug.apk --wait 300
  EXPECT: google-signin: PASS
  NOTE: needs the owner's phone and Google account; not claimed by a local build.

- [ ] P17: a signed Windows installer and live update are produced
  CHECK: npm --prefix desktop run dist:release && npm --prefix desktop run verify:signature && npm --prefix desktop run verify:update-metadata
  EXPECT: Valid Authenticode signature on installer and app exe; metadata matches
  NOTE: blocked until the owner supplies WIN_CSC_LINK, WIN_CSC_KEY_PASSWORD and RELEASE_REPO_TOKEN.
