import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";

// `backend/supabase/functions/` is the source of truth: .freebuff/deploy-functions.cjs
// sets FUNCS_DIR to it and uploads exactly those files. The top-level
// `supabase/functions/` tree is a mirror that lags behind, and a function whose
// only copy lives there cannot be deployed from the source of truth at all —
// which is how `billing` came to run v22 in production (no discount codes) while
// its one source file sat in the tree nobody deploys from.
//
// These checks are about existence, not content: the mirror is allowed to lag on
// a slug's body (docs/deploy.md records that it already did, once, to
// serve-material's cost), but a whole function must not go missing from the
// tree that gets deployed.

const root = process.cwd();
const truth = `${root}/backend/supabase/functions`;
const mirror = `${root}/supabase/functions`;
const deployScript = `${root}/.freebuff/deploy-functions.cjs`;

/** Live functions whose only copy is still the mirror. Mirroring them is its own change. */
const MIRROR_ONLY = ["ai-explain", "stripe-webhook"];

const hasDeployScript = existsSync(deployScript);

/** Slugs the bulk deploy script will upload, read as text: requiring it would deploy. */
function deployedSlugs(): string[] {
  return [...readFileSync(deployScript, "utf8").matchAll(/slug:\s*'([^']+)'/g)]
    .map((match) => match[1])
    .sort();
}

function functionsIn(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name !== "_shared" && statSync(`${dir}/${name}`).isDirectory())
    .filter((name) => existsSync(`${dir}/${name}/index.ts`))
    .sort();
}

const describeWithSources = hasDeployScript ? describe : describe.skip;

describeWithSources("edge function sources", () => {
  it("lists billing for deployment", () => {
    expect(deployedSlugs()).toContain("billing");
  });

  it("has a source file in the deploy tree for every slug it deploys", () => {
    const missing = deployedSlugs().filter((slug) => !existsSync(`${truth}/${slug}/index.ts`));
    expect(missing, "slugs listed for deploy with no backend/supabase/functions source").toEqual([]);
  });

  it("has no function that exists only in the lagging mirror", () => {
    const onlyInMirror = functionsIn(mirror).filter(
      (slug) => !existsSync(`${truth}/${slug}/index.ts`) && !MIRROR_ONLY.includes(slug),
    );
    expect(onlyInMirror, "mirror functions with no backend/supabase/functions source").toEqual([]);
  });

  it("keeps billing's two copies identical", () => {
    const normalise = (path: string) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
    expect(normalise(`${mirror}/billing/index.ts`)).toBe(normalise(`${truth}/billing/index.ts`));
  });
});
