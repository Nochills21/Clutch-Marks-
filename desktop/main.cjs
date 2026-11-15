// Clutch Marks — Windows shell (Electron main process).
//
// The renderer is the web app that already exists: `npm run build` writes
// `dist/`, and this process serves that directory over a registered `app://`
// scheme. A custom scheme rather than `file://` is load-bearing: the renderer
// needs a secure, standard origin for localStorage, history routing, `fetch`
// and Supabase auth, and `file://` provides none of them.
//
// Security posture, all of it asserted by scripts/verify-desktop.cjs:
//   * contextIsolation on, nodeIntegration off, sandbox on, webSecurity on;
//   * the preload exposes seven methods and nothing else;
//   * every non-app:// navigation is cancelled, and external URLs open in the
//     real browser only when their host is on the allowlist;
//   * `window.open` never creates a second renderer;
//   * every app:// response carries the same CSP the website sends, minus the
//     analytics and Google hosts the desktop app does not use;
//   * a CSP header is applied in the main process because a Vercel response
//     header cannot reach a bundled window.

const { app, BrowserWindow, dialog, ipcMain, protocol, screen, session, shell } = require("electron");
const fs = require("node:fs");
const path = require("node:path");

const IS_DEV = process.argv.includes("--dev");
const DEV_URL = process.env.CM_DEV_URL || "http://localhost:8080";
// `build.files` maps the repo's dist/ into the archive root, so a packaged app
// serves `app.asar/dist`; only a source run has the bundle one level above.
// CM_PACKAGED_PAYLOAD is a test-only escape for machines whose Application
// Control policy blocks the unsigned installer executable: it runs the same
// app.asar through Electron's signed binary. It never enables devtools.
const PACKAGED = app.isPackaged || process.env.CM_PACKAGED_PAYLOAD === "1";
const DIST = PACKAGED ? path.join(app.getAppPath(), "dist") : path.join(__dirname, "..", "dist");
const APP_SCHEME = "app";
const APP_HOST = "clutchmarks";
const APP_ORIGIN = `${APP_SCHEME}://${APP_HOST}`;
const TITLE_BAR_HEIGHT = 40;
const VERIFY = process.argv.includes("--verify");
const VERIFY_OUT = (process.argv.find((a) => a.startsWith("--verify-out=")) || "").split("=")[1];
const CAPTURE = (process.argv.find((a) => a.startsWith("--capture=")) || "").split("=")[1];
// Offline verification: two launches of the real app with every remote request
// refused, to prove the shell and its pages do not depend on the network.
const OFFLINE_VERIFY = process.argv.includes("--offline-verify");
const OFFLINE_OUT = (process.argv.find((a) => a.startsWith("--offline-verify-out=")) || "").split("=")[1];
const OFFLINE_SHOT = (process.argv.find((a) => a.startsWith("--offline-shot=")) || "").split("=")[1];
const VERIFY_PHASE = (process.argv.find((a) => a.startsWith("--verify-phase=")) || "").split("=")[1] || "1";
// Which route the window opens on. `/dashboard` is the normal entry: React Router
// has no `/index.html` route, so that URL rendered the 404 page as soon as the
// app mounted. Signed out, ApprovalGate sends the window to /auth instead. The
// capture script can still point it at a content page.
const START_ROUTE = process.env.CM_START_ROUTE || "/dashboard";

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  // No plausible.io and no accounts.google.com: the desktop app loads no
  // analytics and v1 has no in-window Google sign-in. A blocked request is the
  // desired outcome, not a bug.
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.pwnedpasswords.com",
  "frame-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://checkout.stripe.com",
].join("; ");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".wasm": "application/wasm",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".map": "application/json",
};

/** Hosts an external link may open in the system browser. */
const EXTERNAL_HOSTS = [
  "clutchmarks.study",
  "supabase.co",
  "stripe.com",
  "accounts.google.com",
  "google.com",
];

function isAllowedExternal(raw) {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return false;
    const host = url.hostname.toLowerCase();
    return EXTERNAL_HOSTS.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
  } catch {
    return false;
  }
}

function securityHeaders(extra) {
  return {
    "Content-Security-Policy": CSP,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    ...extra,
  };
}

// Must run before `app.whenReady()`. A non-standard scheme is treated as
// opaque and insecure otherwise, which breaks storage and fetch.
protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true },
  },
]);

function serveAppRequest(request) {
  const url = new URL(request.url);
  if (url.host !== APP_HOST) {
    return new Response("Not found", { status: 404, headers: securityHeaders() });
  }
  let pathname = decodeURIComponent(url.pathname);
  if (!pathname || pathname === "/") pathname = "/index.html";

  const root = path.resolve(DIST);
  const candidate = path.resolve(root, `.${pathname}`);
  if (candidate !== root && !candidate.startsWith(root + path.sep)) {
    return new Response("Forbidden", { status: 403, headers: securityHeaders() });
  }

  let file = candidate;
  let stat = null;
  try {
    stat = fs.statSync(file);
  } catch {
    stat = null;
  }
  // Extension-less paths are client routes: hand them the SPA document so the
  // router can answer, exactly as the Vercel rewrite does.
  if (!stat || stat.isDirectory() || !path.extname(file)) file = path.join(root, "index.html");

  let body;
  try {
    body = fs.readFileSync(file);
  } catch {
    return new Response("Not found", { status: 404, headers: securityHeaders() });
  }
  const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
  return new Response(body, {
    status: 200,
    headers: securityHeaders({
      "Content-Type": type,
      "Cache-Control": "no-store",
      "Cross-Origin-Resource-Policy": "same-origin",
    }),
  });
}

function windowStatePath() {
  return path.join(app.getPath("userData"), "window-state.json");
}

function readWindowState() {
  try {
    const parsed = JSON.parse(fs.readFileSync(windowStatePath(), "utf8"));
    if (typeof parsed.width !== "number" || typeof parsed.height !== "number") return null;
    // A saved position on a monitor that is no longer connected would open the
    // window off-screen; keep the size and let the OS place it.
    const onScreen = screen.getAllDisplays().some((display) => {
      const area = display.workArea;
      return (
        parsed.x >= area.x - 40 &&
        parsed.y >= area.y - 40 &&
        parsed.x < area.x + area.width - 120 &&
        parsed.y < area.y + area.height - 120
      );
    });
    return onScreen ? parsed : { width: parsed.width, height: parsed.height, maximized: !!parsed.maximized };
  } catch {
    return null;
  }
}

function saveWindowState(win) {
  if (!win || win.isDestroyed()) return;
  try {
    const bounds = win.getNormalBounds();
    fs.mkdirSync(path.dirname(windowStatePath()), { recursive: true });
    fs.writeFileSync(
      windowStatePath(),
      JSON.stringify({ ...bounds, maximized: win.isMaximized() }),
      "utf8",
    );
  } catch {
    // A failed state write must never block closing the window.
  }
}

function sendWindowState(win) {
  if (!win || win.isDestroyed()) return;
  win.webContents.send("desktop:window-state", win.isMaximized());
}

// Updates are a release-only feature. A source run has no app-update.yml, and
// verify/offline runs must never contact the update feed while measuring the
// shell. The check is deliberately after first paint: a slow GitHub response
// must not delay the window.
function setupAutoUpdate(win) {
  if (!PACKAGED || IS_DEV || VERIFY || OFFLINE_VERIFY || CAPTURE) return;
  // A package installed from the Microsoft Store updates through the Store, and
  // Store policy does not allow an app to replace itself outside it.
  if (process.windowsStore) return;

  let autoUpdater;
  try {
    ({ autoUpdater } = require("electron-updater"));
  } catch (error) {
    console.warn("update: updater unavailable", (error && error.message) || error);
    return;
  }

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = false;
  autoUpdater.allowDowngrade = false;
  autoUpdater.allowPrerelease = false;
  autoUpdater.on("error", (error) => {
    console.warn("update: check failed", (error && error.message) || error);
  });
  autoUpdater.on("update-downloaded", async (info) => {
    if (win.isDestroyed()) return;
    const { response } = await dialog.showMessageBox(win, {
      type: "info",
      buttons: ["Restart and update", "Later"],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
      title: "Clutch Marks update ready",
      message: `Version ${info.version} is ready to install.`,
      detail: "Restart now to finish updating. Your saved work will be waiting.",
    });
    if (response === 0) autoUpdater.quitAndInstall(false, true);
  });

  const timer = setTimeout(() => {
    autoUpdater.checkForUpdates().catch((error) => {
      console.warn("update: check failed", (error && error.message) || error);
    });
  }, 10_000);
  timer.unref?.();
}

function createWindow() {
  const saved = VERIFY ? null : readWindowState();
  const win = new BrowserWindow({
    width: saved?.width ?? 1280,
    height: saved?.height ?? 820,
    x: saved?.x,
    y: saved?.y,
    minWidth: 940,
    minHeight: 600,
    show: false,
    backgroundColor: "#0B0B0D",
    // Frameless with our own controls: the title bar is part of the design.
    // Known trade-off: Windows 11 Snap Layouts needs the native maximise
    // button, so hovering ours does not offer the snap grid.
    frame: false,
    title: "Clutch Marks",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      // The focus session's heartbeat runs from the renderer; a minimised or
      // background window must not have its timers frozen into silence.
      backgroundThrottling: false,
      devTools: !PACKAGED,
    },
  });

  if (saved?.maximized) win.maximize();

  win.once("ready-to-show", () => {
    // Shown even in verify mode: a hidden window has no document focus, and
    // :focus-visible — the thing the focus-ring check measures — only applies
    // to a focused document.
    win.show();
  });

  win.on("maximize", () => sendWindowState(win));
  win.on("unmaximize", () => sendWindowState(win));
  win.on("close", () => saveWindowState(win));

  // Nothing in the app may navigate the frame away from its own origin. An
  // external link opens in the browser the student actually has.
  win.webContents.on("will-navigate", (event, url) => {
    if (url.startsWith(APP_ORIGIN) || url.startsWith("devtools://")) return;
    event.preventDefault();
    if (isAllowedExternal(url)) void shell.openExternal(url);
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedExternal(url)) void shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-attach-webview", (event) => event.preventDefault());

  win.webContents.on("did-finish-load", () => {
    if (VERIFY) {
      runVerify(win).catch((error) => finishVerify({ error: String((error && error.message) || error) }));
    }
    if (OFFLINE_VERIFY) {
      runOfflineVerify(win).catch((error) => {
        const target = OFFLINE_OUT || path.join(__dirname, ".offline-verify.json");
        try {
          fs.writeFileSync(target, JSON.stringify({ error: String((error && error.message) || error) }, null, 2), "utf8");
        } catch {
          // Nothing left to do; the exit code still fails the run.
        }
        app.exit(1);
      });
    }
    if (CAPTURE) {
      // Let fonts settle and the first data paint arrive before grabbing pixels.
      delay(2500)
        .then(() => win.webContents.capturePage())
        .then((image) => {
          fs.writeFileSync(CAPTURE, image.toPNG());
          app.exit(0);
        })
        .catch((error) => {
          console.error("capture failed", error);
          app.exit(1);
        });
    }
  });

  if (IS_DEV) void win.loadURL(DEV_URL);
  else void win.loadURL(`${APP_ORIGIN}${START_ROUTE}`);

  setupAutoUpdate(win);
  return win;
}

// ---------------------------------------------------------------------------
// Capture mode: drive the real renderer and write what it found. The script
// `scripts/verify-desktop.cjs` spawns this, then prints gate lines from the JSON.

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(evaluate, timeoutMs = 20000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      if (await evaluate()) return true;
    } catch {
      // The document is mid-navigation; try again.
    }
    await delay(250);
  }
  return false;
}

function finishVerify(result) {
  const target = VERIFY_OUT || path.join(__dirname, ".verify.json");
  try {
    fs.writeFileSync(target, JSON.stringify(result, null, 2), "utf8");
  } catch (error) {
    console.error("could not write verify output", error);
  }
  app.exit(result && result.error ? 1 : 0);
}

async function runVerify(win) {
  const run = (code) => win.webContents.executeJavaScript(code, true);
  const result = { appVersion: app.getVersion(), origin: APP_ORIGIN };

  const ready = await waitFor(() => run(`!!document.querySelector('[data-desktop-shell]')`), 25000);
  result.shell = await run(`(() => ({
    ready: ${ready},
    shell: document.documentElement.getAttribute('data-shell'),
    rail: !!document.querySelector('[data-desktop-rail]'),
    dock: !!document.querySelector('[data-desktop-dock]'),
    titlebar: !!document.querySelector('[data-desktop-titlebar]'),
    url: location.href,
    heading: (document.querySelector('h1') || {}).textContent || ''
  }))()`);

  result.bridge = await run(`(() => {
    const bridge = window.clutchDesktop;
    const keys = bridge ? Object.keys(bridge).sort() : [];
    return {
      keys,
      hasRequire: typeof window.require !== 'undefined',
      hasProcess: typeof window.process !== 'undefined',
      hasIpcRenderer: !!(bridge && ('ipcRenderer' in bridge || 'send' in bridge)),
      globals: ['require', 'process', 'module', 'Buffer'].filter((name) => typeof window[name] !== 'undefined')
    };
  })()`);

  result.csp = await run(`(async () => {
    const doc = await fetch(location.href, { cache: 'no-store' });
    const docCsp = doc.headers.get('content-security-policy');
    // Read the asset URL from the document rather than from the resource
    // timeline: a bundled page may already have finished its script, and the
    // timeline is the first thing to be trimmed.
    const tag = document.querySelector('script[src*="/assets/"], link[rel="stylesheet"][href*="/assets/"]');
    const assetUrl = tag ? (tag.src || tag.href) : null;
    const assetCsp = assetUrl ? (await fetch(assetUrl, { cache: 'no-store' })).headers.get('content-security-policy') : null;
    return { document: docCsp, asset: assetCsp, assetUrl };
  })()`);

  const beforeNav = await run(`location.href`);
  await run(`(() => { try { location.href = 'https://example.com/'; } catch (e) {} return true; })()`);
  await delay(900);
  const afterNav = await run(`location.href`);
  result.navigation = { before: beforeNav, after: afterNav, blocked: beforeNav === afterNav };

  const windowsBefore = BrowserWindow.getAllWindows().length;
  result.popup = await run(`(() => {
    let handle = null;
    try { handle = window.open('https://example.com/', '_blank'); } catch (e) { handle = null; }
    return { returned: handle !== null, url: handle ? String(handle.location) : null };
  })()`);
  await delay(700);
  result.popup.windowsBefore = windowsBefore;
  result.popup.windowsAfter = BrowserWindow.getAllWindows().length;
  result.popup.denied = result.popup.windowsAfter === windowsBefore;

  result.routes = await run(`(() => {
    const hrefs = Array.from(document.querySelectorAll('[data-desktop-route]')).map((a) => a.getAttribute('href'));
    const critical = ['/dashboard','/subjects','/notes','/flashcards','/quizzes','/past-papers','/progress','/settings'];
    const known = new Set(hrefs);
    return {
      count: known.size,
      missing: critical.filter((href) => !hrefs.some((candidate) => candidate && candidate.startsWith(href))),
      sample: Array.from(known).slice(0, 12)
    };
  })()`);

  result.controls = await run(`(() => {
    const railButtons = Array.from(document.querySelectorAll('[data-desktop-rail] a, [data-desktop-rail] button'));
    const named = railButtons.filter((el) => (el.getAttribute('aria-label') || el.textContent || '').trim().length > 0).length;
    const windowButtons = Array.from(document.querySelectorAll('[data-desktop-window]'));
    const windowNamed = windowButtons.filter((el) => (el.getAttribute('aria-label') || '').trim().length > 0).length;
    return { rail: railButtons.length, named, windowButtons: windowButtons.length, windowNamed, focus: null };
  })()`);

  // Focus ring, measured the way a keyboard user would find it: send real Tab
  // presses and read the computed style of whatever the browser focused. A
  // programmatic .focus() call does not reliably match :focus-visible, so the
  // class name is never trusted as evidence.
  win.focus();
  win.webContents.focus();
  for (let attempt = 0; attempt < 8 && !result.controls.focus; attempt += 1) {
    win.webContents.sendInputEvent({ type: "keyDown", keyCode: "Tab" });
    win.webContents.sendInputEvent({ type: "keyUp", keyCode: "Tab" });
    await delay(140);
    const info = await run(`(() => {
      const el = document.activeElement;
      if (!el) return null;
      const inChrome = !!(el.closest && (el.closest('[data-desktop-titlebar]') || el.closest('[data-desktop-rail]')));
      const style = getComputedStyle(el);
      return {
        tag: el.tagName,
        label: el.getAttribute('aria-label'),
        inChrome,
        outlineWidth: style.outlineWidth,
        outlineStyle: style.outlineStyle,
        boxShadow: style.boxShadow
      };
    })()`);
    if (info && info.inChrome) result.controls.focus = info;
  }

  const bridgeRoundTrip = await run(`(async () => {
    if (!window.clutchDesktop) return { ok: false };
    const version = await window.clutchDesktop.version();
    const maximized = await window.clutchDesktop.isMaximized();
    return { ok: true, version, maximized };
  })()`);
  result.controls.bridgeRoundTrip = bridgeRoundTrip;

  result.windowState = win.isMaximized();
  finishVerify(result);
}

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Offline verification.
//
// Refusing every http(s)/ws request at the session level is the cut: it happens
// before DNS, so no remote host is contacted at all, while `app://` still serves
// the bundle. Chromium's own emulation flag is flipped afterwards so the app's
// offline UI is exercised as well as its network failures.

let blockedRemote = 0;
const blockedOrigins = new Set();

function cutRemoteNetwork() {
  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ["http://*/*", "https://*/*", "ws://*/*", "wss://*/*"] },
    (details, callback) => {
      blockedRemote += 1;
      try {
        blockedOrigins.add(new URL(details.url).origin);
      } catch {
        // A malformed URL is still refused.
      }
      callback({ cancel: true });
    },
  );
}

async function runOfflineVerify(win) {
  const run = (code) => win.webContents.executeJavaScript(code, true);
  const out = {
    phase: VERIFY_PHASE,
    packaged: PACKAGED,
    appVersion: app.getVersion(),
    origin: APP_ORIGIN,
  };

  const ready = await waitFor(() => run(`!!document.querySelector('[data-desktop-shell]')`), 30000);
  out.shell = await run(`(() => ({
    ready: ${ready},
    shell: document.documentElement.getAttribute('data-shell'),
    rail: !!document.querySelector('[data-desktop-rail]'),
    dock: !!document.querySelector('[data-desktop-dock]'),
    titlebar: !!document.querySelector('[data-desktop-titlebar]'),
    online: navigator.onLine,
    url: location.href
  }))()`);

  if (VERIFY_PHASE === "1") {
    // Positive control: this URL is allowed by the CSP's connect-src, so a
    // failure means the session cut refused it, not that policy blocked it.
    out.cutProbe = await run(
      `fetch('https://clutchmarks.supabase.co/auth/v1/health').then((r) => 'reached:' + r.status).catch(() => 'refused')`,
    );

    // Resource Timing does not record a custom scheme, so the evidence is the
    // document's own tags: every one must be app:// or data:, and re-fetching
    // one proves the scheme still serves it with the network cut.
    out.assets = await run(`(async () => {
      // Only tags that fetch and execute/render are assets. A preconnect or a
      // canonical link is a hint, not something the page loads, so it is
      // reported separately instead of failing the gate.
      const urls = Array.from(document.querySelectorAll(
        'script[src], link[rel="stylesheet"][href], link[rel="modulepreload"][href], link[rel="preload"][href], img[src], source[src]'
      )).map((el) => el.src || el.href).filter(Boolean);
      const isLocal = (u) => u.startsWith('app://') || u.startsWith('data:');
      const local = urls.filter(isLocal);
      const remote = urls.filter((u) => !isLocal(u));
      const hints = Array.from(document.querySelectorAll('link[href]'))
        .filter((el) => !/stylesheet|modulepreload|preload/.test(el.rel || ''))
        .map((el) => ({ rel: el.rel || '', url: el.href }));
      const first = local.find((u) => u.startsWith('app://') && u.includes('/assets/') && u.endsWith('.js'));
      let served = null;
      if (first) {
        try {
          const response = await fetch(first, { cache: 'no-store' });
          served = { status: response.status, type: response.headers.get('content-type') };
        } catch {
          served = { status: 0, type: null };
        }
      }
      return {
        protocol: location.protocol,
        tags: urls.length,
        local: local.length,
        remote: remote.slice(0, 5),
        hints: hints.slice(0, 8),
        scripts: document.scripts.length,
        stylesheets: document.styleSheets.length,
        served
      };
    })()`);
    out.network = { blocked: blockedRemote, origins: Array.from(blockedOrigins).slice(0, 6) };

    // The strongest local-asset test: the document is already in memory, and
    // /notes pulls a route chunk that has never been loaded by this launch.
    out.navigation = await run(`(async () => {
      const link = document.querySelector('[data-desktop-route="/notes"]');
      if (!link) return { ok: false, reason: 'rail link missing' };
      link.click();
      const started = Date.now();
      while (Date.now() - started < 9000 && !location.pathname.startsWith('/notes')) {
        await new Promise((r) => setTimeout(r, 100));
      }
      await new Promise((r) => setTimeout(r, 2500));
      const main = document.querySelector('main') || document.body;
      const text = (main.innerText || '').replace(/\\s+/g, ' ').trim();
      return {
        ok: location.pathname.startsWith('/notes'),
        path: location.pathname,
        shell: !!document.querySelector('[data-desktop-shell]'),
        dock: !!document.querySelector('[data-desktop-dock]'),
        textLength: text.length,
        text: text.slice(0, 240)
      };
    })()`);

    if (OFFLINE_SHOT) {
      try {
        const image = await win.webContents.capturePage();
        fs.writeFileSync(OFFLINE_SHOT, image.toPNG());
        out.screenshot = OFFLINE_SHOT;
      } catch {
        out.screenshot = null;
      }
    }

    try {
      await win.webContents.session.enableNetworkEmulation({ offline: true });
      out.networkEmulation = true;
    } catch {
      out.networkEmulation = false;
    }
    out.afterEmulation = await run(`(async () => {
      await new Promise((r) => setTimeout(r, 600));
      const dock = document.querySelector('[data-desktop-dock]');
      return { online: navigator.onLine, dockText: dock ? (dock.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 200) : null };
    })()`);

    // A shell-owned write made with no network: the window's own geometry.
    win.setBounds({ x: 80, y: 80, width: 1100, height: 700 });
    saveWindowState(win);
    out.writtenBounds = win.getBounds();
  } else {
    out.savedState = readWindowState();
    out.bounds = win.getBounds();
    out.localState = await run(`(() => ({
      accent: document.documentElement.getAttribute('data-accent'),
      marker: localStorage.getItem('cm.desktop-accent-init'),
      storedAccent: localStorage.getItem('clutch-marks-accent')
    }))()`);
  }

  const target = OFFLINE_OUT || path.join(__dirname, ".offline-verify.json");
  fs.writeFileSync(target, JSON.stringify(out, null, 2), "utf8");
  app.exit(0);
}

ipcMain.handle("desktop:window", (event, action) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return false;
  switch (action) {
    case "minimize":
      win.minimize();
      return true;
    case "maximize":
      if (win.isMaximized()) win.unmaximize();
      else win.maximize();
      return win.isMaximized();
    case "close":
      win.close();
      return true;
    case "isMaximized":
      return win.isMaximized();
    default:
      return false;
  }
});

ipcMain.handle("desktop:open-external", async (_event, url) => {
  if (!isAllowedExternal(url)) return false;
  await shell.openExternal(url);
  return true;
});

ipcMain.handle("desktop:version", () => app.getVersion());

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    const [win] = BrowserWindow.getAllWindows();
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(() => {
    protocol.handle(APP_SCHEME, serveAppRequest);
    if (OFFLINE_VERIFY) cutRemoteNetwork();
    // No permission is used by this app: the marker uploads a file the student
    // chooses, which needs no OS permission.
    session.defaultSession.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
    session.defaultSession.setPermissionCheckHandler(() => false);
    createWindow();
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
}
