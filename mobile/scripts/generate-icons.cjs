#!/usr/bin/env node
/**
 * Replaces Capacitor's default robot icons with the real brand artwork.
 *
 * Source images are the ones the site already ships:
 *   public/brand/logo-512.png     square brand tile (legacy launcher icon)
 *   public/brand/mark-512.png     the mark alone, used as the adaptive foreground
 *
 * The adaptive foreground is the mark at 66% of the canvas, centred: Android
 * masks the outer third of that layer, so anything nearer the edge is cropped.
 * Uses the repo's existing `sharp`; no new dependency.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const MOBILE = path.resolve(__dirname, "..");
const ROOT = path.resolve(MOBILE, "..");
const RES = path.join(MOBILE, "android", "app", "src", "main", "res");

let sharp;
try {
  sharp = require(path.join(ROOT, "node_modules", "sharp"));
} catch (err) {
  console.error(`generate-icons: sharp is unavailable (${err.message})`);
  process.exit(1);
}

const LAUNCHER = path.join(ROOT, "public", "brand", "logo-512.png");
const MARK = path.join(ROOT, "public", "brand", "mark-512.png");
for (const file of [LAUNCHER, MARK]) {
  if (!fs.existsSync(file)) {
    console.error(`generate-icons: missing source ${path.relative(ROOT, file)}`);
    process.exit(1);
  }
}

const DENSITIES = [
  ["mdpi", 48, 108],
  ["hdpi", 72, 162],
  ["xhdpi", 96, 216],
  ["xxhdpi", 144, 324],
  ["xxxhdpi", 192, 432],
];

async function main() {
  for (const [density, legacySize, foregroundSize] of DENSITIES) {
    const dir = path.join(RES, `mipmap-${density}`);
    fs.mkdirSync(dir, { recursive: true });

    const icon = await sharp(LAUNCHER).resize(legacySize, legacySize, { fit: "cover" }).png().toBuffer();
    fs.writeFileSync(path.join(dir, "ic_launcher.png"), icon);
    fs.writeFileSync(path.join(dir, "ic_launcher_round.png"), icon);

    const markSize = Math.round(foregroundSize * 0.66);
    const mark = await sharp(MARK).resize(markSize, markSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    await sharp({
      create: {
        width: foregroundSize,
        height: foregroundSize,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([{ input: mark, gravity: "center" }])
      .png()
      .toFile(path.join(dir, "ic_launcher_foreground.png"));
  }

  console.log(`generate-icons: ok — ${DENSITIES.length} densities from public/brand/`);
}

main().catch((err) => {
  console.error(`generate-icons: ${err.message}`);
  process.exit(1);
});
