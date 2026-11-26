// Guards the Cloudflare Pages target against drifting from vercel.json.
//
// The Pages worker has to repeat the redirects, fallback shapes and headers:
// Cloudflare does not apply `_redirects`/`_headers` to responses from a Pages
// Function, and `_redirects` runs before assets, so a catch-all there would
// shadow every prerendered study page. `scripts/prepare-cloudflare-pages.cjs`
// checks the same copies at build time; this suite catches a drift during a
// normal test run and pins the matching behaviour.
import { readFileSync } from "fs";
import { pathToFileURL } from "url";
import { resolve } from "path";
import { describe, expect, it } from "vitest";
import { deploymentEnvironment } from "./deploymentEnv";

const root = process.cwd();
const read = (path: string) => readFileSync(root + path, "utf8");
const vercel = JSON.parse(read("/vercel.json")) as {
  redirects?: { source: string; destination: string; permanent?: boolean }[];
  rewrites?: { source: string; destination: string }[];
  headers?: { source: string; headers: { key: string; value: string }[] }[];
};

async function worker() {
  return import(pathToFileURL(resolve(root, "cloudflare/_worker.js")).href);
}

describe("cloudflare pages worker", () => {
  it("carries the exact redirect, fallback and header config from vercel.json", async () => {
    const pages = (await worker()).cloudflarePagesConfig();
    expect(pages.REDIRECTS).toEqual(vercel.redirects ?? []);
    expect(pages.FALLBACK_SOURCES).toEqual((vercel.rewrites ?? []).map((rule) => rule.source));
    expect(pages.HEADER_RULES).toEqual(vercel.headers ?? []);
    expect(pages.SPA_FALLBACK_PATH).toBe("/spa-fallback.html");
    for (const rule of vercel.rewrites ?? []) {
      expect(rule.destination, `${rule.source} must serve the noindex fallback`).toBe(
        pages.SPA_FALLBACK_PATH,
      );
    }
  });

  it("redirects each legacy alias and preserves a dynamic suffix", async () => {
    const { redirectFor } = await worker();
    expect(redirectFor("/homework")).toMatchObject({
      destination: "/quizzes",
      permanent: true,
    });
    expect(redirectFor("/study/biology/igcse")).toMatchObject({
      destination: "/study/biology/ol",
    });
    expect(redirectFor("/study/biology/igcse/waves")).toMatchObject({
      destination: "/study/biology/ol/waves",
    });
    expect(redirectFor("/study/biology/igcse/waves/notes")).toMatchObject({
      destination: "/study/biology/ol/waves/notes",
    });
    expect(redirectFor("/study/biology/ol")).toBeNull();
    expect(redirectFor("/homework/extra")).toBeNull();
  });

  it("sends www to the apex with the path and query preserved", async () => {
    const { apexRedirectFor } = await worker();
    expect(apexRedirectFor("www.clutchmarks.study", "/study/mathematics/ol", "")).toBe(
      "https://clutchmarks.study/study/mathematics/ol",
    );
    expect(apexRedirectFor("WWW.ClutchMarks.Study", "/", "?tab=mastery")).toBe(
      "https://clutchmarks.study/?tab=mastery",
    );
    // The apex and the pages.dev host must not redirect to themselves.
    expect(apexRedirectFor("clutchmarks.study", "/", "")).toBeNull();
    expect(apexRedirectFor("clutchmarks.pages.dev", "/", "")).toBeNull();
    expect(apexRedirectFor("www.", "/", "")).toBeNull();
  });

  it("never lets a missing file be cached", async () => {
    const { withHeaders } = await worker();
    // `/assets/(.*)` is immutable and status-blind; a 404 must still be no-store,
    // or the browser keeps "this chunk does not exist" for its full max-age.
    const notFound = withHeaders(
      new Response("missing", { status: 404 }),
      "/assets/index-DEADBEEF.js",
      "clutchmarks.study",
    );
    expect(notFound.headers.get("Cache-Control")).toBe("no-store");
    expect(notFound.headers.get("X-Content-Type-Options")).toBe("nosniff");

    const gone = withHeaders(
      new Response("gone", { status: 410 }),
      "/assets/retired.js",
      "clutchmarks.study",
    );
    expect(gone.headers.get("Cache-Control")).toBe("no-store");

    const real = withHeaders(
      new Response("export default 1", { status: 200 }),
      "/assets/index-DEADBEEF.js",
      "clutchmarks.study",
    );
    expect(real.headers.get("Cache-Control")).toBe("public, max-age=31536000, immutable");
  });

  it("matches only the declared file-less route shapes", async () => {
    const { isFallbackPath } = await worker();
    expect(isFallbackPath("/admin/accounts")).toBe(true);
    expect(isFallbackPath("/admin/accounts/extra")).toBe(false);
    expect(isFallbackPath("/ai-marker")).toBe(true);
    expect(isFallbackPath("/ai-marker/extra")).toBe(false);
    expect(isFallbackPath("/lessons/abc/notes")).toBe(true);
    expect(isFallbackPath("/lessons/abc")).toBe(false);
    expect(isFallbackPath("/study/mathematics/ol/waves/notes")).toBe(true);
    expect(isFallbackPath("/study/mathematics/ol/waves/extra")).toBe(false);
  });

  it("treats Vercel and Cloudflare preview branches as preview builds", () => {
    expect(deploymentEnvironment({})).toBe("production");
    expect(deploymentEnvironment({ VERCEL_ENV: "preview" })).toBe("preview");
    expect(deploymentEnvironment({ CF_PAGES: "1", CF_PAGES_BRANCH: "main" })).toBe("production");
    expect(deploymentEnvironment({ CF_PAGES: "1", CF_PAGES_BRANCH: "feature" })).toBe("preview");
    expect(deploymentEnvironment({ CF_PAGES: "1" })).toBe("production");
  });

  it("applies the security headers to every path and cache rules precisely", async () => {
    const { matchesHeaderSource } = await worker();
    expect(matchesHeaderSource("/(.*)", "/pricing")).toBe(true);
    expect(matchesHeaderSource("/assets/(.*)", "/assets/app.js")).toBe(true);
    expect(matchesHeaderSource("/assets/(.*)", "/assets")).toBe(true);
    expect(matchesHeaderSource("/assets/(.*)", "/assetsx/app.js")).toBe(false);
    expect(matchesHeaderSource("/auth", "/auth")).toBe(true);
    expect(matchesHeaderSource("/auth", "/auth/callback")).toBe(false);
    expect(matchesHeaderSource("/auth/callback", "/auth/callback/")).toBe(true);
  });
});
