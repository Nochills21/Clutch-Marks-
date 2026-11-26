#!/usr/bin/env node
// The taskbar icon must come from the app, not from the shortcut that launched
// it.
//
// Measured 2026-11-25: the taskbar button and the jump list showed Windows'
// generic blank-page icon, and it appeared whenever the launch shortcut was
// moved off the Desktop. Windows reads a taskbar icon from the shortcut (via the
// process's AppUserModelID) before it looks at the window, so a moved or
// re-created shortcut has no icon to give. `main.cjs` now sets the AUMID and
// passes an explicit window icon resolved next to the app — this script proves
// both, plus that the `.ico` exists, is a real multi-resolution icon, and is
// shipped by `build.extraResources` so the path resolves on a machine that never
// saw this repo.
//
// Static on purpose: it runs in CI and on any machine, without launching
// Electron.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
const main = fs.readFileSync(path.join(desktop, "main.cjs"), "utf8");
const problems = [];
const check = (label, ok, detail = "") => {
  if (!ok) problems.push(`${label}${detail ? ` — ${detail}` : ""}`);
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${ok || !detail ? "" : ` — ${detail}`}`);
};

// 1. A real icon file, with the sizes Windows actually asks for.
const iconPath = path.join(desktop, "build", "icon.ico");
check("build/icon.ico exists", fs.existsSync(iconPath));
let sizes = [];
if (fs.existsSync(iconPath)) {
  const bytes = fs.readFileSync(iconPath);
  const reserved = bytes.readUInt16LE(0);
  const type = bytes.readUInt16LE(2);
  const count = bytes.readUInt16LE(4);
  check("ico header (reserved 0, type 1)", reserved === 0 && type === 1, `reserved ${reserved}, type ${type}`);
  check("ico holds more than one frame", count > 1, `${count} frame(s)`);
  // One directory entry per frame: width, height, colours, reserved, planes,
  // bit count, byte length, offset. A stored 0 means 256.
  const frames = Array.from({ length: count }, (_, i) => {
    const offset = 6 + i * 16;
    return { width: bytes[offset] || 256, height: bytes[offset + 1] || 256 };
  });
  sizes = frames.map((frame) => frame.width);
  check("every frame is square", frames.every((frame) => frame.width === frame.height), JSON.stringify(frames));
  for (const wanted of [16, 32, 48, 256]) {
    check(`ico has a ${wanted}px frame`, sizes.includes(wanted), `sizes ${sizes.join(", ")}`);
  }
}

// 2. The app owns its identity, and the id matches the one the installer writes.
const appId = pkg.build?.appId;
const aumid = /app\.setAppUserModelId\(APP_ID\)/.test(main) && /const APP_ID = "([^"]+)"/.exec(main)?.[1];
check("main.cjs sets an AppUserModelID", Boolean(aumid));
check("AppUserModelID matches build.appId", aumid === appId, `main ${aumid ?? "(none)"} vs package ${appId}`);

// 3. The window carries its own icon, resolved from both locations.
check("BrowserWindow receives an icon", /^\s+icon: WINDOW_ICON_PATH,$/m.test(main));
check(
  "the packaged icon is resolved next to the exe",
  /path\.join\(process\.resourcesPath, "icon\.ico"\)/.test(main),
);
check("the source-run icon is build/icon.ico", /path\.join\(__dirname, "build", "icon\.ico"\)/.test(main));

// 4. The icon travels with the app, so moving the install folder keeps it.
const extraResources = pkg.build?.extraResources ?? [];
const ships = extraResources.some((entry) => entry?.from === "build/icon.ico" && entry?.to === "icon.ico");
check("build.extraResources ships icon.ico next to the app", ships, JSON.stringify(extraResources));

if (problems.length) {
  console.error(`icon: FAIL — ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`icon: PASS — ${sizes.join("/")}px frames, AUMID ${aumid}, window icon shipped with the app`);
