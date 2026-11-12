#!/usr/bin/env node
// Measures the iris accent instead of asserting it.
//
// Reads the values out of `src/accents.css` and the surface tokens out of
// `src/index.css`, so a later tweak to either file is checked rather than
// trusted. Prints every ratio it used; exits 1 on a failure.
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..", "..");

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function hslBlock(css, selector) {
  const index = css.indexOf(selector);
  if (index === -1) return null;
  const start = css.indexOf("{", index);
  const end = css.indexOf("}", start);
  return css.slice(start + 1, end);
}

function token(block, name) {
  if (!block) return null;
  const match = new RegExp(`${name}:\\s*([0-9.]+)\\s+([0-9.]+)%\\s+([0-9.]+)%`).exec(block);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]) / 100, Number(match[3]) / 100];
}

function hslToRgb([h, s, l]) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let rgb;
  if (hp < 1) rgb = [c, x, 0];
  else if (hp < 2) rgb = [x, c, 0];
  else if (hp < 3) rgb = [0, c, x];
  else if (hp < 4) rgb = [0, x, c];
  else if (hp < 5) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  const m = l - c / 2;
  return rgb.map((v) => v + m);
}

function luminance(hsl) {
  const [r, g, b] = hslToRgb(hsl).map((v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const [light, dark] = la > lb ? [la, lb] : [lb, la];
  return (light + 0.05) / (dark + 0.05);
}

const accents = read("src/accents.css");
const base = read("src/index.css");

const lightPrimary = token(hslBlock(accents, '[data-accent="iris"],'), "--primary");
const darkPrimary = token(hslBlock(accents, '.dark[data-accent="iris"],'), "--primary");
const lightForeground = token(hslBlock(accents, '[data-accent="iris"],'), "--primary-foreground");
const darkForeground = token(hslBlock(accents, '.dark[data-accent="iris"],'), "--primary-foreground");
const lightBg = token(hslBlock(base, ":root {"), "--background");
const darkBg = token(hslBlock(base, ".dark {"), "--background");
const lightCard = token(hslBlock(base, ":root {"), "--card");
const darkCard = token(hslBlock(base, ".dark {"), "--card");

if (!lightPrimary || !darkPrimary || !lightBg || !darkBg || !lightCard || !darkCard) {
  console.error("contrast: FAIL — could not read the iris or surface tokens");
  process.exit(1);
}

const checks = [
  // The accent as text/icon ink on the page background.
  { name: "iris text on light page", value: ratio(lightPrimary, lightBg), min: 4.5 },
  { name: "iris text on dark page", value: ratio(darkPrimary, darkBg), min: 4.5 },
  // The accent as a filled button: its label sits on the accent.
  { name: "light label on iris fill", value: ratio(lightForeground || [0, 0, 1], lightPrimary), min: 4.5 },
  { name: "dark label on iris fill", value: ratio(darkForeground || [0, 0, 0], darkPrimary), min: 4.5 },
  // Non-text: a 1px border, a focus ring, an icon.
  { name: "iris border on light card", value: ratio(lightPrimary, lightCard), min: 3 },
  { name: "iris border on dark card", value: ratio(darkPrimary, darkCard), min: 3 },
];

let failed = 0;
for (const check of checks) {
  const pass = check.value >= check.min;
  if (!pass) failed += 1;
  console.log(`${pass ? "PASS" : "FAIL"}  ${check.name}: ${check.value.toFixed(2)}:1 (needs ${check.min}:1)`);
}

const text = checks.slice(0, 4).every((c) => c.value >= c.min);
const nonText = checks.slice(4).every((c) => c.value >= c.min);
console.log(`contrast: text ${text ? "PASS" : "FAIL"}, non-text ${nonText ? "PASS" : "FAIL"}`);
process.exit(failed === 0 ? 0 : 1);
