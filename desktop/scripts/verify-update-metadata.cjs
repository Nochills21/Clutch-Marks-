#!/usr/bin/env node
// electron-builder writes latest.yml next to the installer. It is the only file
// the updater reads before choosing a download, so its version and checksums
// must match the artifact that was just signed.
const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
const metadata = path.join(desktop, "release", "latest.yml");
const updateConfig = path.join(desktop, "release", "win-unpacked", "resources", "app-update.yml");

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!fs.existsSync(updateConfig)) fail("metadata: FAIL — packaged app-update.yml is missing");
const config = fs.readFileSync(updateConfig, "utf8");
if (!/^provider:\s*github$/m.test(config)) fail("metadata: FAIL — app-update.yml is not a GitHub feed");
if (!/^owner:\s*Nochills21$/m.test(config)) fail("metadata: FAIL — app-update.yml owner mismatch");
if (!/^repo:\s*Clutch-Marks-Releases$/m.test(config)) fail("metadata: FAIL — app-update.yml repo mismatch");
if (!/^publisherName:\s*\S+/m.test(config)) {
  fail("metadata: FAIL — app-update.yml has no publisherName; electron-updater would skip signature verification");
}

if (!fs.existsSync(metadata)) fail("metadata: FAIL — release/latest.yml is missing");
const text = fs.readFileSync(metadata, "utf8");
const field = (name) => {
  const match = new RegExp(`^${name}:\\s*(.+)$`, "m").exec(text);
  return match ? match[1].trim() : null;
};

const version = field("version");
const artifact = field("path");
const sha512 = field("sha512");
const expectedArtifact = `Clutch Marks Setup ${pkg.version}.exe`;

if (version !== pkg.version) fail(`metadata: FAIL — latest.yml version ${version || "(missing)"} != ${pkg.version}`);
if (!artifact || artifact !== expectedArtifact) {
  fail(`metadata: FAIL — latest.yml path ${artifact || "(missing)"} != ${expectedArtifact}`);
}
if (!sha512 || sha512.length < 64) fail("metadata: FAIL — latest.yml has no sha512");
if (!/^files:\s*$/m.test(text)) fail("metadata: FAIL — latest.yml has no files list");

console.log(`metadata: app-update.yml -> Nochills21/Clutch-Marks-Releases; latest.yml ${version} -> ${artifact}; sha512 present`);
