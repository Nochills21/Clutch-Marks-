#!/usr/bin/env node
/**
 * Nightly backup, packaged into a folder that syncs to the cloud.
 *
 * Why a synced folder rather than a bucket: the sync client already moves the
 * bytes off this machine, so the off-site leg needs no credentials to leak or
 * rotate. The trade is that the destination must exist on disk — this fails
 * loudly (exit 2) instead of reporting a backup that never left the machine.
 *
 *   node scripts/backup-nightly.cjs --dest "C:/Users/me/OneDrive/ClutchMarksBackup"
 *   node scripts/backup-nightly.cjs --dest … --skip-db   # pipeline test, reuses newest dump
 *   node scripts/backup-nightly.cjs --dest … --keep 7
 *
 * Exit codes: 0 done, 1 a step failed, 2 no destination or no passphrase.
 * The database bundle is encrypted before it is copied, and the passphrase is
 * never written into the destination folder.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { spawnSync, execSync } = require("child_process");

// --force-local on every call: GNU tar otherwise reads a Windows drive letter
// (C:...) as a remote host:path and tries rmt. Found by the 2026-11-01 nightly.
// GNU tar, not the Windows bsdtar: --null/-T/--ignore-failed-read are GNU
// options. Git's copy is the one the manual commands used.
const TAR = [
  process.env.ProgramFiles && path.join(process.env.ProgramFiles, "Git", "usr", "bin", "tar.exe"),
  process.env.ProgramW6432 && path.join(process.env.ProgramW6432, "Git", "usr", "bin", "tar.exe"),
].find((candidate) => candidate && fs.existsSync(candidate)) || "tar";

const ROOT = path.resolve(__dirname, "..");
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};

// --dest may be repeated: one archive, then a verified byte-for-byte copy into
// every other destination. That is how a cloud-synced folder (OneDrive, Google
// Drive) gets the set without any bucket credential existing.
const destArgs = () => {
  const out = [];
  process.argv.forEach((value, index) => {
    if (value === "--dest" && process.argv[index + 1]) out.push(process.argv[index + 1]);
  });
  return out;
};
const DESTS = (destArgs().length ? destArgs() : [process.env.BACKUP_DEST || ""]).filter(Boolean);
const KEEP = Number(arg("keep", "14"));
const SKIP_DB = process.argv.includes("--skip-db");
const LOG = (message) => console.log(`[nightly ${new Date().toISOString()}] ${message}`);

function fail(code, message) {
  console.error(`[nightly] FAILED: ${message}`);
  process.exit(code);
}

// --------------------------------------------------------------- key escrow --
// The release signing key lives only on this machine (gitignored), so losing the
// laptop ends the ability to update an installed APK. It is backed up like the
// database: AES-256-GCM with a scrypt-derived key, one JSON header line then the
// ciphertext, identical to scripts/db-backup.cjs so one decrypt routine covers
// both. It never goes into the worktree archive (gitignored) or the portable tar
// in the clear.
const KEYSTORE_DIR = path.join(ROOT, "mobile", "keystore");
const KEYS_DIR = path.join(ROOT, "backups", "keys");

function encryptBundle(plain, passphrase) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.scryptSync(passphrase, salt, 32, { N: 16384, r: 8, p: 1 });
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const body = Buffer.concat([cipher.update(plain), cipher.final()]);
  const header = {
    v: 1, alg: "aes-256-gcm", kdf: "scrypt",
    salt: salt.toString("base64"), iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"),
  };
  return Buffer.concat([Buffer.from(`${JSON.stringify(header)}\n`, "utf8"), body]);
}

function decryptBundle(bundle, passphrase) {
  const newline = bundle.indexOf(10);
  const header = JSON.parse(bundle.subarray(0, newline).toString("utf8"));
  const key = crypto.scryptSync(passphrase, Buffer.from(header.salt, "base64"), 32, { N: 16384, r: 8, p: 1 });
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(header.iv, "base64"));
  decipher.setAuthTag(Buffer.from(header.tag, "base64"));
  return Buffer.concat([decipher.update(bundle.subarray(newline + 1)), decipher.final()]);
}

/** Encrypt mobile/keystore into outDir; returns the file or null when there is none. */
function escrowSigningKey(outDir, stamp, passphrase) {
  if (!fs.existsSync(KEYSTORE_DIR)) return null;
  if (!passphrase) {
    fail(2, "mobile/keystore exists but no passphrase: refusing to write an unencrypted signing key");
  }
  fs.mkdirSync(outDir, { recursive: true });
  const plain = path.join(outDir, `.${stamp}-keystore.tar.gz`);
  const archive = spawnSync(TAR, ["--force-local", "-czf", plain, "-C", path.join(ROOT, "mobile"), "keystore"], { stdio: "inherit" });
  if (archive.status !== 0 || !fs.existsSync(plain)) fail(1, `keystore archive exited ${archive.status}`);
  const out = path.join(outDir, `${stamp}-mobile-keystore.cmkeys.enc`);
  fs.writeFileSync(out, encryptBundle(fs.readFileSync(plain), passphrase));
  fs.rmSync(plain, { force: true });
  return out;
}

/** --self-test: round-trip the escrow and prove both files are inside. No network, no pruning. */
function selfTest() {
  const os = require("os");
  const passphrase = "self-test-passphrase";
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cm-keys-"));
  const results = [];
  const check = (label, ok) => {
    results.push(ok);
    console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
  };
  try {
    const out = escrowSigningKey(tmp, "self-test", passphrase);
    if (!out) {
      console.log("SKIP self-test: no mobile/keystore on this machine");
      return;
    }
    const bundle = fs.readFileSync(out);
    check("bundle is not the plaintext keystore", !bundle.includes(Buffer.from("308210de", "hex")));
    let plain = null;
    try { plain = decryptBundle(bundle, passphrase); } catch { plain = null; }
    check("decrypts with the passphrase", Buffer.isBuffer(plain) && plain.length > 0);
    let rejected = false;
    try { decryptBundle(bundle, "wrong-passphrase"); } catch { rejected = true; }
    check("wrong passphrase is rejected", rejected);
    const tarPath = path.join(tmp, "roundtrip.tar.gz");
    fs.writeFileSync(tarPath, plain);
    const listing = spawnSync(TAR, ["--force-local", "-tzf", tarPath], { encoding: "utf8" });
    const members = (listing.stdout || "").trim().split(/\r?\n/).filter(Boolean);
    check("contains the jks", members.includes("keystore/clutchmarks-release.jks"));
    check("contains keystore.properties", members.includes("keystore/keystore.properties"));
    const extract = path.join(tmp, "x");
    fs.mkdirSync(extract, { recursive: true });
    spawnSync(TAR, ["--force-local", "-xzf", tarPath, "-C", extract]);
    for (const name of ["clutchmarks-release.jks", "keystore.properties"]) {
      const a = fs.readFileSync(path.join(KEYSTORE_DIR, name));
      const b = fs.readFileSync(path.join(extract, "keystore", name));
      check(`${name} round-trips byte-for-byte`, a.equals(b));
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  const failed = results.filter((ok) => !ok).length;
  console.log(`self-test: ${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
}

if (process.argv.includes("--self-test")) selfTest();

if (!DESTS.length) fail(2, "no destination: pass --dest <folder> or set BACKUP_DEST");
const targets = DESTS.map((dest) => path.resolve(dest));
for (const each of targets) {
  if (!fs.existsSync(each)) fail(2, `destination folder does not exist: ${each}`);
}
const target = targets[0];

// Read, never echo, never copy to the destination.
let passphrase = process.env.BACKUP_PASSPHRASE || "";
if (!passphrase) {
  const file = path.join(ROOT, "backups", ".backup-passphrase.txt");
  if (fs.existsSync(file)) passphrase = fs.readFileSync(file, "utf8").trim();
}
if (!SKIP_DB && !passphrase) fail(2, "BACKUP_PASSPHRASE is not set and backups/.backup-passphrase.txt is missing");

function run(label, command, args) {
  LOG(label);
  const result = spawnSync(command, args, {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, BACKUP_PASSPHRASE: passphrase },
  });
  if (result.status !== 0) fail(1, `${label} exited ${result.status}`);
}

LOG(`tar: ${TAR}`);

const runStartedAt = Date.now();
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);

// 1. Database — dump, encrypt, local retention.
if (SKIP_DB) {
  LOG("database dump skipped (--skip-db): reusing the newest local bundle");
} else {
  run("database dump", process.execPath, [path.join(ROOT, "scripts", "db-backup.cjs"), "--local-only", "--keep", "14"]);
}

// 2. Curriculum snapshot.
run("content snapshot", process.execPath, [path.join(ROOT, "scripts", "backup-content.cjs")]);

// 3. Code: every ref, then the uncommitted working tree.
fs.mkdirSync(path.join(ROOT, "backups", "code"), { recursive: true });
run("git bundle", "git", ["bundle", "create", path.join(ROOT, "backups", "code", `${stamp}-all.bundle`), "--all"]);

LOG("worktree archive");
const listFile = path.join(ROOT, "backups", `.worktree-${stamp}.list`);
fs.writeFileSync(listFile, execSync("git ls-files -m -o --exclude-standard -z", { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 }));
const worktreeTar = path.join(ROOT, "backups", "code", `${stamp}-worktree.tar.gz`);
const worktree = spawnSync(TAR, ["--force-local", "--null", "-T", listFile, "-czf", worktreeTar, "--ignore-failed-read"], { cwd: ROOT, stdio: "inherit" });
fs.rmSync(listFile, { force: true });
if (!fs.existsSync(worktreeTar)) fail(1, `worktree archive failed (tar exit ${worktree.status})`);

// 3b. Release signing key, encrypted (see escrowSigningKey).
const escrowedKey = escrowSigningKey(KEYS_DIR, stamp, passphrase);
if (escrowedKey) LOG(`signing key escrowed -> ${path.relative(ROOT, escrowedKey)}`);

// 4. The built site.
LOG("site archive");
const site = spawnSync(TAR, ["--force-local", "-czf", path.join(ROOT, "backups", "site", `${stamp}-dist.tar.gz`), "-C", ROOT, "dist"], { cwd: ROOT, stdio: "inherit" });
if (site.status !== 0) fail(1, `site archive exited ${site.status}`);

// 5. Fresh manifest of the set. Dotfiles are excluded by design so the
//    passphrase can never be hashed into a manifest that ships off-machine.
LOG("manifest");
const walk = (dir, acc = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (!entry.name.startsWith(".") && entry.name !== "MANIFEST.txt" && entry.name !== "README.txt" && !full.includes(`${path.sep}export${path.sep}`)) acc.push(full);
  }
  return acc;
};
const rows = walk(path.join(ROOT, "backups")).sort().map((file) => {
  const stats = fs.statSync(file);
  const hash = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  return `${path.relative(ROOT, file)}  ${(stats.size / 1048576).toFixed(1)} MB  sha256:${hash}`;
});
fs.writeFileSync(path.join(ROOT, "backups", "MANIFEST.txt"), [
  "CLUTCH MARKS — NIGHTLY BACKUP SET",
  `generated: ${new Date().toISOString()}`,
  `git HEAD: ${execSync("git rev-parse HEAD", { cwd: ROOT }).toString().trim()}`,
  "passphrase: held in the password manager; never stored in this folder",
  "",
  "RESTORE.md is in this archive: database -> grants -> storage objects -> config -> code -> site.",
  "",
  "FILES",
  ...rows,
  "",
].join("\n"));

// The working copies are inputs to the archive, not the archive itself: bound
// them too, or backups/ grows a full set a night (the db dumps prune
// themselves at 14 inside db-backup).
const pruneLocal = (dir, pattern, keep, allowDirectories = false) => {
  const full = path.join(ROOT, "backups", dir);
  if (!fs.existsSync(full)) return;
  const files = fs.readdirSync(full, { withFileTypes: true })
    .filter((entry) => (allowDirectories || entry.isFile()) && pattern.test(entry.name))
    .map((entry) => entry.name)
    .sort();
  for (const old of files.slice(0, Math.max(0, files.length - keep))) {
    // A content snapshot is a directory, not a file: rmSync needs recursive for it.
    fs.rmSync(path.join(full, old), { recursive: true, force: true });
    LOG(`pruned local ${path.posix.join(dir, old)}`);
  }
};
pruneLocal("code", /-all\.bundle$/, 3);
pruneLocal("code", /-worktree\.tar\.gz$/, 3);
pruneLocal("site", /-dist\.tar\.gz$/, 3);
pruneLocal("keys", /-mobile-keystore\.cmkeys\.enc$/, 3);
pruneLocal("", /^content-\d/, 3, true);

// 6. One portable archive, written into the syncing folder.
const newestContent = fs.readdirSync(path.join(ROOT, "backups")).filter((n) => n.startsWith("content-")).sort().pop();
const portable = path.join(target, `clutchmarks-nightly-${stamp}.tar.gz`);
// Only this run's artifacts. Packing the whole db/code/site folders made every
// archive carry all the previous nights' dumps, bundles and dists: measured
// 250 MB on night one and 342 MB on night two, growing by a full set daily.
const freshFrom = (dir) => {
  const full = path.join(ROOT, "backups", dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full)
    .filter((name) => !name.startsWith("."))
    .filter((name) => fs.statSync(path.join(full, name)).mtimeMs >= runStartedAt - 1000)
    .map((name) => path.posix.join(dir, name));
};
const members = [
  "RESTORE.md", "MANIFEST.txt", "README.txt", "storage-inventory.json", "platform-config.json",
  ...freshFrom("db"), ...freshFrom("code"), ...freshFrom("site"), ...freshFrom("keys"),
];
// --skip-db reuses the newest dump, which is then this run's database leg.
const dumpDir = path.join(ROOT, "backups", "db");
const newestDump = fs.existsSync(dumpDir)
  ? fs.readdirSync(dumpDir).filter((n) => n.endsWith(".cmbackup.enc")).sort().pop()
  : null;
if (newestDump && !members.includes(path.posix.join("db", newestDump))) members.push(path.posix.join("db", newestDump));
if (newestContent) members.push(newestContent);
LOG(`packaging -> ${portable}`);
const pack = spawnSync(TAR, ["--force-local", "-czf", portable, "-C", path.join(ROOT, "backups"), ...members.filter((m) => fs.existsSync(path.join(ROOT, "backups", m)))], { stdio: "inherit" });
if (pack.status !== 0) fail(1, "packaging failed");

const hash = crypto.createHash("sha256").update(fs.readFileSync(portable)).digest("hex");
fs.writeFileSync(`${portable}.sha256`, `${hash}\n`);
LOG(`wrote ${path.basename(portable)} (${(fs.statSync(portable).size / 1048576).toFixed(0)} MB) sha256:${hash.slice(0, 16)}...`);

// Every further destination gets the same bytes, and the copy is re-read and
// hashed: a sync client that drops a file must not look like a backup.
for (const extra of targets.slice(1)) {
  const copy = path.join(extra, path.basename(portable));
  fs.copyFileSync(portable, copy);
  fs.copyFileSync(`${portable}.sha256`, `${copy}.sha256`);
  const copiedHash = crypto.createHash("sha256").update(fs.readFileSync(copy)).digest("hex");
  if (copiedHash !== hash) fail(1, `copy into ${extra} does not match: ${copiedHash.slice(0, 16)} != ${hash.slice(0, 16)}`);
  LOG(`copied to ${extra} (sha256 verified)`);
}

// 7. Retention, in every destination.
for (const each of targets) {
  const nights = fs.readdirSync(each).filter((n) => /^clutchmarks-nightly-.*\.tar\.gz$/.test(n)).sort();
  for (const old of nights.slice(0, Math.max(0, nights.length - KEEP))) {
    fs.rmSync(path.join(each, old), { force: true });
    fs.rmSync(path.join(each, `${old}.sha256`), { force: true });
    LOG(`pruned ${old} in ${each}`);
  }
  LOG(`done: ${Math.min(nights.length, KEEP)} nightly copies kept in ${each}`);
}
process.exit(0);
