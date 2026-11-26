# Signed releases and auto-update

Status at 2026-11-25: the release path is implemented, and **no signed installer
has been produced yet**. The owner has chosen a PFX certificate; it is not present
on this machine and the GitHub secrets are not configured. The existing
`desktop/release/Clutch Marks Setup 1.5.0.exe` is the older unsigned build and
still shows the unknown-publisher warning. Nothing in this document changes that
until the steps below are completed.

Because the signed path cannot ship yet, installed builds get their update
notice from the release manifest instead — an unsigned-safe browser download
(`docs/app-updates.md`). It runs 14 s after launch, only when electron-updater
has offered nothing, so a signed `latest.yml` release takes over automatically
once one exists.

## What is wired

| Piece | Where | Behaviour |
|---|---|---|
| Signing | `desktop/package.json` → `win.signtoolOptions` | SHA-256 Authenticode, RFC 3161 timestamp from DigiCert |
| Signing gate | `desktop/scripts/require-release-env.cjs` | Refuses to start without the PFX, password and release token |
| Signature proof | `desktop/scripts/verify-signature.cjs` | `Get-AuthenticodeSignature` must report `Valid` for the installer **and** the app exe, with a signer and timestamp |
| Update runtime | `desktop/main.cjs` | Packaged app checks 10 s after launch, downloads in the background, then offers Restart / Later |
| Update feed | `Nochills21/Clutch-Marks-Releases` | Public GitHub Releases; the code repo stays private |
| Unsigned update path | `desktop/main.cjs` + `desktop/update-manifest.cjs` | Reads `https://clutchmarks.study/downloads/releases.json` 14 s after launch and offers the newer installer as a browser download when electron-updater has nothing to offer. This is the path that works before a certificate exists. See `docs/app-updates.md`. |
| Release workflow | `.github/workflows/desktop-release.yml` | Windows runner; signed build; verifies signature and `latest.yml`; publishes |
| Artifact metadata | `electron-builder` + `desktop/scripts/verify-update-metadata.cjs` | Requires `app-update.yml`, `publisherName`, `latest.yml`, a matching version and SHA-512 |

The public release repo contains only release artifacts and metadata. It has no
application source.

## Required secrets

Add these to **the private code repository** (Settings → Secrets and variables →
Actions), not to the public release repo:

| Secret | Value |
|---|---|
| `WIN_CSC_LINK` | Base64 of the `.pfx` code-signing certificate |
| `WIN_CSC_KEY_PASSWORD` | The `.pfx` password |
| `RELEASE_REPO_TOKEN` | Fine-grained GitHub PAT with **Contents: Read and write** on `Nochills21/Clutch-Marks-Releases` only |

`RELEASE_REPO_TOKEN` is passed to `electron-builder` as `GH_TOKEN`. The workflow
does not use the private repo's `GITHUB_TOKEN` for publishing, because that token
cannot write to another repository. No token is embedded in the app.

PowerShell can create the Base64 value without printing the certificate:

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\path\to\clutch-marks.pfx")) |
  Set-Clipboard
```

Paste it into the secret field, then clear the clipboard. Never commit the PFX,
its password or a token; `*.pfx`, `*.p12`, `*.cer` and `desktop/secrets/` are
gitignored.

## Certificate requirements

Use a certificate issued by a publicly trusted CA with the **Code Signing** EKU.
An OV or EV certificate is suitable. A self-signed certificate is not: it would
still show an unknown publisher on a student's PC and is explicitly outside this
work.

The certificate's subject CN becomes the `publisherName` that `electron-builder`
writes into `app-update.yml`. `electron-updater` uses that name to verify the
downloaded installer. The release check fails if `publisherName` is missing,
because the library otherwise skips update signature verification.

A new OV certificate may still trigger SmartScreen until Microsoft has enough
reputation for it. A trusted signature removes the "unknown publisher" identity
warning; it does not guarantee that every new certificate has instant SmartScreen
reputation.

## Cut a release

1. Make sure the root and desktop versions match, and both are higher than the
   version already installed. The updater will never install the same or an older
   version.
2. Run the local checks:

   ```bash
   npm --prefix desktop run verify:release-config
   npm --prefix desktop audit --omit=dev
   ```

3. Commit the version change and push it to `main`.
4. Create and push a tag:

   ```bash
   git tag desktop-v1.5.1
   git push origin desktop-v1.5.1
   ```

5. The **Desktop release** workflow builds the renderer, installs the desktop
   package with `npm ci`, runs the fail-closed release gate, signs the app and
   installer, verifies the Authenticode signature and metadata, and only then
   creates the release in `Nochills21/Clutch-Marks-Releases`. The build itself uses
   `--publish never`, so a failed check cannot leave a live asset.
6. Confirm the public release has `Clutch Marks Setup <version>.exe`, its
   `.blockmap` if generated, and `latest.yml`; then confirm the installer's
   `Get-AuthenticodeSignature` is `Valid` on a clean Windows machine.

The workflow also accepts **Run workflow** from the Actions tab. That is useful
for a release candidate, but it must still use a higher version than the installed
build for clients to see it.

## How an installed client updates

- On a packaged launch, the app waits 10 seconds, then reads the public GitHub
  release feed. Source runs, `--verify`, `--offline-verify` and capture runs skip
  the check.
- A newer installer downloads in the background. When it is ready, the app shows
  **Restart and update** / **Later**.
- `Later` does not install on quit. The downloaded update remains available for
  the next launch; choosing Restart runs the NSIS installer with
  `quitAndInstall`.
- The updater verifies the downloaded file's publisher against `publisherName`
  from `app-update.yml`. The installer itself is Authenticode-signed before it is
  published.
- If the feed is unavailable, the app logs the failure and continues normally.
  There is no blocking update screen.

## Manual verification

On a Windows machine with a trusted certificate and the secrets set:

```bash
# Full signed build (requires the three secrets); publishes nothing itself
npm --prefix desktop run dist:release

# The two checks the release script runs
npm --prefix desktop run verify:signature
npm --prefix desktop run verify:update-metadata
```

`verify-signature` fails on the existing unsigned 1.5.0 installer with a
`NotSigned` status. That is the expected negative result, not a test failure of
the new pipeline.

To test an update, install a signed version, publish a signed build with a higher
version, launch the installed app, wait for the prompt, choose Restart, and confirm
the installed version changes. This has **not** been run because no signed
artifact exists yet.

## Rollback and revocation

- A bad update can be unpublished from the public release repo. Existing clients
  keep their installed version.
- Do not reuse a version that has already been published; publish a higher one.
- If the PFX is compromised, remove `WIN_CSC_LINK` and `WIN_CSC_KEY_PASSWORD` from
  the repository secrets immediately, revoke the certificate with the CA, obtain a
  replacement, and publish a higher signed version. Clients only accept updates
  whose publisher matches the configured name.
- Removing the public release or the repo makes the feed unavailable; the app
  continues to run its current version and logs the failed check.

## Microsoft Store (free, no certificate)

An unsigned installer is what students are blocked by: SmartScreen refuses an
unknown publisher, and a signed-but-new certificate still warns until it has
reputation. The Store is the one route that removes the prompt entirely, and it
costs nothing — registration is free for individual and company accounts alike
(the old $19 and $99 onboarding fees were waived), and a Store-published package
is re-signed by Microsoft, so no certificate is bought or managed.

1. Register at **storedeveloper.microsoft.com**. That entry point is the only one
   on the free flow; starting from Partner Center directly still asks for the fee.
2. Reserve the app name, then copy **Product identity** from Partner Center.
3. Build and check the package with those names:

   ```bash
   cd desktop
   STORE_PUBLISHER="CN=<Publisher from Product identity>" \
   STORE_IDENTITY_NAME="<Identity Name from Product identity>" \
   npm run dist:store          # -> release-store/Clutch Marks <version>.appx
   npm run verify:store        # reads AppxManifest.xml back out of the package
   ```

4. Upload the `.appx` in Partner Center, fill in the listing and age/content
   ratings, and submit. Certification re-signs the package, so the result
   installs with no SmartScreen prompt and updates through the Store.

Measured 2026-11-25 with a placeholder identity (`STORE_PUBLISHER=CN=00000000-…`,
`STORE_IDENTITY_NAME=TestPublisher.ClutchMarks`): `npm run dist:store` built
`release-store/Clutch Marks 2.0.2.appx` (160 MB, x64, deliberately unsigned) and
`verify:store` read `Identity Name`/`Publisher`/`Version 2.0.2.0` and
`Windows.Desktop 10.0.17763.0 … 10.0.22621.0` back out of the manifest. So the
pipeline is finished and the only missing input is the real Product identity from
the account. Partner Center's Packages page accepts a bare `.appx` (it lists
`.appx`, `.appxbundle`, `.appxupload` alongside the MSIX forms), which is what
the script produces; a `.appxupload` is a recommendation, not a requirement, for
a single x64 package.

Until either route lands, the `.exe` on `/downloads` is still unsigned and every
install hits SmartScreen, so the Windows card says how to continue (More info →
Run anyway) instead of leaving the reader at the green wall. For signed EXE
distribution outside the Store, Microsoft's current option is **Azure Artifact
Signing** (formerly Trusted Signing), about $9.99/month, for organisations in the
US/Canada/EU/UK and individuals in the US/Canada only; it builds reputation over
time, so the first installs still warn. An OV/EV certificate has the same
reputation trade-off, except EV.

Two consequences of shipping through the Store:

- The identity is per-account, so `dist:store` refuses to run without
  `STORE_PUBLISHER` and `STORE_IDENTITY_NAME` instead of guessing them, and
  `verify:store` fails when the package disagrees with either.
- A Store build skips the GitHub update feed (`process.windowsStore` in
  `main.cjs`), because Store policy does not allow an app to replace itself
  outside the Store. A new version means a new submission, not a `latest.yml`.

SmartScreen is not the only thing that blocks a download. If **Defender or
another AV** quarantines the installer, that is a false positive, not a
reputation problem: submit the file at
`https://www.microsoft.com/en-us/wdsi/filesubmission`, which is free and usually
answered within a few days. Signing neither causes nor prevents it.

## Deliberately not covered

- Buying the certificate and creating the PAT are owner actions.
- macOS and Linux packaging.
- Wiping SmartScreen reputation, which is controlled by Microsoft.
- Automatic installation without the user's Restart choice.
