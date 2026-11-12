#!/usr/bin/env node
// Release-contract check. This is intentionally dependency-free: it asserts the
// files that make a signed, auto-updating release possible, and fails before an
// installer is built when the contract drifts.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const root = path.join(desktop, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const pkg = JSON.parse(read("desktop/package.json"));
const rootPkg = JSON.parse(read("package.json"));
const lock = JSON.parse(read("desktop/package-lock.json"));
const main = read("desktop/main.cjs");
const workflowPath = path.join(root, ".github", "workflows", "desktop-release.yml");

assert.equal(pkg.version, rootPkg.version, "desktop and root versions differ");

const updater = pkg.dependencies && pkg.dependencies["electron-updater"];
assert.ok(updater, "electron-updater must be a production dependency");
assert.ok(lock.packages["node_modules/electron-updater"], "package-lock is missing electron-updater");

const publish = (pkg.build && pkg.build.publish) || [];
const github = publish.find((entry) => entry && entry.provider === "github");
assert.ok(github, "build.publish must have a GitHub provider");
assert.equal(github.owner, "Nochills21");
assert.equal(github.repo, "Clutch-Marks-Releases", "updates must go to the public releases repo");
assert.equal(github.releaseType, "release");
assert.notEqual(github.private, true, "the update feed must be publicly readable");

assert.equal(
  pkg.build.win.signtoolOptions.rfc3161TimeStampServer,
  "http://timestamp.digicert.com",
  "the Windows build needs an RFC 3161 timestamp server",
);
assert.deepEqual(pkg.build.win.signtoolOptions.signingHashAlgorithms, ["sha256"]);

for (const script of ["dist:release", "verify:release-config", "verify:signature"]) {
  assert.ok(pkg.scripts[script], `missing npm script ${script}`);
}
assert.match(pkg.scripts["dist:release"], /require-release-env|check-release-env/);
assert.match(pkg.scripts["dist:release"], /publish never/, "build before publishing; verify first");
assert.match(pkg.scripts["dist:release"], /verify:signature/);

assert.match(main, /require\("electron-updater"\)/, "main.cjs must load electron-updater");
assert.match(main, /update-downloaded/, "main.cjs must handle a finished download");
assert.match(main, /quitAndInstall/, "main.cjs must install after the user agrees");
assert.match(main, /app\.isPackaged/, "updates must not run in a source checkout");
assert.match(main, /VERIFY|OFFLINE_VERIFY|CAPTURE/, "verify/capture runs must skip updates");

assert.ok(fs.existsSync(workflowPath), "missing .github/workflows/desktop-release.yml");
const workflow = fs.readFileSync(workflowPath, "utf8");
for (const needle of [
  "windows-latest",
  "npm --prefix desktop ci",
  "npm --prefix desktop run dist:release",
  "WIN_CSC_LINK",
  "WIN_CSC_KEY_PASSWORD",
  "RELEASE_REPO_TOKEN",
  "gh release create",
  "verify:signature",
]) {
  assert.ok(workflow.includes(needle), `workflow is missing ${needle}`);
}
assert.ok(!workflow.includes("sb_secret_"), "workflow must not contain a service key");
assert.ok(!workflow.includes("BEGIN PRIVATE KEY"), "workflow must not contain a private key");

console.log("release-config: updater, signing, public feed and workflow contract OK");
