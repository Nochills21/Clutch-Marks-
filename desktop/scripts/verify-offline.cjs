#!/usr/bin/env node
// Proves the packaged app works with no network: launch, local assets, a route
// change, a usable fallback state, then a shell-owned write that survives quit
// and relaunch with the network still cut.
//
//   node desktop/scripts/verify-offline.cjs              packaged build (default)
//   node desktop/scripts/verify-offline.cjs --source     run from source instead
//   CM_DESKTOP_EXE=<path>                                a specific installed exe
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const desktopDir = path.join(__dirname, "..");
const root = path.join(desktopDir, "..");
const packagedExe =
  process.env.CM_DESKTOP_EXE || path.join(desktopDir, "release", "win-unpacked", "Clutch Marks.exe");
const useSource = process.argv.includes("--source") || !fs.existsSync(packagedExe);
const binary = useSource ? require("electron") : packagedExe;
const label = useSource ? "source" : "packaged";

function fail(message) {
  console.error(message);
  process.exit(1);
}

function runPhase(phase) {
  const outFile = path.join(desktopDir, `.offline-${phase}.json`);
  fs.rmSync(outFile, { force: true });
  const shot = path.join(root, "screenshots", "desktop-offline.png");
  fs.mkdirSync(path.dirname(shot), { recursive: true });

  const args = [
    ...(useSource ? [desktopDir] : []),
    "--offline-verify",
    `--offline-verify-out=${outFile}`,
    `--verify-phase=${phase}`,
  ];
  if (phase === "1") args.push(`--offline-shot=${shot}`);

  return new Promise((resolve, reject) => {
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
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`phase ${phase} timed out\n${stderr.slice(-1200)}`));
    }, 75_000);
    child.on("error", (error) => {
      clearTimeout(timer);
      reject(new Error(`phase ${phase} could not start: ${error.message}`));
    });
    child.on("exit", () => {
      clearTimeout(timer);
      if (!fs.existsSync(outFile)) {
        reject(new Error(`phase ${phase} wrote no result\n${stderr.slice(-1200)}`));
        return;
      }
      resolve(JSON.parse(fs.readFileSync(outFile, "utf8")));
    });
  });
}

(async () => {
  const first = await runPhase("1");
  if (first.error) fail(`offline: FAIL — ${first.error}`);

  const second = await runPhase("2");
  if (second.error) fail(`offline: FAIL — ${second.error}`);

  const failures = [];

  const launched =
    first.shell && first.shell.ready && first.shell.shell === "desktop" && first.shell.rail && first.shell.dock;
  console.log(
    `offline-launch: ${launched ? `shell rendered with every remote request refused (${label}, ${first.packaged ? "packaged" : "source"})` : "FAIL " + JSON.stringify(first.shell)}`,
  );
  if (!launched) failures.push("offline-launch");

  const assets = first.assets || {};
  const cutOk = first.cutProbe === "refused";
  console.log(
    `offline-cut: ${cutOk ? `a supabase fetch was refused, ${first.network?.blocked ?? 0} remote requests blocked` : `FAIL ${first.cutProbe}`}`,
  );
  if (!cutOk) failures.push("offline-cut");

  const assetsOk =
    (assets.remote || []).length === 0 &&
    (assets.local ?? 0) > 0 &&
    (assets.stylesheets ?? 0) > 0 &&
    assets.served?.status === 200;
  console.log(
    `offline-assets: ${assetsOk ? `0 remote of ${assets.local} fetching tags, ${assets.stylesheets} stylesheets, an asset re-fetched ${assets.served.status} from app://` : `FAIL ${JSON.stringify(assets)}`}`,
  );
  if ((assets.hints || []).length) {
    console.log(`offline-hints: ${assets.hints.map((h) => `${h.rel || "link"} -> ${h.url}`).join(", ")} (not fetched)`);
  }
  if (!assetsOk) failures.push("offline-assets");

  const nav = first.navigation || {};
  const navOk = nav.ok && nav.shell && nav.dock && (nav.textLength || 0) > 80;
  console.log(
    `offline-nav: ${navOk ? `${nav.path} rendered offline after a rail click, shell intact, ${nav.textLength} characters` : `FAIL ${JSON.stringify(nav)}`}`,
  );
  if (!navOk) failures.push("offline-nav");

  console.log(`offline-fallback: "${(nav.text || "").slice(0, 100)}"`);

  const written = first.writtenBounds;
  const restored = second.bounds;
  const persisted =
    !!written &&
    !!restored &&
    Math.abs(written.width - restored.width) <= 8 &&
    Math.abs(written.height - restored.height) <= 8 &&
    Math.abs(written.x - restored.x) <= 8 &&
    Math.abs(written.y - restored.y) <= 8;
  console.log(
    `offline-persist: ${persisted ? `${restored.width}x${restored.height} at ${restored.x},${restored.y} restored after quit and relaunch with the network still cut` : `FAIL written=${JSON.stringify(written)} restored=${JSON.stringify(restored)}`}`,
  );
  if (!persisted) failures.push("offline-persist");

  const state = second.localState || {};
  const shellStateKept = state.marker === "1";
  console.log(
    `offline-shell-state: ${shellStateKept ? `accent ${state.accent} kept across the offline relaunch` : `FAIL ${JSON.stringify(state)}`}`,
  );
  if (!shellStateKept) failures.push("offline-shell-state");

  if (failures.length) fail(`FAILED: ${failures.join(", ")}`);
})().catch((error) => fail(`offline: FAIL — ${error && error.message}`));
