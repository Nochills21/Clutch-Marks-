#!/usr/bin/env node
/**
 * Builds the Android APK with the user-local toolchain.
 *
 * There is no JDK or Android SDK on PATH on this machine by design: the
 * toolchain is unzipped into mobile/.toolchain (gitignored) and this script
 * points Gradle at it. Nothing here needs administrator rights.
 *
 * Usage: node scripts/build-apk.cjs [debug|release]
 *   1. `debug`   — installable immediately, signed with the debug key.
 *   2. `release` — signed with mobile/keystore/*.jks (see docs/android-build.md).
 *
 * Both build the web assets first (`prepare-www`), so an APK is never stale.
 * The version comes from the root package.json (1.5.0 -> versionCode 10500).
 */
"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const MOBILE = path.resolve(__dirname, "..");
const ROOT = path.resolve(MOBILE, "..");
const TOOLCHAIN = path.join(MOBILE, ".toolchain");
const ANDROID = path.join(MOBILE, "android");
const ARTIFACTS = path.join(MOBILE, "artifacts");

const variant = (process.argv[2] || "debug").toLowerCase();
if (variant !== "debug" && variant !== "release") {
  console.error(`build-apk: unknown variant "${variant}" (debug|release)`);
  process.exit(2);
}

function fail(message) {
  console.error(`build-apk: ${message}`);
  process.exit(1);
}

function findDir(parent, prefix) {
  if (!fs.existsSync(parent)) return null;
  const match = fs
    .readdirSync(parent, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name.toLowerCase().startsWith(prefix))
    .map((e) => path.join(parent, e.name))
    .sort();
  return match.length ? match[match.length - 1] : null;
}

const jdk = findDir(TOOLCHAIN, "jdk");
if (!jdk || !fs.existsSync(path.join(jdk, "bin", process.platform === "win32" ? "java.exe" : "java"))) {
  fail("no JDK in mobile/.toolchain — see docs/android-build.md (Toolchain)");
}
const sdk = path.join(TOOLCHAIN, "android-sdk");
if (!fs.existsSync(path.join(sdk, "platforms"))) {
  fail("no Android SDK in mobile/.toolchain/android-sdk — see docs/android-build.md");
}
if (!fs.existsSync(path.join(ANDROID, "gradlew.bat"))) {
  fail("mobile/android is missing — run `npm run sync` in mobile/ first");
}

const rootPackage = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const versionName = rootPackage.version || "1.0.0";
const [major = 0, minor = 0, patch = 0] = String(versionName)
  .split(".")
  .map((part) => parseInt(part, 10) || 0);
const versionCode = major * 10000 + minor * 100 + patch;

const env = {
  ...process.env,
  JAVA_HOME: jdk,
  ANDROID_HOME: sdk,
  ANDROID_SDK_ROOT: sdk,
  CM_VERSION_NAME: versionName,
  CM_VERSION_CODE: String(versionCode),
  PATH: [
    path.join(jdk, "bin"),
    path.join(sdk, "platform-tools"),
    path.join(sdk, "cmdline-tools", "latest", "bin"),
    process.env.PATH || "",
  ].join(path.delimiter),
};

console.log("build-apk: building web assets");
const prep = spawnSync(process.execPath, [path.join(__dirname, "prepare-www.cjs")], {
  cwd: MOBILE,
  stdio: "inherit",
  env,
});
if (prep.status !== 0) fail(`prepare-www exited ${prep.status}`);

console.log("build-apk: cap sync android");
const sync = spawnSync(process.execPath, [path.join(MOBILE, "node_modules", "@capacitor", "cli", "bin", "capacitor"), "sync", "android"], {
  cwd: MOBILE,
  stdio: "inherit",
  env,
});
if (sync.status !== 0) fail(`cap sync exited ${sync.status}`);

const task = variant === "debug" ? "assembleDebug" : "assembleRelease";
console.log(`build-apk: gradle ${task} (versionCode ${versionCode}, versionName ${versionName})`);
// Run the wrapper's own entry point instead of gradlew.bat. Git Bash exports
// NoDefaultCurrentDirectoryInExePath (so cmd.exe refuses to find a bare
// `gradlew.bat` in the working directory), and passing a quoted absolute path
// through cmd.exe gets re-escaped by Node into `\"C:\\...\\gradlew.bat\"`. The
// jar is exactly what the .bat launches, with no shell involved.
const wrapperJar = path.join(ANDROID, "gradle", "wrapper", "gradle-wrapper.jar");
if (!fs.existsSync(wrapperJar)) fail(`missing ${wrapperJar} — run \`npx cap add android\` again`);
const gradle = spawnSync(
  path.join(jdk, "bin", process.platform === "win32" ? "java.exe" : "java"),
  [
    "-Dorg.gradle.appname=gradlew",
    "-classpath",
    wrapperJar,
    "org.gradle.wrapper.GradleWrapperMain",
    task,
    "--no-daemon",
    "--console=plain",
  ],
  { cwd: ANDROID, stdio: "inherit", env }
);
if (gradle.status !== 0) fail(`gradle ${task} exited ${gradle.status}`);

const output =
  variant === "debug"
    ? path.join(ANDROID, "app", "build", "outputs", "apk", "debug", "app-debug.apk")
    : path.join(ANDROID, "app", "build", "outputs", "apk", "release", "app-release.apk");
if (!fs.existsSync(output)) fail(`gradle reported success but ${output} does not exist`);

fs.mkdirSync(ARTIFACTS, { recursive: true });
const target = path.join(ARTIFACTS, `clutchmarks-${versionName}-${variant}.apk`);
fs.copyFileSync(output, target);
const megabytes = (fs.statSync(target).size / 1024 / 1024).toFixed(1);
console.log(`build-apk: ${variant} APK ready -> ${target} (${megabytes} MB)`);
