# Plan — designed Clutch Marks installer

Convio feature `prj_5a264629fd527352340a`, stage 2. Scope is the Windows
installer only; the Electron runtime, updater feed, signing configuration and app
features are not changed.

## Outcome

An assisted NSIS setup that looks like Clutch Marks before the app opens: custom
sidebar and header artwork, a branded app/installer icon, a short welcome page,
clear install and finish copy, and a matching uninstaller. The existing per-user
install, directory choice, shortcuts, update publisher pin and fail-closed signed
release path stay intact.

## Decisions

- Keep `oneClick: false`, per-user installation, directory selection, and the
  GitHub update feed exactly as they are.
- Generate the NSIS assets from `public/brand/mark-512.png` with the root
  `sharp` dependency. BMPs are written as uncompressed 24-bit files because MUI
  does not reliably accept 32-bit alpha bitmaps.
- Build one multi-size `.ico` (16–256 px) by wrapping PNG frames in an ICO
  container. This removes the current machine-specific absolute icon path.
- Put the welcome/finish wording in `desktop/build/installer.nsh`. Do not replace
  the builder's finish-page function: it owns the “launch app” action and updater
  hand-off.
- Generate a PNG preview for design review; it is not a runtime asset.
- Do not bump the version. There is no release or commit in this pass.

## Tasks

1. **Artwork generator** — add `desktop/scripts/generate-installer-art.cjs`,
   producing `installer-sidebar.bmp` (164×314), `uninstaller-sidebar.bmp`
   (164×314), `installer-header.bmp` (150×57), `icon.ico`, PNG previews and a
   welcome-page mock.
   *Test:* `node desktop/scripts/generate-installer-art.cjs --check`.
2. **Installer wiring** — add `desktop/build/installer.nsh` and update
   `desktop/package.json` with relative sidebar/header/icon/include paths and
   the welcome/finish/uninstall copy.
   *Test:* `node desktop/scripts/check-installer-design.cjs`; assert 24-bit BMPS,
   ICO frames, no absolute paths, and the stock finish action preserved.
3. **Build** — run the unsigned `npm --prefix desktop run dist`.
   *Test:* build exits 0, produces `desktop/release/Clutch Marks Setup 1.5.0.exe`,
   and the release metadata is unchanged.
4. **Security and handoff** — rerun the release contract and packaged-secret scan;
   record that signing, installer execution and SmartScreen reputation remain
   owner-dependent and were not exercised.

## Verification

- `node desktop/scripts/generate-installer-art.cjs --check`
- `node desktop/scripts/check-installer-design.cjs`
- `npm --prefix desktop run dist`
- `npm --prefix desktop run verify:release-config`
- `node desktop/scripts/verify-desktop.cjs --packaged-clean`
- Visual review of `desktop/build/installer-preview.png`

## Risks

- NSIS requires 24-bit BMPs; the generator and checker both enforce that.
- The header is rendered on the right of MUI pages at 150×57; content is kept
  inside a safe margin and previewed at native size.
- Per-user installs still show the install-mode page where electron-builder
  expects it. The custom copy does not change page order or elevation.
- No signed installer can be produced on this machine: the PFX, password and
  release token are still owner-supplied secrets.
- The existing unsigned installer may be blocked by Windows Defender Application
  Control. A successful compile is not proof that the UI was clicked through.
