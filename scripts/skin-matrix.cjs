#!/usr/bin/env node
/**
 * Skin matrix — render every shell in both skins, in both modes, at two widths.
 *
 * Why this exists
 * ---------------
 * Adding a second skin turns the visual QA surface from 5 screens into 20, and a
 * skin bug is invisible to every other check in the repo: tsc, vitest, the
 * route-health sweep and `npm run build` all pass on a page whose headings are
 * the wrong colour in one combination. 40 captures plus an overflow probe is the
 * cheapest way to make "did I break one of the four states" a fact rather than
 * an opinion.
 *
 * It drives the BUILT app (`vite preview`), not the dev server: HMR holds a
 * websocket open, which makes the load event unreliable, and the build is what
 * ships.
 *
 * The two axes are set through localStorage before the first paint each group,
 * which is the same path public/theme-boot.js reads — so this also exercises the
 * boot script rather than bypassing it by setting attributes directly.
 *
 * Usage
 * -----
 *   npx vite preview --port 4173 &
 *   node scripts/skin-matrix.cjs
 *   node scripts/skin-matrix.cjs --base http://localhost:4173 --out screenshots/skin-matrix
 *   node scripts/skin-matrix.cjs --only studio        # one skin
 *
 * Exit codes: 0 all rules pass, 1 a check failed, 2 the harness could not run
 * (missing browser, server not answering). A 2 is never a pass.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");

// One route per shell, not per page: the five shells are what pages inherit, so
// a shell that is correct in four states is correct for every page inside it.
const ROUTES = [
  { shell: "marketing", path: "/" },
  { shell: "subjects", path: "/subjects" },
  { shell: "archive", path: "/past-papers" },
  { shell: "lab", path: "/pseudocode" },
  { shell: "pricing", path: "/pricing" },
];

const SKINS = ["classic", "studio"];
const MODES = ["light", "dark"];
const WIDTHS = [390, 1440];
/** Overflow is checked narrower than any capture: 360px is the floor DESIGN.md promises. */
const OVERFLOW_WIDTH = 360;

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) continue;
    const key = arg.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith("--")) {
      out[key] = next;
      i += 1;
    } else {
      out[key] = true;
    }
  }
  return out;
}

/** The installed browser, never a downloaded one (same rule as route-health). */
function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.PUPPETEER_EXECUTABLE_PATH,
    path.join(process.env["LOCALAPPDATA"] || "", "Google/Chrome/Application/chrome.exe"),
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  return candidates.find((p) => {
    try {
      return fs.existsSync(p);
    } catch {
      return false;
    }
  });
}

async function reachable(url) {
  try {
    const res = await fetch(url, { redirect: "follow" });
    return res.ok || res.status === 404;
  } catch {
    return false;
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const base = (args.base || "http://localhost:4173").replace(/\/$/, "");
  const outDir = path.isAbsolute(args.out || "")
    ? args.out
    : path.join(ROOT, args.out || path.join("screenshots", "skin-matrix"));
  const skins = args.only ? SKINS.filter((s) => s === args.only) : SKINS;

  const executablePath = args.chrome || findChrome();
  if (!executablePath) {
    console.error(
      "skin-matrix: no Chrome/Edge found. Set CHROME_PATH to an installed browser.\n" +
        "This harness never downloads one.",
    );
    process.exit(2);
  }

  if (!(await reachable(base))) {
    console.error(
      `skin-matrix: ${base} is not answering. Build first (npm run build) and serve the\n` +
        `built app: npx vite preview --port 4173`,
    );
    process.exit(2);
  }

  const puppeteer = require("puppeteer-core");
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
  });

  const shots = [];
  const overflows = [];
  const failures = [];

  try {
    const page = await browser.newPage();

    for (const skin of skins) {
      for (const mode of MODES) {
        // Seed once per group on the real origin, then every navigation in the
        // group inherits it — 4 groups instead of 40 storage writes.
        await page.setViewport({ width: WIDTHS[1], height: 900, deviceScaleFactor: 1 });
        await page.goto(`${base}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.evaluate(
          (s, m) => {
            localStorage.setItem("cm.skin", s);
            localStorage.setItem("theme", m);
          },
          skin,
          mode,
        );

        for (const route of ROUTES) {
          for (const width of WIDTHS) {
            await page.setViewport({ width, height: width < 700 ? 844 : 900, deviceScaleFactor: 1 });
            await page.goto(`${base}${route.path}`, { waitUntil: "networkidle2", timeout: 45000 });

            // The boot script's job: the attribute must already be right before
            // React mounts. Reading it here is the negative check that the skin
            // did not come from a post-hydration effect.
            const applied = await page.evaluate(() => ({
              skin: document.documentElement.getAttribute("data-skin"),
              dark: document.documentElement.classList.contains("dark"),
              title: document.title,
              body: (document.body.innerText || "").trim().length,
            }));

            if (applied.skin !== skin) {
              failures.push(`${skin}/${mode}${route.path}@${width}: data-skin=${applied.skin}`);
            }
            if (applied.dark !== (mode === "dark")) {
              failures.push(`${skin}/${mode}${route.path}@${width}: dark=${applied.dark}`);
            }
            if (applied.body < 40) {
              failures.push(`${skin}/${mode}${route.path}@${width}: blank page (${applied.body} chars)`);
            }

            const file = `${skin}-${mode}-${route.shell}-${width}.png`;
            await page.screenshot({ path: path.join(outDir, file) });
            shots.push({ file, label: `${route.shell} · ${skin} · ${mode} · ${width}` });
          }

          // Overflow is width-specific and cheap to check without a capture.
          await page.setViewport({ width: OVERFLOW_WIDTH, height: 740, deviceScaleFactor: 1 });
          await page.goto(`${base}${route.path}`, { waitUntil: "networkidle2", timeout: 45000 });
          const overflow = await page.evaluate(() => {
            const doc = document.documentElement;
            return doc.scrollWidth - doc.clientWidth;
          });
          if (overflow > 1) {
            overflows.push(`${skin}/${mode}${route.path}: +${overflow}px at ${OVERFLOW_WIDTH}px`);
          }
        }
      }
    }
  } finally {
    await browser.close();
  }

  // Contact sheet: one page to review 40 states side by side.
  const sheet = `<!doctype html><meta charset="utf-8"><title>Skin matrix</title>
<style>
  :root { color-scheme: dark; }
  body { margin:0; padding:24px; background:#0b0f14; color:#e5e7eb; font:14px/1.4 system-ui, sans-serif; }
  h1 { font-size:18px; margin:0 0 4px; }
  p.meta { margin:0 0 20px; color:#9ca3af; font-size:12px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px; }
  figure { margin:0; }
  img { width:100%; display:block; border-radius:8px; border:1px solid #1f2937; }
  figcaption { margin-top:6px; font-size:11px; color:#9ca3af; }
</style>
<h1>Skin matrix</h1>
<p class="meta">${shots.length} captures · ${skins.join(", ")} · overflow at ${OVERFLOW_WIDTH}px: ${overflows.length} · failures: ${failures.length}</p>
<div class="grid">
${shots
  .map((s) => `<figure><img src="${s.file}" alt="${s.label}"><figcaption>${s.label}</figcaption></figure>`)
  .join("\n")}
</div>`;
  fs.writeFileSync(path.join(outDir, "index.html"), sheet);

  const report = { base, skins, modes: MODES, widths: WIDTHS, shots: shots.length, overflows, failures };
  fs.writeFileSync(path.join(outDir, "report.json"), `${JSON.stringify(report, null, 2)}\n`);

  console.log(`skin-matrix: ${shots.length}/${skins.length * MODES.length * ROUTES.length * WIDTHS.length} captures`);
  console.log(`  out: ${path.relative(ROOT, outDir)}/index.html`);
  if (overflows.length) {
    console.log(`  OVERFLOW (${overflows.length}):`);
    overflows.forEach((o) => console.log(`    ${o}`));
  }
  if (failures.length) {
    console.log(`  FAILED (${failures.length}):`);
    failures.forEach((f) => console.log(`    ${f}`));
  }
  if (!overflows.length && !failures.length) console.log("  clean: every state rendered, no overflow");

  process.exit(overflows.length || failures.length ? 1 : 0);
}

main().catch((error) => {
  console.error("skin-matrix: harness error:", error && error.message ? error.message : error);
  process.exit(2);
});
