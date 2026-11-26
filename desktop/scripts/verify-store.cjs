#!/usr/bin/env node
// Reads AppxManifest.xml back out of the built package.
//
// Partner Center rejects an upload whose Publisher or Identity Name does not
// match the reserved product identity, and the build flags are not proof of what
// ended up in the file — electron-builder derives several manifest fields itself.
// So this reads the artifact instead of trusting the command line.
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
const appx = path.join(desktop, "release-store", `Clutch Marks ${pkg.version}.appx`);
const reader = path.join(desktop, "release-store", "read-manifest.ps1");

function fail(message) {
  console.error(`store-verify: FAIL — ${message}`);
  process.exit(1);
}

function ok(message) {
  console.log(`store-verify: ${message}`);
}

if (process.platform !== "win32") fail("reading an .appx needs Windows PowerShell");
if (!fs.existsSync(appx)) {
  fail(`missing ${path.relative(desktop, appx)}; run npm run dist:store first`);
}

// AppxManifest.xml is the first file inside the package; .appx is a zip, and
// Expand-Archive refuses the extension, so it is opened through .NET directly.
fs.writeFileSync(
  reader,
  [
    "param([Parameter(Mandatory=$true)][string]$AppxPath)",
    "Add-Type -AssemblyName System.IO.Compression.FileSystem",
    "$zip = [IO.Compression.ZipFile]::OpenRead($AppxPath)",
    "$entry = $zip.Entries | Where-Object { $_.FullName -like '*AppxManifest.xml' } | Select-Object -First 1",
    "if (-not $entry) { [Console]::Error.WriteLine('no AppxManifest.xml in package'); exit 3 }",
    "$stream = New-Object IO.StreamReader($entry.Open())",
    "$text = $stream.ReadToEnd()",
    "$stream.Close()",
    "$zip.Dispose()",
    "$text",
    "",
  ].join("\n"),
  "utf8",
);

const run = spawnSync(
  "powershell.exe",
  [
    "-NoProfile",
    "-NonInteractive",
    "-ExecutionPolicy",
    "Bypass",
    "-File",
    reader,
    "-AppxPath",
    appx,
  ],
  { encoding: "utf8" },
);

if (run.error) fail(`could not run PowerShell: ${run.error.message}`);
if (run.status !== 0) fail(`PowerShell exited ${run.status}: ${(run.stderr || "").trim()}`);

const xml = run.stdout || "";
const attribute = (text, name) => new RegExp(`${name}="([^"]*)"`).exec(text)?.[1] ?? null;
const identityTag = /<Identity\b([^>]*)>/.exec(xml)?.[1] ?? "";
const name = attribute(identityTag, "Name");
const publisher = attribute(identityTag, "Publisher");
const version = attribute(identityTag, "Version");
if (!name || !publisher) fail("AppxManifest.xml has no <Identity Name=… Publisher=…>");

const familyTag = /<TargetDeviceFamily\b([^>]*)>/.exec(xml)?.[1] ?? "";
const megabytes = (fs.statSync(appx).size / 1048576).toFixed(0);
ok(`${path.basename(appx)} — ${megabytes} MB`);
ok(`Identity Name ${name}; Publisher ${publisher}; Version ${version}`);
ok(`Windows.Desktop ${attribute(familyTag, "MinVersion")} … ${attribute(familyTag, "MaxVersionTested")}`);

const expectedName = (process.env.STORE_IDENTITY_NAME || "").trim();
const expectedPublisher = (process.env.STORE_PUBLISHER || "").trim();
if (expectedName && expectedName !== name) {
  fail(`Identity Name "${name}" does not match STORE_IDENTITY_NAME "${expectedName}"`);
}
if (expectedPublisher && expectedPublisher !== publisher) {
  fail(`Publisher "${publisher}" does not match STORE_PUBLISHER "${expectedPublisher}"`);
}
if (expectedName && expectedPublisher) {
  // Only as good as the environment: a placeholder STORE_PUBLISHER prints this
  // too (measured 2026-11-25 with CN=00000000-…), so it says what it compared,
  // not that the values are the account's.
  ok("matches STORE_IDENTITY_NAME / STORE_PUBLISHER from the environment — check those against Partner Center");
} else {
  ok("set STORE_PUBLISHER and STORE_IDENTITY_NAME to compare against Partner Center");
}

fs.rmSync(reader, { force: true });
