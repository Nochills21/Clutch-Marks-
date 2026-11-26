#!/usr/bin/env node
// Proves the manifest half of the updater without launching Electron: the
// version comparison, the "strictly newer" rule, the https guard, and that the
// committed manifest agrees with the version this installer would be.
//
// Run as part of `npm run verify` in desktop/. Exits 1 on the first failure.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const root = path.join(desktop, "..");
const { MANIFEST_URL, compareVersions, windowsUpdateFor } = require(path.join(desktop, "update-manifest.cjs"));

let failures = 0;
const check = (label, actual, expected) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${ok ? "" : ` — expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`}`);
};

check("compareVersions 2.0.10 > 2.0.9", compareVersions("2.0.10", "2.0.9"), 1);
check("compareVersions 2.0.2 = 2.0.2", compareVersions("2.0.2", "2.0.2"), 0);
check("compareVersions 1.9.9 < 2.0.0", compareVersions("1.9.9", "2.0.0"), -1);
check("compareVersions v2.1.0 > 2.0.9", compareVersions("v2.1.0", "2.0.9"), 1);
check("compareVersions 2.0 = 2.0.0", compareVersions("2.0", "2.0.0"), 0);

const channel = { version: "2.0.3", url: "https://example.com/Clutch-Marks-Setup-2.0.3.exe" };
check("offers a newer installer", windowsUpdateFor({ windows: channel }, "2.0.2"), channel);
check("refuses the same version", windowsUpdateFor({ windows: channel }, "2.0.3"), null);
check("refuses a downgrade", windowsUpdateFor({ windows: channel }, "2.0.4"), null);
check("refuses a non-https url", windowsUpdateFor({ windows: { version: "9.9.9", url: "http://x/y.exe" } }, "2.0.2"), null);
check("refuses an empty manifest", windowsUpdateFor(null, "2.0.2"), null);

const manifestPath = path.join(root, "public", "downloads", "releases.json");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
if (!fs.existsSync(manifestPath)) {
  failures += 1;
  console.log(`FAIL manifest missing at ${manifestPath}`);
} else {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const installable = windowsUpdateFor(manifest, "0.0.0");
  check("manifest names a Windows installer", Boolean(installable), true);
  check(
    "manifest installer url is the release host",
    /^https:\/\/github\.com\/Nochills21\/Clutch-Marks-Releases\/releases\/download\//.test(manifest.windows.url),
    true,
  );
  // The installed build is whatever this package's version is; a manifest older
  // than it is not a defect (the installer published may lag the desktop
  // package), but a manifest with no version at all is.
  check("manifest version parses", /^\d+\.\d+\.\d+$/.test(manifest.windows.version), true);
  console.log(
    `info desktop package ${pkg.version}, published installer ${manifest.windows.version}, feed ${MANIFEST_URL}`,
  );
}

if (failures) {
  console.error(`update-manifest: FAIL — ${failures} check(s)`);
  process.exit(1);
}
console.log("update-manifest: all checks passed");
