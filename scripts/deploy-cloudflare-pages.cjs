#!/usr/bin/env node
/**
 * Deploy the Cloudflare Pages build, and prove the deployment cannot poison a
 * visitor who loads while it is going out.
 *
 * The failure this prevents (measured 2026-11-26): a page that is already open
 * asks for a chunk that the deployment being replaced does not have. Cloudflare
 * Pages answers with a document and serves static assets with
 * `Cache-Control: public, max-age=14400` — four hours — so the browser stores
 * that answer under the chunk's URL. Once the chunk does exist the browser keeps
 * the stored copy and the app stays broken, and the client's one-shot reload
 * cannot clear it. A cache purge does not help either: Cloudflare's own docs say
 * a purge does not touch a visitor's browser cache.
 *
 * Three things therefore happen here that a bare `wrangler pages deploy dist`
 * does not do:
 *
 *   1. It refuses a `dist` that is not a Pages build. The live site was deployed
 *      from a plain `npm run build`, which ships `dist` without `_worker.js`, so
 *      Pages' defaults (and `public/_redirects`) were in force instead of this
 *      project's routing, including the `no-store` rule the worker puts on 404s.
 *   2. It carries the previous deployment's hashed assets into the new upload, so
 *      a page loaded from the previous build still finds its chunks. Hashed
 *      names are immutable, so keeping them is safe; the cache holds exactly the
 *      previous build plus this one.
 *   3. After the upload it fetches the live host and fails unless a real asset is
 *      immutable, a missing one is `no-store`, and a bogus route is a 404. The
 *      host verified first is the one students actually load — the custom
 *      domain — because the incident this guards against happened there, and a
 *      pages.dev pass says nothing about the apex. `pages.dev` is used only
 *      when the custom domain cannot be reached at all (DNS, TLS, timeout),
 *      never to turn a failing apex into a pass.
 *
 * Usage:
 *   node scripts/deploy-cloudflare-pages.cjs [--host URL] [--branch main]
 *     [--project clutchmarks] [--skip-verify] [--verify-only]
 *
 * `npm run deploy:cloudflare` builds first and then runs this.
 */
const { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } = require("fs");
const { spawnSync } = require("child_process");
const { join, resolve } = require("path");

const root = resolve(__dirname, "..");
const dist = resolve(root, "dist");
const assetsDir = resolve(dist, "assets");
const cacheDir = resolve(root, ".cloudflare-assets");

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};
/** The student-facing origin first; the generated host only as a fallback. */
const DEFAULT_HOSTS = ["https://clutchmarks.study", "https://clutchmarks.pages.dev"];
const explicitHost = arg("host", null);
const branch = arg("branch", "main");
const project = arg("project", "clutchmarks");
const verify = !args.includes("--skip-verify");
const verifyOnly = args.includes("--verify-only");

function fail(message) {
  console.error(`cloudflare deploy: ${message}`);
  process.exit(1);
}

function checkBuild() {
  for (const file of ["_worker.js", "404.html", "_redirects"]) {
    if (!existsSync(resolve(dist, file))) {
      fail(
        `dist/${file} is missing; run npm run build:cloudflare (a plain npm run build does not emit the worker)`,
      );
    }
  }

  const workerSource = statSync(resolve(root, "cloudflare/_worker.js")).mtimeMs;
  if (statSync(resolve(dist, "_worker.js")).mtimeMs < workerSource) {
    fail("dist/_worker.js is older than cloudflare/_worker.js; run npm run build:cloudflare");
  }

  // A rewrite to 200 is how a missing `/assets/*.js` turned into a cached
  // document at the chunk's URL. The worker rewrites only the declared shapes at
  // the file-less routes, so any 200 rewrite left in `_redirects` is a regression.
  const rewrites = readFileSync(resolve(dist, "_redirects"), "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => line.split(/\s+/))
    .filter((parts) => parts[2] === "200");
  if (rewrites.length > 0) {
    fail(
      `dist/_redirects rewrites ${rewrites.map((parts) => parts[0]).join(", ")} to 200; only the worker may rewrite, and only the declared route shapes`,
    );
  }

  if (!existsSync(assetsDir)) fail("dist/assets is missing; run npm run build:cloudflare");
}

function carryForwardAssets() {
  if (!existsSync(cacheDir)) return 0;
  let carried = 0;
  for (const name of readdirSync(cacheDir)) {
    const target = join(assetsDir, name);
    if (existsSync(target)) continue;
    cpSync(join(cacheDir, name), target, { recursive: true });
    carried += 1;
  }
  return carried;
}

function rememberBuild() {
  rmSync(cacheDir, { recursive: true, force: true });
  mkdirSync(cacheDir, { recursive: true });
  for (const name of readdirSync(assetsDir)) {
    cpSync(join(assetsDir, name), join(cacheDir, name), { recursive: true });
  }
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/**
 * Can this origin serve anything at all? A 5xx, a DNS failure or a timeout means
 * the custom domain is down rather than wrong, which is the only case where the
 * fallback host is the right thing to verify.
 */
async function reachable(host) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetch(`${host}/`, { cache: "no-store", signal: controller.signal });
    if (response.status >= 500) return { ok: false, reason: `answered ${response.status}` };
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error.message };
  } finally {
    clearTimeout(timer);
  }
}

async function verifyDeployment(host) {
  const sample = readdirSync(assetsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(js|css)$/.test(entry.name))
    .map((entry) => entry.name)
    .sort()[0];
  if (!sample) fail("dist/assets holds no JS or CSS file to verify");

  const missing = `/assets/definitely-missing-${Date.now()}.js`;
  const problems = [];

  for (let attempt = 1; attempt <= 8; attempt += 1) {
    problems.length = 0;
    try {
      const asset = await fetch(`${host}/assets/${sample}`, { cache: "no-store" });
      const assetCache = asset.headers.get("cache-control") || "";
      if (asset.status !== 200) problems.push(`/assets/${sample} answered ${asset.status}`);
      else if (!assetCache.includes("immutable")) {
        problems.push(`/assets/${sample} is not immutable (${assetCache})`);
      }

      const missingAsset = await fetch(`${host}${missing}`, { cache: "no-store" });
      const missingCache = missingAsset.headers.get("cache-control") || "";
      if (missingAsset.status !== 404) problems.push(`${missing} answered ${missingAsset.status}`);
      else if (!missingCache.includes("no-store")) {
        problems.push(`${missing} is cacheable (${missingCache})`);
      }

      const bogus = await fetch(`${host}/definitely-not-a-route`, { cache: "no-store" });
      const bogusCache = bogus.headers.get("cache-control") || "";
      if (bogus.status !== 404) problems.push(`/definitely-not-a-route answered ${bogus.status}`);
      else if (!bogusCache.includes("no-store")) {
        problems.push(`/definitely-not-a-route is cacheable (${bogusCache})`);
      }
    } catch (error) {
      problems.push(`${host} did not answer: ${error.message}`);
    }

    if (problems.length === 0) {
      console.log(
        `cloudflare deploy: ${host} serves the worker (${sample} immutable, a missing asset and an unknown route are 404 no-store)`,
      );
      return;
    }
    if (attempt < 8) {
      console.log(`cloudflare deploy: waiting for the deployment to go live (${problems[0]})`);
      await sleep(5000);
    }
  }

  fail(`deployed, but ${host} is still unsafe:\n  - ${problems.join("\n  - ")}`);
}

async function main() {
  if (!verifyOnly) {
    checkBuild();
    const carried = carryForwardAssets();
    if (carried > 0) {
      console.log(`cloudflare deploy: kept ${carried} asset(s) from the previous deployment`);
    }

    const command = process.platform === "win32" ? "npx.cmd" : "npx";
    const result = spawnSync(
      command,
      [
        "--yes",
        "wrangler@4",
        "pages",
        "deploy",
        "dist",
        "--project-name",
        project,
        "--branch",
        branch,
        "--commit-dirty=true",
      ],
      { cwd: root, stdio: "inherit", shell: process.platform === "win32" },
    );
    if (result.status !== 0) fail(`wrangler pages deploy exited with ${result.status}`);
    rememberBuild();
  }

  if (!verify) {
    console.log("cloudflare deploy: upload complete (--skip-verify)");
    return;
  }

  const hosts = explicitHost ? [explicitHost.replace(/\/+$/, "")] : DEFAULT_HOSTS;
  for (const [index, host] of hosts.entries()) {
    const reach = await reachable(host);
    if (!reach.ok) {
      const next = hosts[index + 1];
      if (!next) fail(`${host} is unreachable (${reach.reason}) and there is no host left to verify`);
      console.log(`cloudflare deploy: ${host} is unreachable (${reach.reason}); verifying ${next} instead`);
      continue;
    }
    await verifyDeployment(host);
    return;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
