#!/usr/bin/env node
// A release must never fall through to an unsigned installer. electron-builder
// skips signing silently when no certificate is present, so this check runs
// before it starts. Secret values are never printed.
const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const root = path.join(desktop, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
const rootPkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

const certificate = process.env.WIN_CSC_LINK || process.env.CSC_LINK;
const password = process.env.WIN_CSC_KEY_PASSWORD || process.env.CSC_KEY_PASSWORD;
const token = process.env.GH_TOKEN;
const publish = (pkg.build && pkg.build.publish) || [];
const github = publish.find((entry) => entry && entry.provider === "github");

const missing = [];
if (!certificate) missing.push("WIN_CSC_LINK (base64 PFX)");
if (!password) missing.push("WIN_CSC_KEY_PASSWORD");
if (!token) missing.push("GH_TOKEN (a token with contents:write on the releases repo)");

if (process.platform !== "win32") {
  console.error("release-env: FAIL — a Windows Authenticode release must be built on Windows");
  process.exit(2);
}
if (pkg.version !== rootPkg.version) {
  console.error(`release-env: FAIL — desktop ${pkg.version} != root ${rootPkg.version}`);
  process.exit(2);
}
if (!github || github.owner !== "Nochills21" || github.repo !== "Clutch-Marks-Releases") {
  console.error("release-env: FAIL — publish target is not the public Clutch-Marks-Releases repo");
  process.exit(2);
}
if (github.private === true) {
  console.error("release-env: FAIL — the update feed must be publicly readable");
  process.exit(2);
}
if (missing.length) {
  console.error("release-env: FAIL — refusing to build an unsigned release");
  for (const item of missing) console.error(`  missing ${item}`);
  console.error("  see desktop/SIGNING-AND-UPDATES.md");
  process.exit(2);
}

// The token is intentionally not echoed, and neither is the certificate path:
// the PFX is supplied as base64, so even its path can identify the certificate.
console.log(`release-env: signing material present; publishing ${pkg.version} to ${github.owner}/${github.repo}`);
