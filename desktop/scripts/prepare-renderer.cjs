#!/usr/bin/env node
// Stage the renderer for the packaged app.
//
// `dist/` is the website build and carries ~2,700 prerendered HTML documents for
// search engines. Electron serves client routes from `index.html`, so packaging
// those documents adds hundreds of megabytes to the installed app and buys
// nothing. Copy the shell and every non-HTML asset; leave `dist/` itself alone.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..", "..");
const source = path.join(root, "dist");
const target = path.join(__dirname, "..", "renderer");

if (!fs.existsSync(path.join(source, "index.html"))) {
  console.error("prepare-renderer: dist/index.html missing; run npm run build first");
  process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });

const keepIndex = path.resolve(source, "index.html");
fs.cpSync(source, target, {
  recursive: true,
  filter: (entry) => {
    if (!fs.statSync(entry).isFile()) return true;
    if (!entry.toLowerCase().endsWith(".html")) return true;
    return path.resolve(entry) === keepIndex;
  },
});

function sizeOf(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    total += entry.isDirectory() ? sizeOf(full) : fs.statSync(full).size;
  }
  return total;
}

console.log(
  `prepare-renderer: staged ${(sizeOf(target) / 1024 / 1024).toFixed(1)} MB ` +
    "of SPA shell and assets (prerendered SEO pages excluded)",
);
