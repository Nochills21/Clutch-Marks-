# Plan — Clutch Marks desktop and Android production release

Source of truth: `BRIEF-PRODUCTION.md`. Gates: `GATES-PRODUCTION.md`. Existing
product briefs (`BRIEF-DESKTOP.md`, `BRIEF-ANDROID.md`) still own product scope. This
plan only makes those apps releasable and fixes defects found by the release checks.

## What the code does today

- The Android shell builds a signed 1.5.0 release APK from the existing keystore.
  Toolchain, identity, bundled assets, deep link and signature checks pass. The APK
  was rebuilt on 2026-11-13 from the current tree.
- The Windows release contract passes (`electron-updater`, public feed, signing
  configuration and workflow). The current NSIS installer is unsigned; the signature
  and update-metadata checks fail for that reason, not because the code drifted.
- The source desktop verifier runs against a real Electron window. The new unsigned
  packaged exe is refused by this machine's Application Control policy before launch;
  that is the trust blocker, while the package scan and source offline run pass.
- The offline cache stores only server-returned bodies, but `auth.tsx` does not clear
  the cache when a student signs out or a session expires. `LessonNotes.tsx` fetches
  lesson and note bodies without the cache options, so lessons are not available
  offline even though the loader supports them.
- Typecheck, 1,013 Vitest tests and the native bridge (21/21) pass. Root audit reports
  three moderate build-only `glob`/`minimatch` advisories; desktop audit reports none.

## Milestones

### M1 — A release harness that actually runs

1. Add one Windows launch helper to `desktop/scripts/verify-desktop.cjs` and
   `desktop/scripts/verify-offline.cjs`. On Windows it starts Electron through
   `cmd.exe /d /s /c` with quoted arguments; on other platforms it keeps the direct
   spawn. Attach the child `error` event so a launch failure names the cause instead
   of becoming an unhandled `spawn UNKNOWN`.
2. Run the source desktop renderer gates; then run the packaged gates against the
   current `release/win-unpacked` build. If WDAC refuses the unsigned packaged exe,
   use the signed Electron binary with the extracted `app.asar` as the handover already
   does, and state that the unsigned launcher itself was not run.
3. Verify the release contract and the fail-closed signing gate separately. Do not
   make the unsigned build look signed.

### M2 — Android release artifact

1. Rebuild the signed release APK from the current tree with
   `node mobile/scripts/build-apk.cjs release`.
2. Verify identity (`study.clutchmarks.app`, 1.5.0/10500, min 24, target 36, label),
   bundled assets, the auth deep link and APK v2 signature; build the signed AAB
   with `node mobile/scripts/build-apk.cjs aab`.
3. Record the APK size and SHA-256. Do not rebuild or print the keystore; use the
   existing ignored properties file. A Play Store upload and a Google consent test on
   a physical phone stay owner actions.

### M3 — Offline privacy and lesson cache

1. Add `clearOfflineData()` to the offline module. It clears the app-owned `content`,
   `decks`, `outbox` and `meta` stores and is a no-op when IndexedDB is unavailable.
2. Call it when the explicit sign-out completes and when the auth state becomes
   signed out, so a shared machine cannot serve the previous student's cached bodies
   or leave queued reviews for the next account.
3. Pass `{ userId, scope }` to `fetchLessonBodies` and `fetchNoteBodies` in
   `LessonNotes.tsx`, using the same paid/admin/teacher scope rule the note reader
   uses. A refusal still writes nothing.
4. Keep queued practice attempts out: the database has no user INSERT policy for
   them. Flashcard reviews remain the only queued write.

### M4 — Windows release build

1. Build the renderer (`npm run build`) and then the unsigned NSIS installer from the
   current tree. This is the local test artifact, not a signed release.
2. Run `--packaged-clean` on the output and record the installer size and SHA-256.
3. If the current unsigned launcher is blocked by this machine's WDAC policy, record
   that as a machine limitation and exercise the packaged payload through the signed
   Electron binary. Do not claim install/launch by hand.

### M5 — Security and release review

1. Run `npm --prefix desktop audit --omit=dev`, root `npm audit --omit=dev`, a gitleaks
   working-tree scan and the existing security probes. Record accepted build-only
   advisories by GHSA id; do not suppress high or critical findings.
2. Re-check the Electron protocol/CSP/navigation/preload surface with the renderer
   gates, and the Android manifest's exported activity, deep link and sole INTERNET
   permission.
3. Confirm no secret, source map or env file is inside the packaged desktop tree.

### M6 — Verification and handover

1. Re-run typecheck, Vitest, native bridge, desktop renderer/packaged checks, Android
   artifact checks and the installer checks after all edits.
2. Update `LAUNCH-CHECKLIST-DESKTOP.md`, `HANDOVER-DESKTOP.md`,
   `HANDOVER-ANDROID.md` and a production handover with exact commands, sizes, hashes,
   signing state and blocked owner actions.
3. Remove any scratch reports; keep the release artifacts and the evidence sections.

## Order and checkpoints

- [x] **M1** — source renderer/offline gates green; packaged payload passes through the signed Electron binary, unsigned launcher still blocked by Application Control (owner signing blocker), packaged scan clean.
- [x] **M2** — rebuilt and verified Android APK (20.1 MB, signed) and AAB (20.3 MB, signed).
- [x] **M3** — clear offline data on sign-out; cache lesson bodies.
- [x] **M4** — built current Windows installer (114.0 MB); packaged-clean and payload-verified.
- [x] **M5** — security review and findings recorded.
- [x] **M6** — final tests and docs updated.

M1 note: the original `spawn UNKNOWN` did not reproduce; the source verifier starts
Electron directly and passes. The new unsigned packaged exe is refused by Application
Control before launch, so that run is reported blocked, not green.
M4 also pruned prerendered SEO HTML from the Electron package and added a
repeatable NSIS cleanup/compression setting.

Call `next_stage` after each Convio stage. Design is a no-redesign checkpoint; Scaffold
is a no-scaffold checkpoint because both shells already exist; Build screens is M1–M4;
Security review is M5; Test thoroughly re-runs M1–M5; Ship is M6.

## Risks and the answer to each

| Risk | Mitigation |
|---|---|
| Signed Windows release is claimed without a certificate | The release gate exits 2; the artifact is labelled unsigned and `verify:signature` remains red |
| Rebuilt APK loses the keystore or version | The build reads the existing ignored properties; verify package/version/signature before copying |
| Offline cache leaks across accounts | Clear all app-owned stores on sign-out and expiry; cache only server-returned bodies |
| Lesson cache bypasses the paid gate | Pass the same scope as the note reader; refusals are still no-row and never cached |
| Electron verify is flaky on Windows | One launch helper with a named error; source and packaged runs are separate |
| Build output is stale | Build the renderer before both the APK and the installer; record timestamps and hashes |
