#!/usr/bin/env node
/**
 * Regenerates `public/downloads/qr-android-<version>.svg` from package.json.
 *
 * The Android card in `frontend/src/lib/downloadsContent.ts` builds its APK URL
 * from `APP_VERSION` (package.json's version), so the QR encodes exactly that
 * URL. The version is in the filename on purpose: a release that bumps the
 * version without regenerating leaves no QR for the new file, and
 * `frontend/src/lib/downloadsContent.test.ts` fails instead of shipping a code
 * that scans to the previous build.
 *
 * `qrcode` is not a project dependency — install it for the run only:
 *   npm install --no-save --no-package-lock qrcode
 *   node scripts/generate-app-qr.cjs
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "downloads");

let QR;
try {
  QR = require(path.join(ROOT, "node_modules", "qrcode"));
} catch {
  console.error(
    "qrcode is not installed. Run: npm install --no-save --no-package-lock qrcode",
  );
  process.exit(2);
}

const version = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version;
const url = `https://github.com/Nochills21/Clutch-Marks-Releases/releases/download/v${version}-downloads/clutchmarks-${version}-release.apk`;
const target = path.join(OUT_DIR, `qr-android-${version}.svg`);

for (const file of fs.readdirSync(OUT_DIR)) {
  if (/^qr-android-.*\.svg$/.test(file) && file !== path.basename(target)) {
    fs.unlinkSync(path.join(OUT_DIR, file));
    console.log(`removed stale ${file}`);
  }
}

QR.toString(url, { type: "svg", margin: 2, width: 240, errorCorrectionLevel: "M" }).then((svg) => {
  fs.writeFileSync(target, svg);
  console.log(`wrote ${path.relative(ROOT, target)} (${svg.length} bytes) for ${url}`);
});
