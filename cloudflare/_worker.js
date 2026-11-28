/**
 * Cloudflare Pages advanced-mode entry point.
 *
 * Why this exists instead of `_redirects` + `_headers`:
 *
 * - `_redirects` is applied before static assets, so a catch-all fallback would
 *   shadow every prerendered `/study/...` page. There is no negative match.
 * - Cloudflare does not apply `_redirects` or `_headers` to responses served by
 *   Pages Functions. Once this worker is present it answers every request, so
 *   both behaviours have to live here.
 *
 * The worker is deliberately asset-first: every request is handed to
 * `env.ASSETS.fetch` and only a 404 on one of the named Vercel rewrite shapes is
 * replaced with the noindex `spa-fallback.html`. The build command
 * (`npm run build:cloudflare`) copies the worker into `dist/` and copies the
 * fallback document to `dist/404.html`, which switches off Pages' own
 * indexable `/` SPA fallback and gives unknown URLs a real 404.
 *
 * `REDIRECTS`, `FALLBACK_SOURCES` and `HEADER_RULES` are intentionally the same
 * shapes as `vercel.json`. `scripts/prepare-cloudflare-pages.cjs` compares them
 * at build time and fails if either target drifts.
 */

const SPA_FALLBACK_PATH = "/spa-fallback.html";

/** The 301s from vercel.json. A `:path*` source keeps its suffix. */
const REDIRECTS = [
  { source: "/study/biology/igcse/:path*", destination: "/study/biology/ol/:path*", permanent: true },
  { source: "/study/biology/igcse", destination: "/study/biology/ol", permanent: true },
  { source: "/study/chemistry/igcse/:path*", destination: "/study/chemistry/ol/:path*", permanent: true },
  { source: "/study/chemistry/igcse", destination: "/study/chemistry/ol", permanent: true },
  { source: "/study/computer-science/igcse/:path*", destination: "/study/computer-science/ol/:path*", permanent: true },
  { source: "/study/computer-science/igcse", destination: "/study/computer-science/ol", permanent: true },
  { source: "/study/mathematics/igcse/:path*", destination: "/study/mathematics/ol/:path*", permanent: true },
  { source: "/study/mathematics/igcse", destination: "/study/mathematics/ol", permanent: true },
  { source: "/study/physics/igcse/:path*", destination: "/study/physics/ol/:path*", permanent: true },
  { source: "/study/physics/igcse", destination: "/study/physics/ol", permanent: true },
  { source: "/study/english-first-language-cambridge/ol/:path*", destination: "/study/english-first-language-cambridge/igcse/:path*", permanent: true },
  { source: "/study/english-first-language-cambridge/ol", destination: "/study/english-first-language-cambridge/igcse", permanent: true },
  { source: "/study/english-as-a-second-language-oxford/ol/:path*", destination: "/study/english-as-a-second-language-oxford/igcse/:path*", permanent: true },
  { source: "/study/english-as-a-second-language-oxford/ol", destination: "/study/english-as-a-second-language-oxford/igcse", permanent: true },
  { source: "/homework", destination: "/quizzes", permanent: true },
  { source: "/revision", destination: "/notes", permanent: true },
  { source: "/heatmap", destination: "/progress", permanent: true },
  { source: "/review", destination: "/practice", permanent: true },
  { source: "/smart-revision", destination: "/practice", permanent: true },
  { source: "/subject-progress", destination: "/progress", permanent: true },
  { source: "/mastery", destination: "/progress?tab=mastery", permanent: true },
  { source: "/admin/users", destination: "/admin/accounts", permanent: true },
  { source: "/admin/students", destination: "/admin/accounts", permanent: true },
  { source: "/admin/admins", destination: "/admin/accounts", permanent: true },
];

/** The route shapes vercel.json sends to the noindex fallback. */
const FALLBACK_SOURCES = [
  "/admin/:screen",
  "/ai-marker",
  "/command-words",
  "/exam-plan",
  "/checkout/success",
  "/maintenance",
  "/notes/:materialId",
  "/lessons/:lessonId/notes",
  "/study/:slug/:level/:topic/notes",
  "/study/:slug/:level/:topic/papers",
  "/study/:slug/:level/paper/:paper",
  "/study/:slug/:level/:topic/quiz",
  "/study/:slug/:level",
];

/** vercel.json's header rules, applied to every response from this worker. */
const HEADER_RULES = [
  {
    source: "/assets/(.*)",
    headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
  },
  {
    // Staged question papers: content-hashed filenames, so a year is safe.
    source: "/papers/(.*)",
    headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
  },
  {
    source: "/index.html",
    headers: [{ key: "Cache-Control", value: "no-cache" }],
  },
  {
    source: "/auth",
    headers: [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "no-store" },
    ],
  },
  {
    source: "/auth/callback",
    headers: [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "no-store" },
    ],
  },
  {
    source: "/reset-password",
    headers: [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "no-store" },
    ],
  },
  {
    source: "/checkout/(.*)",
    headers: [{ key: "Cache-Control", value: "no-store" }],
  },
  {
    source: "/settings",
    headers: [{ key: "Cache-Control", value: "no-store" }],
  },
  {
    source: "/admin/(.*)",
    headers: [{ key: "Cache-Control", value: "no-store" }],
  },
  {
    source: "/(.*)",
    headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), magnetometer=(), gyroscope=(), accelerometer=(), display-capture=(), usb=(), serial=(), bluetooth=(), idle-detection=(), interest-cohort=()" },
      { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'sha256-fTtSd6SSlASUdY8LNHFO7svU7i+ISKjKo/FCxPnYQbo=' https://plausible.io https://accounts.google.com; script-src-attr 'none'; style-src 'self' 'unsafe-inline' https://accounts.google.com; img-src 'self' data: blob: https:; font-src 'self' data:; media-src 'self'; worker-src 'self' blob:; manifest-src 'self'; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.pwnedpasswords.com https://plausible.io https://accounts.google.com; frame-src 'self' https://accounts.google.com; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self' https://checkout.stripe.com; upgrade-insecure-requests" },
      { key: "Access-Control-Allow-Origin", value: "https://clutchmarks.study" },
      { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
      { key: "Cross-Origin-Resource-Policy", value: "same-site" },
    ],
  },
];

/**
 * Non-function named exports are rejected by the Workers runtime: only exported
 * functions (and ExportedHandler objects) may appear beside `default`. Expose
 * the config through a function so the parity check and tests can read it from
 * the same single-file worker that Pages deploys.
 */
export function cloudflarePagesConfig() {
  return { SPA_FALLBACK_PATH, REDIRECTS, FALLBACK_SOURCES, HEADER_RULES };
}

/**
 * `www` is a redirect to the apex, path and query preserved.
 *
 * Vercel did this with a domain-level redirect. On Pages it belongs here: the
 * cutover's Cloudflare access cannot edit zone rulesets, and a Pages Function
 * response ignores `_redirects`, so a host check in the worker is the only
 * place the rule survives. 301 (not Vercel's 308) is the runbook's choice.
 */
export function apexRedirectFor(hostname, pathname, search) {
  const host = String(hostname || "").toLowerCase();
  if (!host.startsWith("www.")) return null;
  const apex = host.slice(4);
  if (!apex) return null;
  const path = typeof pathname === "string" && pathname.startsWith("/") ? pathname : "/";
  return `https://${apex}${path}${search || ""}`;
}

/** One trailing slash is not a different route for the rules below. */
export function normalizePath(pathname) {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

/** Replace a destination's `/:path*` without leaving a double slash. */
function withSuffix(destination, suffix) {
  return destination.replace(/\/:path\*$/, suffix).replace(":path*", suffix);
}

/**
 * Match a Vercel redirect source. Only the `:path*` suffix form is used by this
 * site; an unsupported shape is rejected by the build check rather than silently
 * ignored here.
 */
export function redirectFor(pathname) {
  const path = normalizePath(pathname);

  // Exact aliases win over a `:path*` rule for the same prefix, so the
  // suffix-less URL does not pick up the wildcard destination's trailing slash.
  for (const rule of REDIRECTS) {
    if (rule.source.includes(":path*")) continue;
    if (path === normalizePath(rule.source)) return { ...rule };
  }

  for (const rule of REDIRECTS) {
    const star = rule.source.indexOf(":path*");
    if (star === -1) continue;

    const prefix = normalizePath(rule.source.slice(0, star));
    if (path === prefix) {
      return { ...rule, destination: withSuffix(rule.destination, "") };
    }
    if (path.startsWith(`${prefix}/`)) {
      return {
        ...rule,
        destination: withSuffix(rule.destination, path.slice(prefix.length)),
      };
    }
  }
  return null;
}

/** Does this URL belong to one of the shapes vercel.json rewrites? */
export function isFallbackPath(pathname) {
  const actual = normalizePath(pathname).split("/").filter(Boolean);
  return FALLBACK_SOURCES.some((source) => {
    const wanted = source.split("/").filter(Boolean);
    return (
      wanted.length === actual.length &&
      wanted.every((part, index) => part.startsWith(":") || part === actual[index])
    );
  });
}

/** Match the header-rule source syntax used by vercel.json. */
export function matchesHeaderSource(source, pathname) {
  const path = normalizePath(pathname);
  if (source === "/(.*)" || source === "/*") return true;
  if (source.endsWith("/(.*)")) {
    const prefix = source.slice(0, -4).replace(/\/$/, "");
    return path === prefix || path.startsWith(`${prefix}/`);
  }
  return path === normalizePath(source);
}

/**
 * Pages serves `.../topic/notes/index.html` at `/.../topic/notes/` and answers
 * the canonical extension-less URL with a 308. Every prerendered study page
 * uses the extension-less URL as its canonical, so following that redirect would
 * make the canonical point at a different URL than the one Google lands on.
 * Fetch the directory index and return it at the requested URL instead.
 */
async function directoryIndex(asset, request, env, url, pathname) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  if (![301, 302, 307, 308].includes(asset.status)) return null;

  const location = asset.headers.get("Location");
  if (!location) return null;

  const target = new URL(location, url);
  const expectedPathname = pathname === "/index.html" ? "/" : `${pathname}/`;
  if (target.origin !== url.origin || target.pathname !== expectedPathname) return null;

  const response = await env.ASSETS.fetch(
    new Request(target, { method: request.method, headers: request.headers }),
  );
  if (response.status !== 200) return null;

  return new Response(response.body, {
    status: 200,
    statusText: "OK",
    headers: response.headers,
  });
}

/**
 * Clone a response with the ported headers. Wrapping is necessary because the
 * response from `env.ASSETS.fetch` is not guaranteed to have mutable headers.
 */
export function withHeaders(response, pathname, hostname) {
  const headers = new Headers(response.headers);

  for (const rule of HEADER_RULES) {
    if (!matchesHeaderSource(rule.source, pathname)) continue;
    for (const header of rule.headers) headers.set(header.key, header.value);
  }

  // A file that does not exist must never be cacheable. `HEADER_RULES` matches
  // by path and cannot see the status, so the `/assets/(.*)` immutable rule lands
  // on a 404 as well; Pages' own asset TTL is `public, max-age=14400` (measured
  // 2026-11-26 on the live bundle), and a 404 carrying a max-age is stored by the
  // browser (RFC 9111). A visitor whose page was open across a deploy then keeps
  // "that chunk does not exist" until the entry expires — which is what made a
  // deploy break open tabs for four hours — and no purge reaches a browser copy.
  // `no-store` on every 404/410 is the only thing that stops it.
  if (response.status === 404 || response.status === 410) {
    headers.set("Cache-Control", "no-store");
  }

  // Pages previews are public and share the production build's noindex logic
  // only when the branch is known. Keep the generated pages.dev host out of the
  // index even if a preview was built from main.
  if (hostname.toLowerCase().endsWith(".pages.dev")) {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = normalizePath(url.pathname);

    const apex = apexRedirectFor(url.hostname, url.pathname, url.search);
    if (apex) {
      return withHeaders(
        new Response(null, { status: 301, headers: { Location: apex } }),
        pathname,
        url.hostname,
      );
    }

    const redirect = redirectFor(pathname);
    if (redirect) {
      const target = new URL(url);
      // A destination may carry a query (`/progress?tab=mastery`). Setting
      // `pathname` to the whole string would percent-encode the `?`, so split
      // it; a destination without one keeps the request's own query string.
      const [destinationPath, destinationQuery] = redirect.destination.split("?");
      target.pathname = destinationPath;
      if (destinationQuery !== undefined) target.search = `?${destinationQuery}`;
      return withHeaders(
        new Response(null, {
          status: redirect.permanent ? 301 : 302,
          headers: { Location: target.toString() },
        }),
        pathname,
        url.hostname,
      );
    }

    const asset = await env.ASSETS.fetch(request);

    const index = await directoryIndex(asset, request, env, url, pathname);
    if (index) return withHeaders(index, pathname, url.hostname);

    if (
      asset.status === 404 &&
      (request.method === "GET" || request.method === "HEAD") &&
      isFallbackPath(pathname)
    ) {
      const fallback = await env.ASSETS.fetch(
        new Request(new URL(SPA_FALLBACK_PATH, url), { method: request.method }),
      );
      if (fallback.status === 200) {
        return withHeaders(
          new Response(fallback.body, {
            status: 200,
            statusText: "OK",
            headers: fallback.headers,
          }),
          pathname,
          url.hostname,
        );
      }
    }

    return withHeaders(asset, pathname, url.hostname);
  },
};
