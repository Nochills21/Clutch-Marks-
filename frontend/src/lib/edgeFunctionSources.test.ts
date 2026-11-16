import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";

// `backend/supabase/functions/` is the source of truth: .freebuff/deploy-functions.cjs
// sets FUNCS_DIR to it and uploads exactly those files. The top-level
// `supabase/functions/` tree is a mirror that lags behind, and a function whose
// only copy lives there cannot be deployed from the source of truth at all —
// which is how `billing` came to run v22 in production (no discount codes) and
// `stripe-webhook` v18 (behind its own source) while each one's only source file
// sat in the tree nobody deploys from.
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
const MIRROR_ONLY = ["ai-explain"];

/** Slugs mirrored byte-for-byte into the deploy tree, so the two copies cannot drift. */
const MIRRORED_IDENTICAL = [
  "ai-correction",
  "billing",
  "stripe-webhook",
  "study-planner",
  "quiz-feedback",
  "serve-external-paper",
];

/** Mirrored slugs the deploy scripts upload (serve-external-paper is invoked, not listed). */
const MIRRORED_AND_DEPLOYED = ["billing", "stripe-webhook", "study-planner", "quiz-feedback"];

// Endpoints deliberately removed. Both deploy scripts upload whatever directory
// they find (`deploy-one` by slug, `deploy-all` by readdir) and a deploy creates
// a missing function, so a leftover source file is a live endpoint waiting for
// one command. `promote-admin` was removed with the admin-promotion lockdown
// (`20261022150000`) and must not come back.
const REMOVED = ["promote-admin"];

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
  it("lists the mirrored slugs for deployment", () => {
    const slugs = deployedSlugs();
    for (const slug of MIRRORED_AND_DEPLOYED) expect(slugs).toContain(slug);
  });

  it("never deploys a source that still carries the removed approval gate", () => {
    // The signup approval gate was removed from production on 2026-10-20, but its
    // source survived in three backend copies, so one bulk deploy would have
    // re-blocked every student at login. The list alone cannot prevent that.
    const gate = /not yet approved|awaiting approval/i;
    for (const slug of deployedSlugs()) {
      const source = readFileSync(`${truth}/${slug}/index.ts`, "utf8");
      expect(gate.test(source), `${slug} still carries the approval gate`).toBe(false);
    }
  });

  it("has a source file in the deploy tree for every slug it deploys", () => {
    const missing = deployedSlugs().filter((slug) => !existsSync(`${truth}/${slug}/index.ts`));
    expect(missing, "slugs listed for deploy with no backend/supabase/functions source").toEqual([]);
  });

  it("keeps removed endpoints out of the deploy tree", () => {
    for (const slug of REMOVED) {
      expect(existsSync(`${truth}/${slug}/index.ts`), `${slug} must stay deleted`).toBe(false);
    }
  });

  it("has no function that exists only in the lagging mirror", () => {
    const onlyInMirror = functionsIn(mirror).filter(
      (slug) => !existsSync(`${truth}/${slug}/index.ts`) && !MIRROR_ONLY.includes(slug),
    );
    expect(onlyInMirror, "mirror functions with no backend/supabase/functions source").toEqual([]);
  });

  it("keeps past-paper marking free of a plan gate", () => {
    // The archive is free, and the worker that marks a solved paper became free
    // with it (2026-11-16). ai-explain is the paid per-question feature; this
    // worker must not grow an entitlement check back.
    const source = readFileSync(`${truth}/ai-correction/index.ts`, "utf8");
    expect(source).not.toMatch(/has_active_plan/);
    expect(source).not.toMatch(/code:\s*"plan_required"/);
  });

  it("keeps each mirrored slug's two copies identical", () => {
    const normalise = (path: string) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
    for (const slug of MIRRORED_IDENTICAL) {
      expect(normalise(`${mirror}/${slug}/index.ts`), `${slug} mirror vs deploy tree`).toBe(
        normalise(`${truth}/${slug}/index.ts`),
      );
    }
  });
});
