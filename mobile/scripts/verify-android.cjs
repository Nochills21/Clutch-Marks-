#!/usr/bin/env node
/**
 * Read-only checks on the Android build. Nothing here writes or rebuilds.
 *
 *   node mobile/scripts/verify-android.cjs toolchain
 *   node mobile/scripts/verify-android.cjs identity   [debug|release]
 *   node mobile/scripts/verify-android.cjs assets     [debug|release]
 *   node mobile/scripts/verify-android.cjs signature  [debug|release]
 *
 * `identity` shells out to aapt2 (build-tools), `signature` to apksigner. The
 * `assets` check parses the APK's own zip directory in Node rather than trusting
 * `unzip`, because the gate runner's shell on Windows is not guaranteed to have
 * it — and a gate that silently skips is worse than no gate.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { spawnSync } = require("child_process");

const MOBILE = path.resolve(__dirname, "..");
const ROOT = path.resolve(MOBILE, "..");
const TOOLCHAIN = path.join(MOBILE, ".toolchain");
const ARTIFACTS = path.join(MOBILE, "artifacts");

const mode = process.argv[2];
const variant = (process.argv[3] || "debug").toLowerCase();

function fail(message) {
  console.error(`verify-android: ${message}`);
  process.exit(1);
}

function findDir(parent, prefix) {
  if (!fs.existsSync(parent)) return null;
  const dirs = fs
    .readdirSync(parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.toLowerCase().startsWith(prefix))
    .map((entry) => path.join(parent, entry.name))
    .sort();
  return dirs.length ? dirs[dirs.length - 1] : null;
}

const exe = (name) => (process.platform === "win32" ? `${name}.exe` : name);

function jdkDir() {
  const dir = findDir(TOOLCHAIN, "jdk");
  return dir && fs.existsSync(path.join(dir, "bin", exe("java"))) ? dir : null;
}

function sdkDir() {
  const dir = path.join(TOOLCHAIN, "android-sdk");
  return fs.existsSync(path.join(dir, "platforms")) ? dir : null;
}

function buildToolsDir() {
  const sdk = sdkDir();
  return sdk ? findDir(path.join(sdk, "build-tools"), "") : null;
}

function run(command, args) {
  const result = spawnSync(command, args, {
    encoding: "utf8",
    shell: process.platform === "win32",
    env: { ...process.env, JAVA_HOME: jdkDir() || process.env.JAVA_HOME },
  });
  if (result.status !== 0) {
    fail(
      `${path.basename(command)} ${args.join(" ")} exited ${result.status}\n` +
        `${result.stdout || ""}${result.stderr || ""}`
    );
  }
  return `${result.stdout || ""}${result.stderr || ""}`;
}

function expectedVersion() {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const name = String(pkg.version || "1.0.0");
  const [major = 0, minor = 0, patch = 0] = name.split(".").map((p) => parseInt(p, 10) || 0);
  return { name, code: major * 10000 + minor * 100 + patch };
}

function apkPath() {
  const { name } = expectedVersion();
  const file = path.join(ARTIFACTS, `clutchmarks-${name}-${variant}.apk`);
  if (!fs.existsSync(file)) fail(`no APK at ${file} — run build-apk.cjs ${variant} first`);
  return file;
}

/** Minimal zip reader: returns one entry's bytes, or null. */
function readZipEntry(zipPath, wanted) {
  const buf = fs.readFileSync(zipPath);
  let eocd = -1;
  const floor = Math.max(0, buf.length - 66_000);
  for (let i = buf.length - 22; i >= floor; i -= 1) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) fail("APK has no end-of-central-directory record");
  const count = buf.readUInt16LE(eocd + 10);
  let cursor = buf.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n += 1) {
    if (buf.readUInt32LE(cursor) !== 0x02014b50) fail("bad central directory header");
    const method = buf.readUInt16LE(cursor + 10);
    const compressedSize = buf.readUInt32LE(cursor + 20);
    const nameLength = buf.readUInt16LE(cursor + 28);
    const extraLength = buf.readUInt16LE(cursor + 30);
    const commentLength = buf.readUInt16LE(cursor + 32);
    const localOffset = buf.readUInt32LE(cursor + 42);
    const name = buf.toString("utf8", cursor + 46, cursor + 46 + nameLength);
    if (name === wanted) {
      const localNameLength = buf.readUInt16LE(localOffset + 26);
      const localExtraLength = buf.readUInt16LE(localOffset + 28);
      const start = localOffset + 30 + localNameLength + localExtraLength;
      const payload = buf.subarray(start, start + compressedSize);
      return method === 0 ? payload : zlib.inflateRawSync(payload);
    }
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  return null;
}

function listZipNames(zipPath) {
  const buf = fs.readFileSync(zipPath);
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i -= 1) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) fail("APK has no end-of-central-directory record");
  const count = buf.readUInt16LE(eocd + 10);
  let cursor = buf.readUInt32LE(eocd + 16);
  const names = [];
  for (let n = 0; n < count; n += 1) {
    const nameLength = buf.readUInt16LE(cursor + 28);
    const extraLength = buf.readUInt16LE(cursor + 30);
    const commentLength = buf.readUInt16LE(cursor + 32);
    names.push(buf.toString("utf8", cursor + 46, cursor + 46 + nameLength));
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  return names;
}

if (mode === "toolchain") {
  const jdk = jdkDir();
  if (!jdk) fail("no JDK in mobile/.toolchain");
  const javaVersion = run(path.join(jdk, "bin", exe("java")), ["-version"]);
  const major = /version "(\d+)/.exec(javaVersion);
  if (!major || Number(major[1]) < 21) fail(`JDK 21+ required, got: ${javaVersion.trim()}`);
  const sdk = sdkDir();
  if (!sdk) fail("no Android SDK in mobile/.toolchain/android-sdk");
  const platforms = findDir(path.join(sdk, "platforms"), "android-36");
  if (!platforms) fail("platforms;android-36 is not installed");
  const tools = findDir(path.join(sdk, "build-tools"), "36");
  if (!tools) fail("build-tools;36.x is not installed");
  console.log(`android-toolchain: jdk 21 + sdk 36 ready (${path.basename(jdk)}, ${path.basename(tools)})`);
  process.exit(0);
}

if (mode === "identity") {
  const apk = apkPath();
  const aapt2 = path.join(buildToolsDir(), exe("aapt2"));
  const badging = run(aapt2, ["dump", "badging", apk]);
  const pkg = /package: name='([^']+)' versionCode='([^']*)' versionName='([^']*)'/.exec(badging);
  if (!pkg) fail(`could not read package line from aapt2:\n${badging.slice(0, 800)}`);
  const [, name, code, versionName] = pkg;
  // build-tools 36 prints `minSdkVersion:`; older aapt printed `sdkVersion:`.
  const minSdk = /(?:minSdkVersion|sdkVersion):'(\d+)'/.exec(badging);
  const targetSdk = /targetSdkVersion:'(\d+)'/.exec(badging);
  const expected = expectedVersion();
  if (name !== "study.clutchmarks.app") fail(`package name is ${name}`);
  if (versionName !== expected.name) fail(`versionName is ${versionName}, expected ${expected.name}`);
  if (Number(code) !== expected.code) fail(`versionCode is ${code}, expected ${expected.code}`);
  if (!minSdk || Number(minSdk[1]) !== 24) fail(`minSdk is ${minSdk ? minSdk[1] : "missing"}`);
  if (!targetSdk || Number(targetSdk[1]) !== 36) fail(`targetSdk is ${targetSdk ? targetSdk[1] : "missing"}`);
  if (!/application-label:'Clutch Marks'/.test(badging)) fail("app label is not 'Clutch Marks'");
  console.log(
    `apk-identity: ok — ${name} v${versionName} (${code}), minSdk ${minSdk[1]}, targetSdk ${targetSdk[1]}, label "Clutch Marks"`
  );
  process.exit(0);
}

if (mode === "assets") {
  const apk = apkPath();
  const names = listZipNames(apk);
  for (const required of [
    "assets/public/index.html",
    "assets/public/native-bridge.js",
    "assets/public/native.css",
    "assets/capacitor.config.json",
  ]) {
    if (!names.includes(required)) fail(`${required} is missing from the APK`);
  }
  if (!names.some((n) => /^assets\/public\/assets\/.*\.js$/.test(n))) {
    fail("the Vite bundle (assets/public/assets/*.js) is missing from the APK");
  }
  const html = readZipEntry(apk, "assets/public/index.html").toString("utf8");
  if (!html.includes("native-bridge.js")) fail("packaged index.html does not load the native bridge");
  if (!html.includes("native.css")) fail("packaged index.html does not load native.css");
  if (/viewport-fit\s*=\s*cover/i.test(html)) fail("packaged index.html still says viewport-fit=cover");
  const capacitorConfig = readZipEntry(apk, "assets/capacitor.config.json").toString("utf8");
  if (!capacitorConfig.includes("study.clutchmarks.app")) fail("capacitor.config.json lost the appId");
  if (!capacitorConfig.includes("clutchmarks.study")) fail("capacitor.config.json lost the server hostname");
  const appHtmlCount = names.filter((n) => n.startsWith("assets/public/") && n.endsWith(".html")).length;
  console.log(
    `apk-assets: ok — ${names.length} entries, ${appHtmlCount} bundled HTML pages, bridge + native.css injected`
  );
  process.exit(0);
}

if (mode === "deeplink") {
  const apk = apkPath();
  const aapt2 = path.join(buildToolsDir(), exe("aapt2"));
  const xml = run(aapt2, ["dump", "xmltree", "--file", "AndroidManifest.xml", apk]);
  if (!xml.includes('"study.clutchmarks.app"') || !xml.includes('"auth-callback"')) {
    fail("AndroidManifest.xml has no VIEW intent-filter for study.clutchmarks.app://auth-callback");
  }
  if (!/android:scheme\([^)]*\)="study\.clutchmarks\.app"/.test(xml)) {
    fail("the deep-link scheme is not declared as android:scheme");
  }
  if (!/android:host\([^)]*\)="auth-callback"/.test(xml)) {
    fail("the deep-link host is not declared as android:host");
  }
  console.log("apk-deeplink: ok — study.clutchmarks.app://auth-callback is routable to the app");
  process.exit(0);
}

if (mode === "signature") {
  const apk = apkPath();
  if (variant === "release" && !fs.existsSync(path.join(MOBILE, "keystore"))) {
    fail("no mobile/keystore — a release APK cannot be signed without it");
  }
  const apksigner = path.join(buildToolsDir(), process.platform === "win32" ? "apksigner.bat" : "apksigner");
  // -v is what prints the "Verified using vN scheme …: true" lines; without it
  // apksigner only lists the signer certificate.
  const output = run(apksigner, ["verify", "-v", "--print-certs", apk]);
  const signedV2 = /Verified using v2 scheme \(APK Signature Scheme v2\): true/.test(output);
  const signedV3 = /Verified using v3 scheme \(APK Signature Scheme v3\): true/.test(output);
  if (!signedV2 && !signedV3) fail(`APK is not signed with a modern scheme:\n${output.slice(0, 1200)}`);
  const cert = /certificate DN: (.+)/.exec(output);
  console.log(`apk-signature: verified — ${cert ? cert[1].trim() : "certificate present"}`);
  process.exit(0);
}

fail(`unknown mode "${mode}" (toolchain|identity|assets|deeplink|signature)`);
