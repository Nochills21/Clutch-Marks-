/**
 * Which deployment environment this build is for.
 *
 * Vercel supplies `VERCEL_ENV`; Cloudflare Pages supplies `CF_PAGES` and
 * `CF_PAGES_BRANCH` but no equivalent production/preview flag. In both cases a
 * preview build must be noindex, so the build needs one answer regardless of
 * host. A local `vite build` has neither variable and keeps the production
 * shape the audit expects.
 *
 * Cloudflare's project production branch is `main` (see wrangler.toml and
 * docs/cloudflare-pages.md). A direct `wrangler pages deploy` has no branch, so
 * it is treated as production, like a local build.
 */
export function deploymentEnvironment(
  env: Record<string, string | undefined> = process.env,
): string {
  const vercel = env.VERCEL_ENV?.trim().toLowerCase();
  if (vercel) return vercel;

  if (env.CF_PAGES) {
    const branch = env.CF_PAGES_BRANCH?.trim().toLowerCase();
    if (branch && branch !== "main") return "preview";
    return "production";
  }

  return "production";
}
