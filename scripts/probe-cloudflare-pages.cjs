#!/usr/bin/env node
/**
 * Exercise the built Cloudflare Pages worker through Wrangler's Pages emulator.
 *
 * `wrangler pages dev` is the only local check that proves Pages is invoking
 * `_worker.js`, that `404.html` disables the platform's indexable SPA fallback,
 * and that the worker's headers survive on a Function response. It expects
 * `npm run build:cloudflare` to have run first.
 */
const { execFileSync, spawn } = require("child_process");
const { existsSync, readdirSync, statSync } = require("fs");
const { relative, resolve } = require("path");

const root = resolve(__dirname, "..");
const dist = resolve(root, "dist");
const port = 8788;
const base = `http://127.0.0.1:${port}`;

function findFile(dir, test) {
  for (const entry of readdirSync(dir)) {
    const full = resolve(dir, entry);
    if (statSync(full).isDirectory()) {
      const hit = findFile(full, test);
      if (hit) return hit;
    } else if (test(full)) {
      return full;
    }
  }
  return null;
}

function findStudyPage() {
  const study = resolve(dist, "study");
  if (!existsSync(study)) return "/study";
  for (const subject of readdirSync(study)) {
    const subjectDir = resolve(study, subject);
    if (!statSync(subjectDir).isDirectory()) continue;
    for (const level of readdirSync(subjectDir)) {
      const levelDir = resolve(subjectDir, level);
      if (!statSync(levelDir).isDirectory()) continue;
      for (const topic of readdirSync(levelDir)) {
        const topicDir = resolve(levelDir, topic);
        if (
          statSync(topicDir).isDirectory() &&
          existsSync(resolve(topicDir, "notes", "index.html"))
        ) {
          return `/study/${subject}/${level}/${topic}/notes`;
        }
      }
      if (existsSync(resolve(levelDir, "index.html"))) {
        return `/study/${subject}/${level}`;
      }
    }
  }
  return "/study";
}

async function request(path, options) {
  return fetch(`${base}${path}`, { redirect: "manual", ...options });
}

function fail(message, log) {
  const error = new Error(`cloudflare pages: ${message}`);
  error.log = log;
  throw error;
}

function assert(condition, message, log) {
  if (!condition) fail(message, log);
}

function listeningPids(port) {
  if (process.platform !== "win32") return [];
  try {
    const lines = execFileSync("netstat", ["-ano"], { encoding: "utf8" }).split(/\r?\n/);
    return [
      ...new Set(
        lines
          .filter((line) => line.includes(`:${port}`) && /LISTENING/i.test(line))
          .map((line) => line.trim().split(/\s+/).pop())
          .filter((pid) => /^\d+$/.test(pid)),
      ),
    ];
  } catch {
    return [];
  }
}

function parentPid(pid) {
  if (process.platform !== "win32") return null;
  try {
    const output = execFileSync(
      "powershell",
      [
        "-NoProfile",
        "-Command",
        `(Get-CimInstance Win32_Process -Filter 'ProcessId = ${pid}').ParentProcessId`,
      ],
      { encoding: "utf8" },
    );
    const value = Number(output.trim());
    return Number.isInteger(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}

async function stopPid(pid) {
  if (process.platform === "win32") {
    await new Promise((resolveStop) => {
      const killer = spawn("taskkill", ["/PID", String(pid), "/T", "/F"], {
        stdio: "ignore",
      });
      killer.on("exit", resolveStop);
      killer.on("error", resolveStop);
    });
    return;
  }
  try {
    process.kill(pid, "SIGTERM");
  } catch {
    // already gone
  }
}

async function stopServer(child) {
  await stopPid(child.pid);

  // npx.cmd exits after launching the Wrangler node process, so the spawned
  // child is no longer the parent of workerd by cleanup time. The listener's
  // parent is the actual `wrangler pages dev` node process; kill that tree.
  for (const pid of listeningPids(port)) {
    const parent = parentPid(pid);
    if (parent) await stopPid(parent);
    await stopPid(pid);
  }
}

async function waitForServer(child, log) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (child.exitCode !== null) {
      fail(`wrangler pages dev exited with code ${child.exitCode}`, log());
    }
    try {
      const response = await fetch(`${base}/`);
      if (response.status > 0) return;
    } catch {
      // not listening yet
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 1000));
  }
  fail("wrangler pages dev did not answer within 60 seconds", log());
}

async function main() {
  if (!existsSync(resolve(dist, "_worker.js")) || !existsSync(resolve(dist, "404.html"))) {
    fail("dist/_worker.js or dist/404.html is missing; run npm run build:cloudflare first");
  }

  const studyPage = findStudyPage();
  const asset = findFile(resolve(dist, "assets"), (file) => /\.(js|css)$/.test(file));
  assert(asset, "dist/assets has no JS or CSS file to test cache headers");

  const busy = listeningPids(port);
  if (busy.length > 0) {
    fail(`port ${port} is already in use by PID ${busy.join(", ")}`);
  }

  let output = "";
  const command = process.platform === "win32" ? "npx.cmd" : "npx";
  const child = spawn(
    command,
    ["--yes", "wrangler@4", "pages", "dev", "dist", "--port", String(port), "--ip", "127.0.0.1"],
    {
      cwd: root,
      env: { ...process.env, CI: "1", WRANGLER_SEND_METRICS: "false" },
      shell: process.platform === "win32",
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  child.stdout.on("data", (chunk) => {
    output += chunk.toString();
  });
  child.stderr.on("data", (chunk) => {
    output += chunk.toString();
  });

  try {
    await waitForServer(child, () => output);

    // 1. A real prerendered study page must win over the fallback.
    const study = await request(studyPage);
    const studyHtml = await study.text();
    assert(study.status === 200, `${studyPage} answered ${study.status}, expected 200`, output);
    assert(
      studyHtml.includes('rel="canonical"'),
      `${studyPage} did not serve the prerendered page (no canonical)`,
      output,
    );

    // 2. A file-less shape in vercel.json gets the noindex fallback with 200.
    const fallback = await request("/admin/accounts");
    const fallbackHtml = await fallback.text();
    assert(fallback.status === 200, `/admin/accounts answered ${fallback.status}, expected 200`, output);
    assert(
      /content="noindex[^"]*"/i.test(fallbackHtml),
      "/admin/accounts did not serve the noindex fallback",
      output,
    );
    assert(
      !/<link[^>]+rel="canonical"/i.test(fallbackHtml),
      "/admin/accounts fallback carries a canonical",
      output,
    );

    const deadTopic = await request("/study/mathematics/ol/not-a-real-topic/notes");
    const deadTopicHtml = await deadTopic.text();
    assert(deadTopic.status === 200, `/study/.../not-a-real-topic/notes answered ${deadTopic.status}`, output);
    assert(
      /content="noindex[^"]*"/i.test(deadTopicHtml),
      "a dead study URL did not serve the noindex fallback",
      output,
    );

    // 3. Unknown URLs stay 404s, not a 200 SPA shell.
    const missing = await request("/definitely-not-a-route");
    assert(missing.status === 404, `/definitely-not-a-route answered ${missing.status}, expected 404`, output);

    // 3b. A missing file must never be cacheable. Pages' asset TTL is 4 hours and
    // the `/assets/(.*)` immutable rule is status-blind, so a 404 that carries a
    // max-age is stored by the browser and outlives the deploy that caused it.
    for (const [pathname, response] of [
      ["/definitely-not-a-route", missing],
      ["/assets/index-does-not-exist-000000.js", await request("/assets/index-does-not-exist-000000.js")],
    ]) {
      assert(
        (response.headers.get("cache-control") || "").includes("no-store"),
        `${pathname} is cacheable (${response.headers.get("cache-control")}); a browser would keep the 404`,
        output,
      );
    }

    // 4. Permanent redirects run before the asset lookup.
    for (const [from, to] of [
      ["/homework", "/quizzes"],
      ["/study/biology/igcse", "/study/biology/ol"],
      ["/study/biology/igcse/waves", "/study/biology/ol/waves"],
    ]) {
      const response = await request(from);
      assert(response.status === 301, `${from} answered ${response.status}, expected 301`, output);
      const location = response.headers.get("location");
      assert(
        location && new URL(location).pathname === to,
        `${from} redirected to ${location}, expected ${to}`,
        output,
      );
    }

    // 5. The exact Vercel headers are attached by the worker, not _headers.
    const home = await request("/");
    const headers = home.headers;
    for (const [name, expected] of [
      ["x-content-type-options", "nosniff"],
      ["referrer-policy", "strict-origin-when-cross-origin"],
      // DENY, not SAMEORIGIN: vercel.json and cloudflare/_worker.js both ship
      // DENY (with CSP frame-ancestors 'none'), and the parity check keeps them
      // equal. The old expectation here said SAMEORIGIN and failed against a
      // worker that was correctly stricter.
      ["x-frame-options", "DENY"],
      ["strict-transport-security", "max-age=31536000; includeSubDomains"],
      ["cross-origin-opener-policy", "same-origin-allow-popups"],
      ["access-control-allow-origin", "https://clutchmarks.study"],
      ["x-permitted-cross-domain-policies", "none"],
      ["cross-origin-resource-policy", "same-site"],
    ]) {
      assert(headers.get(name) === expected, `/ is missing ${name}: ${expected}`, output);
    }
    assert(
      (headers.get("content-security-policy") || "").includes("default-src 'self'"),
      "/ is missing the Content-Security-Policy",
      output,
    );
    assert(
      (headers.get("permissions-policy") || "").includes("camera=()"),
      "/ is missing the Permissions-Policy",
      output,
    );

    const auth = await request("/auth");
    assert(
      auth.headers.get("x-robots-tag") === "noindex, nofollow",
      "/auth is missing X-Robots-Tag: noindex, nofollow",
      output,
    );

    const assetResponse = await request(`/assets/${relative(resolve(dist, "assets"), asset)}`);
    assert(
      assetResponse.headers.get("cache-control") === "public, max-age=31536000, immutable",
      "hashed assets are missing the immutable Cache-Control",
      output,
    );

    const index = await request("/index.html");
    assert(index.headers.get("cache-control") === "no-cache", "/index.html is missing Cache-Control: no-cache", output);

    console.log(
      `cloudflare pages: asset-first fallback, redirects and headers verified (${studyPage}, ${fallback.status}, ${missing.status})`,
    );
  } finally {
    await stopServer(child);
  }
}

main().catch((error) => {
  console.error(error.message || error);
  if (error.log) console.error(error.log.trim());
  process.exit(1);
});
