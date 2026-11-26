#!/usr/bin/env node
/**
 * Builds the web app for the Android shell.
 *
 * The app is built with `vite build --outDir mobile/www`, so `dist/` (which the
 * rest of the repo's tooling, and the deploy pipeline, own) is never written.
 * Because the outDir comes from Vite's resolved config, plugins/prerender-seo.ts
 * writes its 597 prerendered pages into mobile/www next to the bundle.
 *
 * Then four native-only edits, applied here rather than in app source so the
 * web build stays byte-identical:
 *   1. `viewport-fit=cover` -> `contain`, so Capacitor's SystemBars can inset
 *      the WebView instead of Android 16 drawing the header under the status bar.
 *   2. replace the prerenderer's per-page inlined stylesheet with one shared
 *      local `/assets/index-*.css`. Every one of the 2,700+ documents otherwise
 *      carries a copy of the same 188 KiB stylesheet, which inflated the APK to
 *      106 MB. The local file is just as available offline as the inline copy.
 *   3. inject native-bridge.js (outbound links, back button) before app code.
 *   4. inject native.css (overscroll / tap highlight).
 *
 * Usage: node scripts/prepare-www.cjs
 */
"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const MOBILE = path.resolve(__dirname, "..");
const ROOT = path.resolve(MOBILE, "..");
const WWW = path.join(MOBILE, "www");
const OVERLAY = path.join(MOBILE, "overlay");
const VITE = path.join(ROOT, "node_modules", "vite", "bin", "vite.js");

const BRIDGE_TAG = '<script src="/native-bridge.js"></script>';
const CSS_TAG = '<link rel="stylesheet" href="/native.css" />';

function fail(message) {
  console.error(`prepare-www: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(VITE)) {
  fail(`vite not found at ${VITE} — run npm install at the repo root first`);
}
// Source is .cjs so Node's test can require it under this package's
// "type": "module"; it is served to the WebView as /native-bridge.js.
if (!fs.existsSync(path.join(OVERLAY, "native-bridge.cjs"))) {
  fail("mobile/overlay/native-bridge.cjs is missing");
}

console.log("prepare-www: building the web app into mobile/www (dist/ untouched)");
const build = spawnSync(
  process.execPath,
  [VITE, "build", "--outDir", "mobile/www", "--emptyOutDir", "--logLevel", "warn"],
  { cwd: ROOT, stdio: "inherit", env: process.env }
);
if (build.status !== 0) {
  fail(`vite build exited ${build.status === null ? build.signal : build.status}`);
}

const indexPath = path.join(WWW, "index.html");
if (!fs.existsSync(indexPath)) fail("vite build produced no www/index.html");

const cssFile = fs
  .readdirSync(path.join(WWW, "assets"))
  .filter((name) => /^index-.+\.css$/.test(name))
  .sort()[0];
if (!cssFile) fail("vite build produced no main index CSS file");
const appCssTag = `<link rel="stylesheet" href="/assets/${cssFile}" />`;
let cssExternalized = 0;

/** Rewrite one HTML document: viewport, shared CSS, then the overlay tags once. */
function patchHtml(file) {
  let html = fs.readFileSync(file, "utf8");
  if (html.includes("native-bridge.js")) {
    fail(`${path.relative(WWW, file)} already carries the bridge — stale www/`);
  }
  // `/downloads` has its own critical-CSS treatment, not the generic inlined
  // app stylesheet, so this only touches the documents that duplicate it.
  html = html.replace(/<style data-inlined="app-css">[\s\S]*?<\/style>/, () => {
    cssExternalized += 1;
    return appCssTag;
  });
  const viewport = /(<meta[^>]*name="viewport"[^>]*content=")([^"]*)(")/i;
  if (viewport.test(html)) {
    html = html.replace(viewport, (match, open, content, close) => {
      const adjusted = content.replace(/viewport-fit\s*=\s*cover/i, "viewport-fit=contain");
      return `${open}${adjusted}${close}`;
    });
  }
  const head = /<head([^>]*)>/i;
  if (!head.test(html)) {
    // public/ carries a Google site-verification stub that is not an app
    // document; it needs no shell and must be left byte-identical.
    if (path.resolve(file) === path.resolve(indexPath)) fail("index.html has no <head>");
    return null;
  }
  html = html.replace(head, (match, attrs) => `${match}\n${CSS_TAG}\n${BRIDGE_TAG}`);
  fs.writeFileSync(file, html);
  return html;
}

const patched = patchHtml(indexPath);
if (!patched.includes(BRIDGE_TAG) || !patched.includes(CSS_TAG)) {
  fail("overlay injection did not take");
}
if (!patched.includes(appCssTag)) fail("the shared app stylesheet was not linked");
if (patched.includes('data-inlined="app-css"')) fail("the app stylesheet is still inlined");
if (/viewport-fit\s*=\s*cover/i.test(patched)) fail("viewport-fit=cover survived");

// Every prerendered document needs the shell too, not just index.html. A hard
// navigation can land on any of them — a reload on /notes/x, the redirect that
// finishes native Google sign-in, or a deep link — and without the bridge that
// page would come back as a plain web page with the Google iframe and no back
// button. ~900 files, a few hundred bytes each.
const htmlFiles = [];
(function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(full);
    else if (entry.name.toLowerCase().endsWith(".html")) htmlFiles.push(full);
  }
})(WWW);

let patchedCount = 1; // index.html
for (const file of htmlFiles) {
  if (path.resolve(file) === path.resolve(indexPath)) continue;
  if (patchHtml(file)) patchedCount += 1;
}

fs.copyFileSync(path.join(OVERLAY, "native-bridge.cjs"), path.join(WWW, "native-bridge.js"));
fs.copyFileSync(path.join(OVERLAY, "native.css"), path.join(WWW, "native.css"));

function sizeOf(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    total += entry.isDirectory() ? sizeOf(full) : fs.statSync(full).size;
  }
  return total;
}

const bytes = sizeOf(WWW);
console.log(
  `prepare-www: ok — ${(bytes / 1024 / 1024).toFixed(1)} MB in mobile/www, ` +
    `${patchedCount} HTML documents patched, ${htmlFiles.length - patchedCount} skipped (bridge + native.css, viewport-fit=contain), ` +
    `${cssExternalized} share /assets/${cssFile}`
);
