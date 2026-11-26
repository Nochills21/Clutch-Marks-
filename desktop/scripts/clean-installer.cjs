#!/usr/bin/env node
// electron-builder generates the NSIS uninstaller by staging and spawning an
// installer; on this machine that spawn answers `spawn UNKNOWN` whenever
// release/ already holds an installer from a previous run (measured twice,
// 2026-11-11). Clearing the pair first makes the build deterministic. The
// unpacked build and the .7z are left alone: the same run rewrites them.
const fs = require("node:fs");
const path = require("node:path");

const release = path.join(__dirname, "..", "release");
if (!fs.existsSync(release)) process.exit(0);

for (const name of fs.readdirSync(release)) {
  // The .7z is the NSIS payload. A failed compression leaves a partial archive
  // that the next run would append to instead of rebuilding.
  if (/^(Clutch Marks Setup .*\.(exe|exe\.blockmap)|clutchmarks-desktop-.*\.nsis\.7z)$/.test(name)) {
    fs.rmSync(path.join(release, name), { force: true });
    console.log(`removed stale ${name}`);
  }
}
