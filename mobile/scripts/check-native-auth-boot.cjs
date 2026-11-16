#!/usr/bin/env node
/**
 * Release-time guard for native Google sign-in.
 *
 * The Android app finishes the Google handshake through
 * study.clutchmarks.app://auth-callback, handled by the hook that
 * installNativeAuthBridge() publishes. If the entry bundle never calls it,
 * MainActivity delivers the deep link to a page with no handler: the browser
 * returns, nothing happens, and no error is shown. That is exactly the state
 * this repo shipped in until 2026-11-07.
 *
 * A source grep is not enough (the module is imported by the auth page for other
 * helpers), so the call passes a marker string. The marker lives in
 * frontend/src/lib/nativeAuthBoot.json; src/main.tsx imports it and this
 * checker reads the same file, so the expected value cannot drift. This checks
 * the built entry chunk for it — a bundle that drops the install cannot contain
 * it. build-apk.cjs runs this before Gradle, so the APK is never packaged from
 * such a bundle.
 *
 * Usage:
 *   node mobile/scripts/check-native-auth-boot.cjs [--dist mobile/www]
 *   node mobile/scripts/check-native-auth-boot.cjs --self-test
 */
"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const MOBILE = path.resolve(__dirname, "..");
const ROOT = path.resolve(MOBILE, "..");
const MARKER_FILE = path.join(ROOT, "frontend/src/lib/nativeAuthBoot.json");

let MARKER;
try {
  const markerSource = JSON.parse(fs.readFileSync(MARKER_FILE, "utf8"));
  MARKER = typeof markerSource.marker === "string" ? markerSource.marker.trim() : "";
} catch (error) {
  console.error(
    `native-auth-boot: cannot read the shared marker from ${path.relative(ROOT, MARKER_FILE)}: ${error.message}`
  );
  process.exit(1);
}
if (!MARKER) {
  console.error(`native-auth-boot: the shared marker in ${path.relative(ROOT, MARKER_FILE)} is empty`);
  process.exit(1);
}

const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
const valueOf = (flag, fallback) => {
  const at = args.indexOf(flag);
  return at >= 0 && args[at + 1] ? args[at + 1] : fallback;
};

/**
 * Module script sources referenced by index.html, normalised to dist-relative
 * paths. Non-module boot scripts (native-bridge.js, theme-boot.js) are ignored:
 * the marker has to come from the Vite entry, not from a file that merely sits
 * next to it.
 */
function entryScripts(html) {
  const scripts = [];
  for (const match of html.matchAll(/<script\b([^>]*)>/g)) {
    const attrs = match[1];
    if (!/\btype="module"/.test(attrs)) continue;
    const src = /\bsrc="([^"]+)"/.exec(attrs);
    if (!src) continue;
    const clean = src[1].split("?")[0];
    if (!clean.endsWith(".js")) continue;
    scripts.push(clean.replace(/^(?:\.\/|\/)+/, ""));
  }
  return scripts;
}

/** Returns { ok, entry } or { ok: false, reason }. */
function check(dist) {
  const indexPath = path.join(dist, "index.html");
  if (!fs.existsSync(indexPath)) return { ok: false, reason: `no index.html in ${dist}` };

  const scripts = entryScripts(fs.readFileSync(indexPath, "utf8"));
  if (!scripts.length) return { ok: false, reason: "index.html references no JavaScript entry" };

  const inspected = [];
  for (const relative of scripts) {
    const file = path.join(dist, relative);
    if (!fs.existsSync(file)) return { ok: false, reason: `index.html references ${relative}, which is missing` };
    inspected.push(relative);
    if (fs.readFileSync(file, "utf8").includes(MARKER)) return { ok: true, entry: relative };
  }
  return { ok: false, reason: `the marker is absent from ${inspected.join(", ")}` };
}

function reportFailure(result) {
  console.error("native-auth-boot: FAIL — the APK bundle does not install the native auth bridge.");
  console.error(`native-auth-boot: ${result.reason}`);
  console.error(
    `native-auth-boot: src/main.tsx must call installNativeAuthBridge("${MARKER}") before React mounts.\n` +
      "native-auth-boot: without it Android hands the Google redirect to a page with no handler.\n" +
      "native-auth-boot: see docs/android-google-signin.md."
  );
}

function fixture(root, withMarker) {
  fs.mkdirSync(path.join(root, "assets"), { recursive: true });
  fs.writeFileSync(
    path.join(root, "index.html"),
    '<!doctype html><script type="module" src="/assets/index-test.js"></script>'
  );
  fs.writeFileSync(
    path.join(root, "assets", "index-test.js"),
    withMarker ? `installNativeAuthBridge(${JSON.stringify(MARKER)});` : "console.log('no bridge');"
  );
  return root;
}

function runFixture(dist) {
  return spawnSync(process.execPath, [__filename, "--dist", dist], { encoding: "utf8" }).status;
}

if (has("--self-test")) {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), "cm-native-auth-"));
  try {
    const present = runFixture(fixture(path.join(workspace, "present"), true));
    const absent = runFixture(fixture(path.join(workspace, "absent"), false));
    const emptyDir = path.join(workspace, "empty");
    fs.mkdirSync(emptyDir, { recursive: true });
    const empty = runFixture(emptyDir);
    const checks = [
      ["marker present passes", present === 0],
      ["marker absent fails", absent === 1],
      ["missing index.html fails", empty === 1],
    ];
    for (const [name, pass] of checks) console.log(`${pass ? "ok" : "FAIL"} — ${name}`);
    if (checks.every(([, pass]) => pass)) {
      console.log("native-auth-boot self-test: PASS (3/3)");
      process.exit(0);
    }
    console.error("native-auth-boot self-test: FAIL");
    process.exit(1);
  } finally {
    fs.rmSync(workspace, { recursive: true, force: true });
  }
}

const result = check(path.resolve(valueOf("--dist", path.join(MOBILE, "www"))));
if (!result.ok) {
  reportFailure(result);
  process.exit(1);
}
console.log(`native-auth-boot: ok — ${MARKER} is in ${result.entry}`);
