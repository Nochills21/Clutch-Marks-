#!/usr/bin/env node
// Verifies both files a student can run. A valid timestamp matters: without one,
// the signature stops being trusted when the certificate expires, which turns a
// working installer into a SmartScreen warning later.
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
const release = path.join(desktop, "release");
const installer = path.join(release, `Clutch Marks Setup ${pkg.version}.exe`);
const appExe = path.join(release, "win-unpacked", "Clutch Marks.exe");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function psQuote(value) {
  return `'${value.replace(/'/g, "''")}'`;
}

function signatureOf(file) {
  const script = [
    "$ErrorActionPreference='Stop';",
    `$p=${psQuote(file)};`,
    "$s=Get-AuthenticodeSignature -LiteralPath $p;",
    "$subject=$null; $notAfter=$null; $timestamp=$null;",
    "if ($s.SignerCertificate) { $subject=$s.SignerCertificate.Subject; $notAfter=$s.SignerCertificate.NotAfter.ToUniversalTime().ToString('o') }",
    "if ($s.TimeStamperCertificate) { $timestamp=$s.TimeStamperCertificate.Subject }",
    "[pscustomobject]@{status=$s.Status.ToString();message=$s.StatusMessage;subject=$subject;notAfter=$notAfter;timestamp=$timestamp} | ConvertTo-Json -Compress",
  ].join(" ");
  const run = spawnSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], {
    encoding: "utf8",
  });
  if (run.error) fail(`signature: FAIL — could not run PowerShell: ${run.error.message}`);
  if (run.status !== 0) fail(`signature: FAIL — PowerShell exited ${run.status}: ${(run.stderr || "").trim()}`);
  try {
    return JSON.parse(run.stdout.trim());
  } catch {
    fail(`signature: FAIL — unreadable PowerShell output: ${(run.stdout || "").trim()}`);
  }
}

function verify(file) {
  if (!fs.existsSync(file)) fail(`signature: FAIL — missing ${path.relative(desktop, file)}; run a release build`);
  const result = signatureOf(file);
  if (result.status !== "Valid") {
    fail(`signature: FAIL — ${path.basename(file)} status=${result.status} (${result.message || "no message"})`);
  }
  if (!result.subject || !result.notAfter) fail(`signature: FAIL — ${path.basename(file)} has no signer certificate`);
  if (!result.timestamp) fail(`signature: FAIL — ${path.basename(file)} is not timestamped`);
  const expires = Date.parse(result.notAfter);
  if (!Number.isFinite(expires) || expires <= Date.now()) {
    fail(`signature: FAIL — signer certificate expired at ${result.notAfter}`);
  }
  console.log(`signature: ${path.basename(file)} Valid — ${result.subject}; timestamp ${result.timestamp}`);
}

if (process.platform !== "win32") {
  fail("signature: FAIL — Authenticode verification needs Windows");
}
verify(installer);
verify(appExe);
