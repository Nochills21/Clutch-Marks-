# App updates (Windows installer and Android APK)

Two shells, one question: *is there a newer build than the one I am running?*
This note covers how each answers it, what the release step has to publish, and
what each platform genuinely cannot do.

## The release manifest

`public/downloads/releases.json` (served at
`https://clutchmarks.study/downloads/releases.json`) is the shared answer:

```json
{
  "site": "2.0.2",
  "generatedAt": "2026-11-25",
  "android": { "version": "2.0.2", "url": "…/v2.0.2-downloads/clutchmarks-2.0.2-release.apk", "size": 24150002, "sha256": "a355d612…", "notes": "…" },
  "windows": { "version": "2.0.1", "url": "…/v2.0.1-downloads/Clutch-Marks-Setup-2.0.1.exe", "size": 113804308, "sha256": null, "notes": "…" }
}
```

Written by `npm run release:manifest -- --apk <apk> [--win <exe>] --notes "…"`,
validated by `npm run check:release-manifest`. The APK entry is always the
site's own version; the Windows entry follows `WINDOWS_INSTALLER_VERSION` in
`frontend/src/lib/downloadsContent.ts`, because the two builds do not always
ship together (2.0.2 rebuilt Android only, so the published `.exe` is still
2.0.1). `frontend/src/lib/appUpdates.test.ts` fails if the manifest and the
Downloads page disagree about either version or URL — a bump that updates one
surface and not the other would otherwise leave installed apps silent forever.

`sha256` is `null` only for a build that predates this manifest; every artifact
built from here on is hashed by the writer.

## Windows

1. **electron-updater** (signed path). `desktop/main.cjs` checks 10 s after
   launch against `latest.yml` on a published GitHub release, downloads in the
   background, verifies the publisher, then offers *Restart and update*.
   Requires the certificate and the three repository secrets in
   `desktop/SIGNING-AND-UPDATES.md`. Until those exist there is no published
   release for it to read.
2. **Release manifest** (works unsigned). 14 s after launch, if
   electron-updater has offered nothing, the app reads the manifest above and —
   when `windows.version` is strictly newer than `app.getVersion()` — offers
   *Download the update*, which opens the installer in the browser. It never
   installs silently, and it never offers the same version or a downgrade.

The two prompts cannot both appear: the manifest check is skipped as soon as
electron-updater emits `update-available`. Store packages (`process.windowsStore`)
skip both, because Store policy does not allow an app to replace itself.

`npm --prefix desktop run verify:update-manifest` proves the comparison, the
strictly-newer rule, the https guard and the committed manifest — no Electron
needed.

## Android

An APK installed outside Google Play cannot replace itself: only the system
installer can, after the student allows installs from this app. So the app does
what it can and says what it does:

- `frontend/src/components/AppUpdateNotice.tsx` runs only inside the Capacitor
  shell, at most once per six hours (per device, in `localStorage`).
- It fetches the manifest from **`https://clutchmarks.pages.dev`**, not from
  `clutchmarks.study`: Capacitor claims that origin for its bundled asset server
  (`server.hostname`), so a request to it is answered by the copy of the site
  inside the APK — the stale document asking whether it is stale. The Pages
  hostname is the same deployment on a host the WebView does not intercept.
- When a newer version is published it shows a dismissible card ("Version X is
  available") with a **Download and install** button. Inside the shell that
  button calls the native `ApkUpdate` plugin
  (`mobile/android/app/src/main/java/study/clutchmarks/app/ApkUpdatePlugin.java`,
  registered in `MainActivity`), which downloads the APK from the manifest URL,
  hashes it while it streams, and compares the result with the published
  `sha256` before anything reaches the installer. A mismatch deletes the file
  and installs nothing.
- Android 8+ asks once for "install unknown apps", and the card asks for that
  grant **before** the download: its button calls `canInstall` first
  (`{ openSettings: true }`, which opens this app's Settings page when the answer
  is false). Nothing is fetched while the grant is missing; after "Allow from
  this source" one tap downloads, verifies and installs in one go. The plugin
  still answers `needsPermission` if Android blocks at the installer anyway
  (the grant can be revoked mid-download), and the card explains that too.
- The verified file is kept in the app's cache with a sidecar digest, so a retry
  after the Settings round trip installs the bytes already on disk instead of
  downloading 24 MB again.
- The install itself is still the student's confirmation — Android's package
  installer owns that screen. There is no browser round trip.
- If the shell predates the plugin, or the manifest publishes no `sha256` (a
  build from before the writer hashed its artifacts), the button stays a plain
  link the native bridge hands to Chrome, and the card offers that browser
  route again whenever an in-app attempt fails.
- Dismissing stores the version, so the card returns with the next release and
  not before.

A silent, self-installing update would need Google Play (Play Core's in-app
update API) or device-owner privileges; neither is available to a sideloaded
APK. When the app reaches Play, this notice is the thing to replace with the
Play in-app update flow.

## Release checklist

1. Bump the version(s) and build the artifacts
   (`mobile/artifacts/clutchmarks-<v>-release.apk`, the Windows installer).
2. Publish them to the `v<version>-downloads` prerelease.
3. `npm run release:manifest -- --apk mobile/artifacts/clutchmarks-<v>-release.apk [--win "<installer>.exe"] --win-size <bytes> --notes "…"`.
4. `npm run check:release-manifest`, then commit `public/downloads/releases.json`
   with the version bump and deploy the site — the manifest only reaches clients
   through the deploy.
5. A signed `latest.yml` release, when one exists, takes precedence for Windows
   automatically; nothing in the manifest has to change.

## Limits

- Windows: the unsigned installer still shows SmartScreen, and the update is a
  browser download the student runs — not a silent swap.
- Android: the student confirms the install; Android's "install unknown apps"
  prompt appears the first time. `REQUEST_INSTALL_PACKAGES` is declared in
  `mobile/android/app/src/main/AndroidManifest.xml`; a sideloaded APK needs no
  more than that, but a Play listing would have to justify the permission in the
  Console, and Play's own in-app update API is the right path there. The download is verified against the manifest's
  SHA-256, not against a signing certificate: the check proves the bytes are the
  ones the manifest published (over https), and Android's own signature check
  still runs at install time.
- Windows: the unsigned installer still shows SmartScreen, and the update is a
  browser download the student runs — not a silent swap.
