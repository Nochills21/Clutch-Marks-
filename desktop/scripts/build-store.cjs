#!/usr/bin/env node
// Microsoft Store build (`npm run dist:store`).
//
// The Store re-signs what it publishes, so this path needs no certificate and no
// PFX secret. It does need the identity reserved in Partner Center: the package's
// Publisher must equal the account's publisher string and its Identity Name must
// equal the app's reserved name, or certification rejects the upload. Both are
// per-account, so they are read from the environment and never guessed.
//
// The result updates through the Store rather than the GitHub feed: packaged
// Store builds skip the updater (see setupAutoUpdate in main.cjs), because Store
// policy does not allow an app to replace itself outside the Store.
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const root = path.join(desktop, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
const rootPkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

const publisher = (process.env.STORE_PUBLISHER || "").trim();
const identityName = (process.env.STORE_IDENTITY_NAME || "").trim();
const displayName = (process.env.STORE_DISPLAY_NAME || pkg.build.productName || "Clutch Marks").trim();

const OUTPUT_DIR = "release-store";

function fail(message) {
  console.error(`store-build: FAIL — ${message}`);
  process.exit(2);
}

if (process.platform !== "win32") fail("a Store package must be built on Windows");
if (pkg.version !== rootPkg.version) fail(`desktop ${pkg.version} != root ${rootPkg.version}`);

const missing = [];
if (!publisher) missing.push("STORE_PUBLISHER (Partner Center > Product identity > Publisher, e.g. CN=A1B2…)");
if (!identityName) missing.push("STORE_IDENTITY_NAME (Partner Center > Product identity > Identity Name)");
if (missing.length) {
  console.error("store-build: FAIL — refusing to build a package whose identity will not match the Store");
  for (const item of missing) console.error(`  missing ${item}`);
  process.exit(2);
}
if (!publisher.startsWith("CN=")) fail('STORE_PUBLISHER must be the whole "CN=…" string Partner Center shows');
if (!/^[A-Za-z0-9][A-Za-z0-9.-]{2,49}$/.test(identityName)) {
  fail("STORE_IDENTITY_NAME must be 3-50 letters, digits, dots or dashes (e.g. 1234Publisher.ClutchMarks)");
}
if (!/^[A-Za-z0-9][A-Za-z0-9 ._-]{0,63}$/.test(displayName)) {
  fail("STORE_DISPLAY_NAME must be the app name shown in the Store");
}

const builder = path.join(desktop, "node_modules", "electron-builder", "cli.js");
if (!fs.existsSync(builder)) fail("electron-builder is not installed; run npm install in desktop/ first");

function run(args, label) {
  const result = spawnSync(process.execPath, args, { cwd: desktop, stdio: "inherit" });
  if (result.error) fail(`${label} could not start: ${result.error.message}`);
  if (result.status !== 0) fail(`${label} exited ${result.status}`);
}

// The renderer is the same bundle the site serves, so it has to be staged first.
run([path.join(__dirname, "prepare-renderer.cjs")], "prepare-renderer");

run(
  [
    builder,
    "--win",
    "appx",
    "--x64",
    "--publish",
    "never",
    `-c.directories.output=${OUTPUT_DIR}`,
    `-c.appx.publisher=${publisher}`,
    `-c.appx.identityName=${identityName}`,
    `-c.appx.publisherDisplayName=${displayName}`,
    `-c.appx.displayName=${displayName}`,
    "-c.appx.applicationId=ClutchMarks",
  ],
  "electron-builder",
);

const appx = path.join(desktop, OUTPUT_DIR, `Clutch Marks ${pkg.version}.appx`);
if (!fs.existsSync(appx)) fail(`no package at ${path.relative(desktop, appx)}`);
const megabytes = (fs.statSync(appx).size / 1048576).toFixed(0);
console.log(`store-build: built ${path.relative(desktop, appx)} (${megabytes} MB)`);
console.log(`store-build: identity ${identityName} / ${publisher}`);
console.log("store-build: unchanged by signing — the Store re-signs on certification");
