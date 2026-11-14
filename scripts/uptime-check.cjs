#!/usr/bin/env node
// Synthetic uptime check for the two public routes that matter after a release:
// the download page and the sign-in page. It asserts the HTTP status, the
// rendered-page markers and the security headers that a broken deploy drops.
//
// The scheduled workflow turns a failure into a GitHub issue, so this script
// stays deliberately small and dependency-free. Run it with --self-test before
// trusting a green live run; the self-test proves both the pass and fail paths.
const http = require("node:http");
const assert = require("node:assert/strict");

const DEFAULT_BASE_URL = "https://clutchmarks.study";
const TIMEOUT_MS = 20_000;

const ROUTES = [
  {
    name: "downloads",
    path: "/downloads",
    markers: ['data-prerender-body="downloads"', "Clutch Marks apps"],
    headers: ["content-security-policy", "strict-transport-security"],
  },
  {
    name: "auth",
    path: "/auth",
    markers: ["Log In or Sign Up"],
    headers: ["content-security-policy", "strict-transport-security"],
  },
];

function normalizeBaseUrl(value) {
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`UPTIME_BASE_URL must use http(s), got ${url.protocol}`);
  }
  return url.origin;
}

function snippet(text, limit = 240) {
  return String(text || "").replace(/\s+/g, " ").trim().slice(-limit);
}

async function checkRoute(baseUrl, route, fetchImpl = fetch) {
  const url = `${baseUrl}${route.path}`;
  const startedAt = Date.now();
  try {
    const response = await fetchImpl(url, {
      redirect: "follow",
      headers: {
        "cache-control": "no-cache",
        "user-agent": "ClutchMarks-Uptime/1.0",
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const body = await response.text();
    const failures = [];

    if (response.status !== 200) failures.push(`HTTP ${response.status}`);

    const finalUrl = new URL(response.url || url);
    const finalPath = finalUrl.pathname.replace(/\/+$/, "") || "/";
    if (finalPath !== route.path) failures.push(`redirected to ${finalUrl.pathname}`);

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) {
      failures.push(`content-type is ${contentType || "(missing)"}`);
    }

    for (const header of route.headers) {
      if (!response.headers.get(header)) failures.push(`missing ${header}`);
    }
    for (const marker of route.markers) {
      if (!body.includes(marker)) failures.push(`missing marker ${JSON.stringify(marker)}`);
    }

    return {
      name: route.name,
      url,
      ok: failures.length === 0,
      status: response.status,
      elapsedMs: Date.now() - startedAt,
      failures,
      body: failures.length ? snippet(body) : undefined,
    };
  } catch (error) {
    const message =
      error && error.name === "TimeoutError"
        ? `timed out after ${TIMEOUT_MS} ms`
        : String((error && error.message) || error);
    return {
      name: route.name,
      url,
      ok: false,
      status: null,
      elapsedMs: Date.now() - startedAt,
      failures: [message],
    };
  }
}

async function checkAll(baseUrl, routes = ROUTES, fetchImpl = fetch) {
  return Promise.all(routes.map((route) => checkRoute(baseUrl, route, fetchImpl)));
}

function printResults(results) {
  for (const result of results) {
    const timing = `${result.elapsedMs} ms`;
    if (result.ok) {
      console.log(`PASS ${result.name.padEnd(10)} ${result.status} ${timing}`);
      continue;
    }
    console.log(`FAIL ${result.name.padEnd(10)} ${result.status || "---"} ${timing}`);
    for (const failure of result.failures) console.log(`  - ${failure}`);
    if (result.body) console.log(`  body: ${result.body}`);
  }
}

async function selfTest() {
  let authStatus = 200;
  let downloadsBody =
    '<html><body><h1>Clutch Marks apps</h1><main data-prerender-body="downloads">Downloads</main></body></html>';

  const server = http.createServer((request, response) => {
    const send = (status, body) => {
      response.writeHead(status, {
        "content-type": "text/html; charset=utf-8",
        "content-security-policy": "default-src 'self'",
        "strict-transport-security": "max-age=31536000",
      });
      response.end(body);
    };
    if (request.url === "/downloads") return send(200, downloadsBody);
    if (request.url === "/auth") {
      return send(authStatus, "<html><body><h1>Log In or Sign Up</h1></body></html>");
    }
    return send(404, "<html><body>not found</body></html>");
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const baseUrl = `http://127.0.0.1:${server.address().port}`;

    const passing = await checkAll(baseUrl);
    assert.equal(passing.filter((result) => result.ok).length, 2, JSON.stringify(passing));

    authStatus = 503;
    const serverError = await checkAll(baseUrl);
    assert.equal(serverError.find((result) => result.name === "auth").ok, false);
    assert.match(serverError.find((result) => result.name === "auth").failures.join(" "), /HTTP 503/);

    authStatus = 200;
    downloadsBody = "<html><body>maintenance</body></html>";
    const missingMarker = await checkAll(baseUrl);
    assert.equal(missingMarker.find((result) => result.name === "downloads").ok, false);
    assert.match(
      missingMarker.find((result) => result.name === "downloads").failures.join(" "),
      /missing marker/,
    );

    console.log("self-test: PASS (healthy response, HTTP error and missing marker all detected)");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

async function main() {
  if (process.argv.includes("--self-test")) {
    await selfTest();
    return;
  }

  const baseUrl = normalizeBaseUrl(process.env.UPTIME_BASE_URL || DEFAULT_BASE_URL);
  console.log(`Checking ${baseUrl}/downloads and ${baseUrl}/auth`);
  const results = await checkAll(baseUrl);
  printResults(results);
  if (results.some((result) => !result.ok)) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`uptime-check: ${String((error && error.message) || error)}`);
  process.exitCode = 1;
});
