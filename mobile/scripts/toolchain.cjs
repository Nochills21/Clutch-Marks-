#!/usr/bin/env node
/**
 * Where the JDK and the Android SDK are.
 *
 * This machine keeps both unzipped under mobile/.toolchain (gitignored, no
 * administrator rights needed). CI has its own, installed by the runner, so the
 * environment is consulted when the local copy is absent — locally nothing
 * changes, because .toolchain is still tried first.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const MOBILE = path.resolve(__dirname, "..");
const TOOLCHAIN = path.join(MOBILE, ".toolchain");
const JAVA = process.platform === "win32" ? "java.exe" : "java";

function findDir(parent, prefix) {
  if (!fs.existsSync(parent)) return null;
  const dirs = fs
    .readdirSync(parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.toLowerCase().startsWith(prefix))
    .map((entry) => path.join(parent, entry.name))
    .sort();
  return dirs.length ? dirs[dirs.length - 1] : null;
}

function firstUsable(candidates, probe) {
  for (const candidate of candidates) {
    if (candidate && probe(candidate)) return candidate;
  }
  return null;
}

/** The JDK to build with: mobile/.toolchain, else CM_JAVA_HOME or JAVA_HOME. */
function jdkDir() {
  const local = findDir(TOOLCHAIN, "jdk");
  if (local && fs.existsSync(path.join(local, "bin", JAVA))) return local;
  return firstUsable([process.env.CM_JAVA_HOME, process.env.JAVA_HOME], (dir) =>
    fs.existsSync(path.join(dir, "bin", JAVA)),
  );
}

/** The Android SDK to build with: mobile/.toolchain, else ANDROID_HOME. */
function sdkDir() {
  const local = path.join(TOOLCHAIN, "android-sdk");
  if (fs.existsSync(path.join(local, "platforms"))) return local;
  return firstUsable(
    [process.env.CM_ANDROID_SDK, process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT],
    (dir) => fs.existsSync(path.join(dir, "platforms")),
  );
}

module.exports = { MOBILE, TOOLCHAIN, findDir, jdkDir, sdkDir };
