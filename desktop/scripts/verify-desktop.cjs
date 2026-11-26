#!/usr/bin/env node
// Runs the real window, reads what the renderer actually sees, and prints one
// line per gate. Exits 1 when a gate fails.
//
//   node desktop/scripts/verify-desktop.cjs            all renderer checks
//   node desktop/scripts/verify-desktop.cjs --bridge   one group
//   node desktop/scripts/verify-desktop.cjs --packaged  the packaged exe, not source
//   node desktop/scripts/verify-desktop.cjs --packaged-clean
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const desktopDir = path.join(__dirname, "..");
const root = path.join(desktopDir, "..");
const electron = require("electron");
const outFile = path.join(desktopDir, ".verify.json");
const packagedRun = process.argv.includes("--packaged");
const only = process.argv.slice(2).filter((a) => a.startsWith("--") && a !== "--packaged");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function packagedClean() {
  const dirs = [path.join(desktopDir, "release", "win-unpacked"), path.join(desktopDir, "release")];
  const target = dirs.find((dir) => fs.existsSync(dir)) || fail("package: FAIL — no release/ output; run npm run dist");
  const findings = [];
  const secret = /(sb_secret_|service_role|eyJhbGciOi|BEGIN (RSA |EC )?PRIVATE KEY)/;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (entry.name.endsWith(".map")) findings.push(`source map: ${path.relative(target, full)}`);
      if (entry.name === ".env" || entry.name.startsWith(".env.")) findings.push(`env file: ${path.relative(target, full)}`);
      if (entry.size < 8 * 1024 * 1024 && /\.(js|cjs|json|html|txt)$/.test(entry.name)) {
        const text = fs.readFileSync(full, "utf8");
        if (secret.test(text)) findings.push(`secret: ${path.relative(target, full)}`);
      }
    }
  };
  walk(target);

  // The archive is a binary container, so the walk above cannot see inside it.
  // Scan its raw bytes for the three things that must never ship. The
  // publishable key is deliberately not forbidden: it is served to every
  // browser on the website and is not a credential.
  const archive = path.join(target, "resources", "app.asar");
  if (fs.existsSync(archive)) {
    const bytes = fs.readFileSync(archive);
    const forbidden = [
      ["service-role key", "sb_secret_"],
      ["legacy service role", "service_role"],
      ["legacy JWT", "eyJhbGciOi"],
      ["private key", "PRIVATE KEY"],
    ];
    for (const [label, needle] of forbidden) {
      if (bytes.includes(Buffer.from(needle))) findings.push(`${label} in app.asar`);
    }
  }

  if (findings.length) {
    console.error("package: FAIL");
    for (const finding of findings.slice(0, 20)) console.error(`  ${finding}`);
    process.exit(1);
  }
  console.log("package: no secrets, no maps, no .env");
}

async function rendererChecks() {
  if (!fs.existsSync(path.join(root, "dist", "index.html"))) {
    fail("shell: FAIL — dist/index.html missing; run npm run build");
  }
  try {
    fs.rmSync(outFile, { force: true });
  } catch {
    /* nothing to remove */
  }

  // `CM_DESKTOP_EXE` lets a blocked launcher be tested through the signed
  // Electron binary with the same app.asar; normal packaged runs still default
  // to the installer's executable.
  const binary = packagedRun
    ? process.env.CM_DESKTOP_EXE || path.join(desktopDir, "release", "win-unpacked", "Clutch Marks.exe")
    : electron;
  if (packagedRun && !fs.existsSync(binary)) fail("package: FAIL — no unpacked build; run npm run dist");
  // A packaged launch must not share the default profile: the app's single
  // instance lock would turn a forgotten instance into a silent 90-second timeout.
  const profile = packagedRun ? fs.mkdtempSync(path.join(os.tmpdir(), "clutch-marks-verify-")) : null;
  const cleanup = () => {
    if (!profile) return;
    try {
      fs.rmSync(profile, { recursive: true, force: true });
    } catch {
      // Chromium may still hold a cache file; it lives under the OS temp dir.
    }
  };
  const args = [...(packagedRun ? [] : [desktopDir]), "--verify", `--verify-out=${outFile}`];
  if (profile) args.push(`--user-data-dir=${profile}`);
  const child = spawn(binary, args, {
    cwd: desktopDir,
    env: { ...process.env, ELECTRON_DISABLE_SECURITY_WARNINGS: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => {
    stderr += String(chunk);
  });
  child.stdout.on("data", () => {});

  const timeout = setTimeout(() => {
    child.kill();
    cleanup();
    fail(`shell: FAIL — verify run timed out\n${stderr.slice(-1500)}`);
  }, 120_000);

  await new Promise((resolve) => child.on("exit", resolve));
  clearTimeout(timeout);
  cleanup();

  if (!fs.existsSync(outFile)) fail(`shell: FAIL — no verify output\n${stderr.slice(-1500)}`);
  const result = JSON.parse(fs.readFileSync(outFile, "utf8"));
  if (result.error) fail(`shell: FAIL — ${result.error}\n${stderr.slice(-1500)}`);

  const failures = [];
  const want = (group) => !only.length || only.includes(`--${group}`);

  if (want("shell")) {
    const s = result.shell;
    const ok = s && s.ready && s.shell === "desktop" && s.rail && s.dock && s.titlebar;
    console.log(`shell: ${ok ? "desktop shell rendered (rail, dock, title bar)" : "FAIL " + JSON.stringify(s)}`);
    if (!ok) failures.push("shell");
  }

  if (want("bridge")) {
    const expected = ["close", "isMaximized", "maximize", "minimize", "onWindowState", "openExternal", "version"];
    const got = result.bridge.keys;
    const extras = got.filter((key) => !expected.includes(key));
    const missing = expected.filter((key) => !got.includes(key));
    const globals = result.bridge.globals || [];
    const ok = !extras.length && !missing.length && !globals.length && !result.bridge.hasIpcRenderer;
    console.log(
      `bridge: ${expected.length - missing.length}/${expected.length} keys, ${extras.length} extras, ${globals.length} globals`,
    );
    if (!ok) {
      failures.push("bridge");
      console.error(`  extras=${JSON.stringify(extras)} missing=${JSON.stringify(missing)} globals=${JSON.stringify(globals)}`);
    }
    if (!result.controls.bridgeRoundTrip || !result.controls.bridgeRoundTrip.ok) {
      failures.push("bridge round trip");
      console.error("  version/isMaximized round trip did not answer");
    }
  }

  if (want("navigation")) {
    const ok = result.navigation.blocked && result.popup.denied && !result.popup.returned;
    console.log(`navigation: ${result.navigation.blocked ? "denied" : "FAIL"}, popup: ${result.popup.denied && !result.popup.returned ? "denied" : "FAIL"}`);
    if (!ok) failures.push("navigation");
  }

  if (want("csp")) {
    const doc = result.csp.document || "";
    const asset = result.csp.asset || "";
    const ok = !!doc && !!asset && /script-src 'self'/.test(doc) && !/unsafe-eval/.test(doc);
    console.log(`csp: ${ok ? "present on document and asset, no unsafe-eval" : "FAIL"}`);
    if (!ok) {
      failures.push("csp");
      console.error(`  document=${doc.slice(0, 120)} asset=${asset.slice(0, 120)}`);
    }
  }

  if (want("routes")) {
    const missing = result.routes.missing || [];
    console.log(
      `routes: ${missing.length ? `FAIL ${missing.length} unreachable` : "0 unreachable"} (${result.routes.count} rail targets, ${result.routes.role} rail)`,
    );
    if (missing.length) {
      failures.push("routes");
      console.error(`  ${JSON.stringify(missing)}`);
    }
  }

  if (want("account")) {
    const a = result.account || {};
    const ok = a.present && a.privacy && a.terms && a.refunds && a.support && a.socials >= 1 && (a.signIn || a.signOut);
    console.log(
      `account menu: ${ok ? `privacy/terms/refunds/support, ${a.socials} socials, ${a.signIn ? "signed out" : "signed in"}` : "FAIL " + JSON.stringify(a)}`,
    );
    if (!ok) failures.push("account");
  }

  if (want("shell-controls")) {
    const c = result.controls;
    const focusVisible =
      !!c.focus &&
      c.focus.inChrome &&
      (c.focus.outlineStyle !== "none" || (c.focus.boxShadow && c.focus.boxShadow !== "none"));
    const ok = c.named === c.rail && c.windowNamed === c.windowButtons && c.windowButtons === 3 && focusVisible;
    console.log(
      `controls: ${c.rail} rail (${c.named} labelled), ${c.windowButtons} window (${c.windowNamed} labelled), focus ring ${focusVisible ? "present" : "FAIL"}`,
    );
    if (!ok) failures.push("shell-controls");
  }

  console.log(`version: ${result.appVersion}`);
  if (failures.length) {
    console.error(`FAILED: ${failures.join(", ")}`);
    process.exit(1);
  }
}

async function capture() {
  const target = path.join(root, "screenshots", "desktop-shell.png");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const child = spawn(electron, [desktopDir, `--capture=${target}`], {
    cwd: desktopDir,
    env: { ...process.env, CM_START_ROUTE: process.env.CM_START_ROUTE || "/subjects", ELECTRON_DISABLE_SECURITY_WARNINGS: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => {
    stderr += String(chunk);
  });
  await new Promise((resolve) => child.on("exit", resolve));
  if (!fs.existsSync(target)) fail(`capture: FAIL — no image written\n${stderr.slice(-1200)}`);
  console.log(`capture: ${path.relative(root, target)}`);
}

if (only.includes("--packaged-clean")) packagedClean();
else if (only.includes("--capture")) capture().catch((error) => fail(`capture: FAIL — ${error && error.message}`));
else rendererChecks().catch((error) => fail(`shell: FAIL — ${error && error.message}`));
