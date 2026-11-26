#!/usr/bin/env node
// Writes the release manifest both shells read to decide whether an update
// exists.
//
// The two apps cannot share an update mechanism — Windows replaces itself with
// electron-updater, and an APK installed outside Play can only hand a new
// package to Android's installer — so they share the *answer* instead: one JSON
// document naming the current build for each platform, its download URL and, for
// anything built from now on, its SHA-256.
//
//   node scripts/write-release-manifest.cjs --apk mobile/artifacts/clutchmarks-2.0.2-release.apk \
//     --notes "Fixes the AI marker's 503 retry."
//   node scripts/write-release-manifest.cjs --check        # validate the committed file
//
// The Windows installer is 114 MB and lives on the GitHub release, so this
// machine usually does not have it: `--win` makes it hash a local copy when one
// exists, and otherwise the committed entry keeps its URL and size with
// `sha256: null`. A build published by `.github/workflows/release-artifacts.yml`
// always supplies both files.
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "public", "downloads", "releases.json");
const RELEASES = "https://github.com/Nochills21/Clutch-Marks-Releases/releases/download";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : null;
};
const has = (name) => args.includes(`--${name}`);

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
const siteVersion = readJson("package.json").version;
// The APK is always the site's own version (`APP_VERSION` in the Downloads
// page). The Windows installer is not: 2.0.2 rebuilt Android only, so the
// published `.exe` is still 2.0.1, and pointing the manifest at a 2.0.2 asset
// would advertise an update that 404s.
const androidVersion = siteVersion;
const downloadsSource = fs.readFileSync(path.join(ROOT, "frontend/src/lib/downloadsContent.ts"), "utf8");
const windowsVersion =
  /WINDOWS_INSTALLER_VERSION\s*=\s*"([0-9.]+)"/.exec(downloadsSource)?.[1] ?? readJson("desktop/package.json").version;

const androidFile = `clutchmarks-${androidVersion}-release.apk`;
const windowsFile = `Clutch-Marks-Setup-${windowsVersion}.exe`;
const urlFor = (version, file) => `${RELEASES}/v${version}-downloads/${file}`;

function sha256(file) {
  const hash = crypto.createHash("sha256");
  hash.update(fs.readFileSync(file));
  return hash.digest("hex");
}

function fail(message) {
  console.error(`manifest: FAIL — ${message}`);
  process.exit(1);
}

function check() {
  if (!fs.existsSync(OUT)) fail("public/downloads/releases.json is missing");
  const manifest = JSON.parse(fs.readFileSync(OUT, "utf8"));
  for (const platform of ["android", "windows"]) {
    const channel = manifest[platform];
    if (!channel) fail(`${platform} entry is missing`);
    if (!/^\d+\.\d+\.\d+$/.test(channel.version)) fail(`${platform} version ${channel.version} is not x.y.z`);
    const expected = platform === "android" ? urlFor(androidVersion, androidFile) : urlFor(windowsVersion, windowsFile);
    if (channel.url !== expected) fail(`${platform} url does not match the published asset:\n  manifest ${channel.url}\n  expected ${expected}`);
    if (channel.sha256 !== null && !/^[a-f0-9]{64}$/.test(String(channel.sha256))) {
      fail(`${platform} sha256 is neither 64 hex characters nor null`);
    }
    if (!(channel.size > 0)) fail(`${platform} size is missing`);
  }
  console.log(
    `manifest: OK — android ${manifest.android.version} (${manifest.android.sha256 ? "sha256" : "no hash"}), ` +
      `windows ${manifest.windows.version} (${manifest.windows.sha256 ? "sha256" : "no hash"}); site ${siteVersion}`,
  );
}

function write() {
  const apkPath = flag("apk") ? path.resolve(flag("apk")) : null;
  const winPath = flag("win") ? path.resolve(flag("win")) : null;
  if (apkPath && !fs.existsSync(apkPath)) fail(`${apkPath} does not exist`);
  if (winPath && !fs.existsSync(winPath)) fail(`${winPath} does not exist`);

  const existing = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
  const notes = flag("notes") || "Bug fixes and content updates.";

  const manifest = {
    // Both shells compare against their own version, so the manifest has to say
    // which build it describes; the site version is the release it shipped with.
    site: siteVersion,
    generatedAt: new Date().toISOString().slice(0, 10),
    android: {
      version: androidVersion,
      url: urlFor(androidVersion, androidFile),
      size: apkPath ? fs.statSync(apkPath).size : existing.android?.size ?? 0,
      sha256: apkPath ? sha256(apkPath) : existing.android?.sha256 ?? null,
      notes,
    },
    windows: {
      version: windowsVersion,
      url: urlFor(windowsVersion, windowsFile),
      // A published asset this machine does not have still has a size: it is
      // read from the release's own Content-Length (113,804,308 for 2.0.1) and
      // passed with `--win-size`, so the manifest never claims 0 bytes.
      size: winPath ? fs.statSync(winPath).size : Number(flag("win-size")) || existing.windows?.size || 0,
      sha256: winPath ? sha256(winPath) : existing.windows?.sha256 ?? null,
      notes,
    },
  };

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`manifest: wrote ${path.relative(ROOT, OUT)} — android ${androidVersion}, windows ${windowsVersion}`);
}

if (has("check")) check();
else write();
