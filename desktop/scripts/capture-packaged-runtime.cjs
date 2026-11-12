#!/usr/bin/env node
// Proves the packaged Electron app itself runs, not just the source window.
//
// It launches release/win-unpacked/Clutch Marks.exe with a temporary user-data
// directory and a loopback DevTools port, reloads once with error listeners in
// the document, captures the real DOM/screenshot/window state, then kills only
// that process tree. It never installs, signs, publishes or writes outside the
// workspace evidence directory and the OS temp profile it removes.
const { execFileSync, spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const net = require("node:net");
const os = require("node:os");
const path = require("node:path");
const puppeteer = require("puppeteer-core");

const desktopDir = path.join(__dirname, "..");
const root = path.join(desktopDir, "..");
const exe = path.join(desktopDir, "release", "win-unpacked", "Clutch Marks.exe");
const evidenceDir = path.join(desktopDir, "build", "evidence");
const screenshotPath = path.join(evidenceDir, "packaged-window.png");
const domPath = path.join(evidenceDir, "packaged-dom.html");
const jsonPath = path.join(evidenceDir, "packaged-runtime.json");
const textPath = path.join(evidenceDir, "packaged-runtime.txt");
const mainLogPath = path.join(evidenceDir, "packaged-main.log");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "clutch-packaged-"));
fs.mkdirSync(evidenceDir, { recursive: true });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function fail(message) {
  throw new Error(message);
}

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForDebugger(port, child, timeoutMs = 45_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (child.exitCode !== null) return null;
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`, { cache: "no-store" });
      if (response.ok) return await response.json();
    } catch {
      // The app is still starting.
    }
    await delay(250);
  }
  return null;
}

function windowInfo(pid) {
  const script = [
    `$p = Get-Process -Id ${pid} -ErrorAction SilentlyContinue;`,
    "if (-not $p) { '{\"missing\":true}'; exit 0 }",
    "$o = [pscustomobject]@{ Id = $p.Id; MainWindowHandle = $p.MainWindowHandle; MainWindowTitle = $p.MainWindowTitle; Responding = $p.Responding; Path = $p.Path };",
    "$o | ConvertTo-Json -Compress",
  ].join(" ");
  try {
    const raw = execFileSync("powershell.exe", ["-NoProfile", "-Command", script], {
      encoding: "utf8",
      timeout: 10_000,
      windowsHide: true,
    }).trim();
    return raw ? JSON.parse(raw) : { error: "empty PowerShell output" };
  } catch (error) {
    return { error: String((error && error.message) || error) };
  }
}

function stopChild(child) {
  if (!child || child.exitCode !== null) return;
  try {
    child.kill();
  } catch {
    // The taskkill below is the Windows backstop for the exact PID tree.
  }
  if (process.platform === "win32") {
    try {
      spawnSync("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
        windowsHide: true,
        timeout: 10_000,
      });
    } catch {
      // Best effort; the child is already being killed.
    }
  }
}

function writeEvidence(result) {
  const lines = [
    `packaged runtime: ${result.ok ? "PASS" : "FAIL"}`,
    `error: ${result.error || "none"}`,
    `profile: ${profile} (temporary)`,
    `window: ${JSON.stringify(result.window)}`,
    `route: ${result.dom && result.dom.url}`,
    `document: ${result.dom && result.dom.title}`,
    `heading: ${result.dom && result.dom.heading}`,
    `shell: ${result.dom && result.dom.shell} rail=${result.dom && result.dom.rail} dock=${result.dom && result.dom.dock} titlebar=${result.dom && result.dom.titlebar}`,
    `glass: ${result.dom && result.dom.glassCount} surfaces, ${result.dom && result.dom.blurredGlassCount} with a blur`,
    `uncaught-renderer: ${result.rendererErrors ? result.rendererErrors.length : "unknown"}`,
    `uncaught-main: ${result.mainUncaught ? result.mainUncaught.length : "unknown"}`,
    `console-errors: ${result.consoleErrors ? result.consoleErrors.length : "unknown"}`,
    `screenshot: ${result.screenshot || "not captured"}`,
    `dom: ${result.domFile || "not captured"}`,
  ];
  fs.writeFileSync(jsonPath, JSON.stringify(result, null, 2), "utf8");
  fs.writeFileSync(textPath, `${lines.join("\n")}\n`, "utf8");
  console.log(lines.join("\n"));
}

(async () => {
  if (!fs.existsSync(exe)) fail(`missing packaged executable: ${exe}`);
  const port = await freePort();
  let child = null;
  let browser = null;
  let stdout = "";
  let stderr = "";
  const consoleMessages = [];
  const pageErrors = [];
  const failedRequests = [];
  let result = {
    ok: false,
    packaged: true,
    exe,
    profileTemporary: true,
    port,
    window: null,
    dom: null,
    rendererErrors: [],
    mainUncaught: [],
    consoleErrors: [],
    consoleMessages,
    failedRequests,
    screenshot: null,
    domFile: null,
  };

  try {
    child = spawn(
      exe,
      [
        `--user-data-dir=${profile}`,
        `--remote-debugging-port=${port}`,
        "--disable-background-networking",
        "--no-first-run",
      ],
      {
        cwd: desktopDir,
        env: {
          ...process.env,
          CM_START_ROUTE: "/auth",
          ELECTRON_DISABLE_SECURITY_WARNINGS: "1",
        },
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: false,
      },
    );
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", (error) => {
      stderr += `\nspawn error: ${error.message}\n`;
    });

    const version = await waitForDebugger(port, child);
    if (!version) {
      result.window = windowInfo(child.pid);
      result.mainLog = stdout + stderr;
      fs.writeFileSync(mainLogPath, stdout + stderr, "utf8");
      fail(
        child.exitCode !== null
          ? `packaged process exited ${child.exitCode} before the DevTools endpoint`
          : "packaged process did not expose a DevTools endpoint",
      );
    }

    browser = await puppeteer.connect({
      browserURL: `http://127.0.0.1:${port}`,
      defaultViewport: null,
    });
    const pages = await browser.pages();
    const page = pages.find((candidate) => candidate.url().startsWith("app://clutchmarks"));
    if (!page) fail(`no app://clutchmarks page; saw ${pages.map((p) => p.url()).join(", ")}`);

    page.on("console", (message) => {
      const entry = {
        type: message.type(),
        text: message.text(),
        location: message.location(),
      };
      consoleMessages.push(entry);
      if (entry.type === "error") result.consoleErrors.push(entry);
    });
    page.on("pageerror", (error) => {
      const entry = { message: String(error && error.message), stack: String((error && error.stack) || "") };
      pageErrors.push(entry);
      result.rendererErrors.push(entry);
    });
    page.on("requestfailed", (request) => {
      if (failedRequests.length < 30) failedRequests.push({ url: request.url(), error: request.failure()?.errorText });
    });

    // Install listeners before a real reload, so an exception during boot is
    // captured rather than inferred from a DOM that happens to look correct.
    await page.evaluateOnNewDocument(() => {
      const state = (window.__cmPackagedEvidence = { errors: [], rejections: [] });
      window.addEventListener("error", (event) => {
        state.errors.push({
          message: String(event.message || "window error"),
          filename: String(event.filename || ""),
          lineno: Number(event.lineno || 0),
        });
      });
      window.addEventListener("unhandledrejection", (event) => {
        state.rejections.push(String((event.reason && (event.reason.stack || event.reason.message)) || event.reason));
      });
    });
    await page.reload({ waitUntil: "domcontentloaded", timeout: 30_000 });
    await page.waitForSelector("[data-desktop-shell]", { timeout: 30_000 });
    await delay(1_500);

    const dom = await page.evaluate(() => {
      const text = (node) => (node && node.textContent ? node.textContent.replace(/\s+/g, " ").trim() : "");
      const surfaces = Array.from(
        document.querySelectorAll(".glass-card, [class*='backdrop-blur'], [data-desktop-titlebar], [data-desktop-rail], [data-desktop-dock]"),
      ).slice(0, 20);
      const glass = surfaces.map((element) => {
        const style = getComputedStyle(element);
        return {
          tag: element.tagName,
          className: String(element.className || "").slice(0, 160),
          backdropFilter: style.backdropFilter,
          backgroundColor: style.backgroundColor,
          borderColor: style.borderColor,
          ariaLabel: element.getAttribute("aria-label"),
          text: text(element).slice(0, 120),
        };
      });
      const injected = window.__cmPackagedEvidence || { errors: [], rejections: [] };
      return {
        title: document.title,
        url: location.href,
        pathname: location.pathname,
        readyState: document.readyState,
        shell: !!document.querySelector("[data-desktop-shell]"),
        rail: !!document.querySelector("[data-desktop-rail]"),
        dock: !!document.querySelector("[data-desktop-dock]"),
        titlebar: !!document.querySelector("[data-desktop-titlebar]"),
        heading: text(document.querySelector("h1")),
        titlebarText: text(document.querySelector("[data-desktop-titlebar]")),
        bodyText: text(document.body).slice(0, 2_500),
        brand: {
          titleHasBrand: /Clutch Marks/i.test(document.title),
          bodyHasBrand: /Clutch Marks/i.test(document.body.innerText || ""),
          titlebarHasBrand: /Clutch Marks/i.test(text(document.querySelector("[data-desktop-titlebar]"))),
        },
        glassCount: glass.length,
        blurredGlassCount: glass.filter((surface) => surface.backdropFilter && surface.backdropFilter !== "none").length,
        glass,
        cards: document.querySelectorAll(".glass-card").length,
        viewport: {
          innerWidth: window.innerWidth,
          innerHeight: window.innerHeight,
          devicePixelRatio: window.devicePixelRatio,
          visibilityState: document.visibilityState,
        },
        injectedErrors: injected.errors,
        injectedRejections: injected.rejections,
      };
    });

    result.window = windowInfo(child.pid);
    const html = await page.content();
    fs.writeFileSync(domPath, html, "utf8");
    result.domFile = domPath;
    result.dom = dom;
    result.rendererErrors.push(...dom.injectedErrors);
    result.rendererErrors.push(...dom.injectedRejections.map((message) => ({ message, stack: "" })));
    result.mainUncaught = (stdout + stderr)
      .split(/\r?\n/)
      .filter((line) =>
        /Uncaught Exception|uncaughtException|A JavaScript error occurred in the main process|render-process-gone|child-process-gone|FATAL/i.test(
          line,
        ),
      );
    result.mainLog = stdout + stderr;
    fs.writeFileSync(mainLogPath, stdout + stderr, "utf8");

    try {
      await page.screenshot({ path: screenshotPath, fullPage: true });
      result.screenshot = screenshotPath;
    } catch (error) {
      result.screenshotError = String((error && error.message) || error);
    }

    const visible =
      result.window &&
      typeof result.window.MainWindowHandle === "number" &&
      result.window.MainWindowHandle !== 0 &&
      /Clutch Marks/i.test(result.window.MainWindowTitle || "");
    const brand =
      dom.brand.titleHasBrand || dom.brand.titlebarHasBrand || dom.brand.bodyHasBrand;
    const glass = dom.blurredGlassCount > 0 && dom.glassCount > 0;
    const errors = result.rendererErrors.length + result.mainUncaught.length;
    result.ok = Boolean(visible && dom.shell && dom.rail && dom.dock && dom.titlebar && brand && glass && errors === 0);
    if (!result.ok) {
      result.error = [
        !visible && "OS window is not visible/titled Clutch Marks",
        !brand && "brand text missing",
        !glass && "no blurred glass surface was rendered",
        errors > 0 && `${errors} uncaught error(s) captured`,
      ]
        .filter(Boolean)
        .join("; ");
    }
    writeEvidence(result);
  } catch (error) {
    result.error = String((error && error.message) || error);
    result.window = result.window || (child ? windowInfo(child.pid) : null);
    result.mainLog = stdout + stderr;
    fs.writeFileSync(mainLogPath, stdout + stderr, "utf8");
    writeEvidence(result);
  } finally {
    try {
      if (browser) browser.disconnect();
    } catch {
      // The browser may already be gone.
    }
    stopChild(child);
    await delay(1_000);
    try {
      fs.rmSync(profile, { recursive: true, force: true });
    } catch {
      // A locked Chromium file is left for the OS temp cleaner; no source or
      // user data is in it.
    }
  }

  process.exit(result.ok ? 0 : 1);
})().catch((error) => {
  console.error(`packaged runtime: FAIL — ${error && error.message}`);
  process.exit(1);
});
