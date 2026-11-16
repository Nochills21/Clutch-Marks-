#!/usr/bin/env node
/**
 * Google sign-in verification for the Android app.
 *
 * Two jobs:
 *
 *   --self-test   Proves the plumbing without a Google account: launches the
 *                 app, hands MainActivity a real `study.clutchmarks.app://…`
 *                 VIEW intent with a bogus code, and asserts that the web app
 *                 picked it up and called GoTrue (a Supabase error, not "That
 *                 link is not a sign-in link"). Runs on the emulator.
 *
 *   (default)     Drives the real handshake on a physical phone. It installs the
 *                 APK, waits while the owner taps Continue with Google and
 *                 completes consent in Chrome, then asserts the deep-link return
 *                 produced a session whose provider is google and that the app
 *                 landed on /dashboard. Captures screenshots + logcat as
 *                 evidence. It never asks for a password and never reads one.
 *
 * Usage:
 *   node mobile/scripts/verify-google-signin.cjs --apk <apk> [--wait 240]
 *   node mobile/scripts/verify-google-signin.cjs --self-test --allow-emulator
 *   node mobile/scripts/verify-google-signin.cjs --preflight
 *
 * The runbook and the failure matrix live in docs/android-google-signin.md.
 */
"use strict";

const { execFileSync } = require("child_process");
const fs = require("fs");
const http = require("http");
const path = require("path");
const readline = require("readline");
const WebSocket = require("ws");

const ROOT = path.resolve(__dirname, "../..");
const ADB = process.env.ADB || path.join(ROOT, "mobile/.toolchain/android-sdk/platform-tools/adb.exe");
const PKG = "study.clutchmarks.app";
const ACTIVITY = `${PKG}/.MainActivity`;
const REDIRECT = "study.clutchmarks.app://auth-callback";
const ERROR_KEY = "cm-native-auth-error";
const OUT_ROOT = path.join(ROOT, "mobile/.toolchain/google-signin");

const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
const valueOf = (flag, fallback) => {
  const at = args.indexOf(flag);
  return at >= 0 && args[at + 1] ? args[at + 1] : fallback;
};
const SELF_TEST = has("--self-test");
const PREFLIGHT = has("--preflight");
const ALLOW_EMULATOR = has("--allow-emulator") || SELF_TEST;
const WAIT_SECONDS = Number(valueOf("--wait", "240"));

function adb(list, options = {}) {
  return execFileSync(ADB, list, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, ...options });
}
function adbSoft(list) {
  try {
    return adb(list).trim();
  } catch {
    return "";
  }
}

function devices() {
  return adbSoft(["devices", "-l"])
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(/\s+/);
      return { serial: parts[0], state: parts[1] || "", detail: line };
    });
}

function pickApk() {
  const explicit = valueOf("--apk", null);
  if (explicit) return path.resolve(ROOT, explicit);
  const testApk = path.join(ROOT, "mobile/.toolchain/clutchmarks-authtest-debug.apk");
  if (fs.existsSync(testApk)) return testApk;
  const dir = path.join(ROOT, "mobile/artifacts");
  if (!fs.existsSync(dir)) return null;
  const apks = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".apk"))
    .map((name) => path.join(dir, name))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return apks[0] || null;
}

function httpJson(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(body));
          } catch (error) {
            reject(error);
          }
        });
      })
      .on("error", reject);
  });
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  ws.on("message", (raw) => {
    const message = JSON.parse(raw);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  });
  const send = (method, params) =>
    new Promise((resolve) => {
      const myId = ++id;
      pending.set(myId, resolve);
      ws.send(JSON.stringify({ id: myId, method, params }));
    });
  const ready = new Promise((resolve) => ws.on("open", resolve));
  return { send, ready, close: () => ws.close() };
}

const PAGE_STATE = `(() => {
  const decode = (token) => {
    try {
      const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(atob(part + "===".slice((part.length + 3) % 4)));
    } catch (e) { return null; }
  };
  let session = null;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!/-auth-token$/.test(key)) continue;
    try {
      const raw = JSON.parse(localStorage.getItem(key));
      const token = raw.access_token || (raw.currentSession && raw.currentSession.access_token);
      const payload = token ? decode(token) : null;
      if (payload) session = { email: payload.email || null, provider: (payload.app_metadata || {}).provider || null, exp: payload.exp || null };
    } catch (e) { /* ignore a corrupt entry */ }
  }
  return JSON.stringify({
    url: location.href,
    path: location.pathname,
    hasSession: Boolean(session),
    session,
    nativeError: sessionStorage.getItem("${ERROR_KEY}"),
    maintenance: /under maintenance/i.test(document.body.innerText || ""),
    text: (document.body.innerText || "").replace(/\\s+/g, " ").slice(0, 180),
  });
})()`;

async function readState(cdp) {
  const result = await cdp.send("Runtime.evaluate", { expression: PAGE_STATE, returnByValue: true });
  const raw = result.result?.result?.value;
  try {
    return JSON.parse(raw);
  } catch {
    return { url: "", path: "", hasSession: false, session: null, nativeError: null, maintenance: false, text: "" };
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitFor(fn, timeoutMs, intervalMs = 700) {
  const started = Date.now();
  let last = null;
  while (Date.now() - started < timeoutMs) {
    last = await fn();
    if (last) return last;
    await sleep(intervalMs);
  }
  return last;
}

function evidenceDir() {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const dir = path.join(OUT_ROOT, stamp);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function screenshot(device, file) {
  try {
    const png = execFileSync(ADB, ["-s", device, "exec-out", "screencap", "-p"], {
      maxBuffer: 48 * 1024 * 1024,
    });
    fs.writeFileSync(file, png);
    return true;
  } catch {
    return false;
  }
}

function saveEvidence(dir, name, contents) {
  fs.writeFileSync(path.join(dir, name), contents);
}

function logcatSlice() {
  try {
    const all = adb(["logcat", "-d", "-v", "brief"]);
    const kept = all
      .split(/\r?\n/)
      .filter((line) => /auth-callback|study\.clutchmarks\.app|chromium|GoTrue/i.test(line));
    return kept.slice(-200).join("\n");
  } catch {
    return "(logcat unavailable)";
  }
}

function deviceFacts(device) {
  const prop = (name) => adbSoft(["-s", device, "shell", "getprop", name]);
  const version = adbSoft(["-s", device, "shell", "dumpsys", "package", PKG]).match(/versionName=([^\s]+)/);
  const chrome = adbSoft(["-s", device, "shell", "dumpsys", "package", "com.android.chrome"]).match(
    /versionName=([^\s]+)/,
  );
  return {
    model: prop("ro.product.model"),
    android: prop("ro.build.version.release"),
    sdk: prop("ro.build.version.sdk"),
    app: version ? version[1] : "unknown",
    chrome: chrome ? chrome[1] : "not installed",
    serial: device,
  };
}

async function launch(device) {
  adb(["-s", device, "shell", "am", "force-stop", PKG]);
  adb(["-s", device, "shell", "am", "start", "-W", "-n", ACTIVITY]);
  const pid = await waitFor(() => adbSoft(["-s", device, "shell", "pidof", PKG]), 15000);
  if (!pid) throw new Error("the app did not start (no pid)");
  adb(["-s", device, "forward", "--remove-all"]);
  adb(["-s", device, "forward", "tcp:9222", `localabstract:webview_devtools_remote_${pid}`]);
  const target = await waitFor(
    async () => {
      try {
        const list = await httpJson("http://127.0.0.1:9222/json");
        return list.find((entry) => entry.type === "page" && entry.webSocketDebuggerUrl) || null;
      } catch {
        return null;
      }
    },
    20000,
  );
  if (!target) throw new Error("the app WebView never exposed a devtools target");
  const cdp = connect(target.webSocketDebuggerUrl);
  await cdp.ready;
  await cdp.send("Page.enable", {});
  return { pid, cdp };
}

async function goToAuth(cdp) {
  const state = await readState(cdp);
  if (state.path !== "/auth") {
    await cdp.send("Runtime.evaluate", { expression: 'location.assign("/auth")' });
    await sleep(3500);
  }
}

async function selfTest(device, dir, facts) {
  const { cdp } = await launch(device);
  try {
    await goToAuth(cdp);
    const before = await readState(cdp);
    if (before.maintenance) {
      throw new Error(
        "the app is showing the maintenance page; install a build with MAINTENANCE_MODE=false (see the runbook)",
      );
    }
    screenshot(device, path.join(dir, "1-before-deeplink.png"));

    const bogus = `${REDIRECT}?code=self-test-invalid-code`;
    adb(["-s", device, "shell", "am", "start", "-W", "-a", "android.intent.action.VIEW", "-d", bogus, ACTIVITY]);

    const after = await waitFor(
      async () => {
        const state = await readState(cdp);
        return state.nativeError ? state : null;
      },
      30000,
    );

    screenshot(device, path.join(dir, "2-after-deeplink.png"));
    saveEvidence(dir, "logcat.txt", logcatSlice());

    const report = [
      "Clutch Marks — Google sign-in self-test (no Google account)",
      `when: ${new Date().toISOString()}`,
      `device: ${facts.model} (Android ${facts.android}, SDK ${facts.sdk}, serial ${facts.serial})`,
      `app: ${facts.app}`,
      `sent: ${bogus}`,
      `landed: ${after ? after.url : "(no state)"}`,
      `native error: ${after ? after.nativeError : "(none)"}`,
      "",
    ].join("\n");

    if (!after) {
      saveEvidence(dir, "report.txt", report + "RESULT: FAIL — the app did not surface an exchange error within 30 s.\n");
      console.log(report);
      console.log("google-signin: FAIL — deep link was not processed");
      return 1;
    }
    if (/not a sign-in link/i.test(after.nativeError || "")) {
      saveEvidence(
        dir,
        "report.txt",
        report + "RESULT: FAIL — MainActivity delivered the URL but the parser rejected it.\n",
      );
      console.log(report);
      console.log("google-signin: FAIL — parser rejected a valid redirect shape");
      return 1;
    }

    saveEvidence(
      dir,
      "report.txt",
      report +
        "RESULT: PASS — the deep link reached the WebView and the code was handed to GoTrue.\n" +
        "The error above is expected: the code is deliberately bogus. A real consent produces a code GoTrue accepts.\n",
    );
    console.log(report);
    console.log(`google-signin: PASS (self-test) — deep link delivered and exchanged; evidence in ${dir}`);
    return 0;
  } finally {
    cdp.close();
  }
}

async function realDevice(device, dir, facts) {
  const { cdp } = await launch(device);
  try {
    await goToAuth(cdp);
    const before = await readState(cdp);
    if (before.maintenance) {
      throw new Error(
        "the app is showing the maintenance page; build with MAINTENANCE_MODE=false (see docs/android-google-signin.md)",
      );
    }
    if (before.hasSession) {
      throw new Error(
        `already signed in as ${before.session?.email || "a user"}; sign out first so the session this test reads is the one Google created`,
      );
    }
    screenshot(device, path.join(dir, "1-auth-before.png"));

    console.log("");
    console.log("On the phone now:");
    console.log("  1. Tap “Continue with Google” (it opens Chrome).");
    console.log("  2. Choose the Google account and complete consent.");
    console.log("  3. Chrome returns to study.clutchmarks.app://auth-callback and the app reopens.");
    console.log("");
    console.log(`Waiting up to ${WAIT_SECONDS}s for the return…`);

    if (process.stdin.isTTY && !has("--no-prompt")) {
      console.log("Press Enter once you are back in the app (or just wait).");
      await new Promise((resolve) => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        const timer = setTimeout(() => {
          rl.close();
          resolve();
        }, 15000);
        rl.question("", () => {
          clearTimeout(timer);
          rl.close();
          resolve();
        });
      });
    }

    const landed = await waitFor(
      async () => {
        const state = await readState(cdp);
        if (state.path.startsWith("/dashboard") && state.hasSession) return state;
        return null;
      },
      WAIT_SECONDS * 1000,
    );

    screenshot(device, path.join(dir, "2-after-consent.png"));
    saveEvidence(dir, "logcat.txt", logcatSlice());

    const summary = landed
      ? [
          `landed: ${landed.url}`,
          `session: ${landed.session?.email || "(email missing)"} via ${landed.session?.provider || "(provider missing)"}`,
        ].join("\n")
      : `landed: ${(await readState(cdp)).url} (no session)`;

    const report = [
      "Clutch Marks — Google sign-in on a real Android phone",
      `when: ${new Date().toISOString()}`,
      `device: ${facts.model} (Android ${facts.android}, SDK ${facts.sdk}, serial ${facts.serial})`,
      `chrome: ${facts.chrome}`,
      `app: ${facts.app}`,
      summary,
      "",
    ].join("\n");

    if (!landed) {
      saveEvidence(dir, "report.txt", report + "RESULT: FAIL — no signed-in /dashboard within the wait window.\n");
      console.log(report);
      console.log("google-signin: FAIL — see docs/android-google-signin.md §Failure matrix");
      return 1;
    }
    if (landed.session?.provider !== "google") {
      saveEvidence(
        dir,
        "report.txt",
        report + "RESULT: FAIL — a session exists but its provider is not google.\n",
      );
      console.log(report);
      console.log("google-signin: FAIL — the session was not created by Google");
      return 1;
    }

    saveEvidence(dir, "report.txt", report + "RESULT: PASS — consent → deep link → PKCE exchange → /dashboard.\n");
    console.log(report);
    console.log(`google-signin: PASS — provider=google, /dashboard; evidence in ${dir}`);
    return 0;
  } finally {
    cdp.close();
  }
}

async function main() {
  if (!fs.existsSync(ADB)) {
    console.error(`google-signin: adb not found at ${ADB}`);
    return 2;
  }
  const attached = devices().filter((entry) => entry.state === "device");
  if (PREFLIGHT) {
    console.log(JSON.stringify({ adb: ADB, apk: pickApk(), devices: attached }, null, 2));
    return attached.length ? 0 : 2;
  }
  if (!attached.length) {
    console.error("google-signin: no device attached. Connect the phone with USB debugging on (see the runbook).");
    return 2;
  }
  const physical = attached.filter((entry) => !entry.serial.startsWith("emulator-"));
  const device = (physical[0] || attached[0]).serial;
  if (!physical.length && !ALLOW_EMULATOR) {
    console.error(
      "google-signin: only an emulator is attached, and a real Google consent needs a phone with Chrome.\n" +
        "Use --self-test for the plumbing, or attach the phone.",
    );
    return 2;
  }

  const apk = pickApk();
  if (!apk || !fs.existsSync(apk)) {
    console.error("google-signin: no APK found; build one or pass --apk <path>");
    return 2;
  }
  console.log(`google-signin: device ${device}`);
  console.log(`google-signin: apk ${path.relative(ROOT, apk)}`);
  try {
    adb(["-s", device, "install", "-r", apk]);
  } catch (error) {
    const detail = String(error.stderr || error.message).trim();
    console.error(`google-signin: install failed — ${detail}`);
    return 2;
  }

  const dir = evidenceDir();
  const facts = deviceFacts(device);
  try {
    return SELF_TEST ? await selfTest(device, dir, facts) : await realDevice(device, dir, facts);
  } catch (error) {
    saveEvidence(dir, "logcat.txt", logcatSlice());
    saveEvidence(dir, "report.txt", `RESULT: FAIL — ${error.message}\n`);
    console.error(`google-signin: FAIL — ${error.message}`);
    console.error(`google-signin: evidence in ${dir}`);
    return 1;
  } finally {
    try {
      adb(["-s", device, "forward", "--remove-all"]);
    } catch {
      /* the phone may have been unplugged mid-run */
    }
  }
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error) => {
    console.error(`google-signin: ${error.stack || error.message}`);
    process.exitCode = 1;
  });
