#!/usr/bin/env node
/**
 * Builds the Android APK with the user-local toolchain.
 *
 * There is no JDK or Android SDK on PATH on this machine by design: the
 * toolchain is unzipped into mobile/.toolchain (gitignored) and this script
 * points Gradle at it. Nothing here needs administrator rights.
 *
 * Usage: node scripts/build-apk.cjs [debug|release|aab]
 *   1. `debug`   — installable immediately, signed with the debug key.
 *   2. `release` — signed with mobile/keystore/*.jks (see docs/android-build.md).
 *   3. `aab`     — Play upload bundle, signed with the same release keystore.
 *
 * All modes build the web assets first (`prepare-www`), so an artifact is never stale.
 * The version comes from the root package.json (1.5.0 -> versionCode 10500).
 */
"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const MOBILE = path.resolve(__dirname, "..");
const ROOT = path.resolve(MOBILE, "..");
const ANDROID = path.join(MOBILE, "android");
const ARTIFACTS = path.join(MOBILE, "artifacts");

const variant = (process.argv[2] || "debug").toLowerCase();
if (variant !== "debug" && variant !== "release" && variant !== "aab") {
  console.error(`build-apk: unknown variant "${variant}" (debug|release|aab)`);
  process.exit(2);
}

function fail(message) {
  console.error(`build-apk: ${message}`);
  process.exit(1);
}

const { jdkDir, sdkDir } = require("./toolchain.cjs");

const jdk = jdkDir();
if (!jdk) {
  fail("no JDK — unzip one into mobile/.toolchain (docs/android-build.md) or set JAVA_HOME");
}
const sdk = sdkDir();
if (!sdk) {
  fail("no Android SDK — unzip one into mobile/.toolchain/android-sdk (docs/android-build.md) or set ANDROID_HOME");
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

// Refuse to package a shell whose entry bundle has no native auth hook: the
// Google redirect would come back to a page that cannot finish the exchange.
console.log("build-apk: checking the native auth bridge is in the bundle");
const bootCheck = spawnSync(
  process.execPath,
  [path.join(__dirname, "check-native-auth-boot.cjs"), "--dist", path.join(MOBILE, "www")],
  { stdio: "inherit" }
);
if (bootCheck.status !== 0) fail("web bundle does not install the native auth bridge — see docs/android-google-signin.md");

console.log("build-apk: cap sync android");
const sync = spawnSync(process.execPath, [path.join(MOBILE, "node_modules", "@capacitor", "cli", "bin", "capacitor"), "sync", "android"], {
  cwd: MOBILE,
  stdio: "inherit",
  env,
});
if (sync.status !== 0) fail(`cap sync exited ${sync.status}`);

const task = variant === "debug" ? "assembleDebug" : variant === "aab" ? "bundleRelease" : "assembleRelease";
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
    : variant === "aab"
      ? path.join(ANDROID, "app", "build", "outputs", "bundle", "release", "app-release.aab")
      : path.join(ANDROID, "app", "build", "outputs", "apk", "release", "app-release.apk");
if (!fs.existsSync(output)) fail(`gradle reported success but ${output} does not exist`);

fs.mkdirSync(ARTIFACTS, { recursive: true });
const extension = variant === "aab" ? "aab" : "apk";
const target = path.join(ARTIFACTS, `clutchmarks-${versionName}-${variant}.${extension}`);
fs.copyFileSync(output, target);
const megabytes = (fs.statSync(target).size / 1024 / 1024).toFixed(1);
console.log(`build-apk: ${variant} ${extension.toUpperCase()} ready -> ${target} (${megabytes} MB)`);
