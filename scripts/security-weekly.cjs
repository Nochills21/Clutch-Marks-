#!/usr/bin/env node
// Weekly security pass.
//
// The pre-commit hook runs gitleaks over the staged diff only, and nothing in
// the project looks at dependency advisories at all. Both are the kind of check
// that is worthless if it only happens when someone remembers, so this runs the
// three that need no credentials and no dashboard:
//
//   1. secret scan across all history (the pre-commit hook cannot see a secret
//      that was already committed, and history is where the last one was found);
//   2. the pre-rewrite bundle in .freebuff-tmp, which held a session credential
//      and should not be on disk;
//   3. dependency advisories, through whichever package manager is present.
//
// The history scan **classifies by JWT role** instead of failing on any match.
// Measured 2026-11-03: 42 matches across 36 commits, all `role=anon` — the
// legacy public key, disabled on 2026-10-30, still present in the bundled
// `production/` and `dist-single/` artifacts that history retains. A check that
// fails on those every week is a check nobody reads, so anon matches are
// reported as accepted and only a non-anon token fails the run.
//
// The two AWS values below are documented fake test canaries. They are accepted
// by exact SHA-256 hash, so a new AWS key still fails even though these two do not.
//
// It exits 1 on a finding and 0 on a clean or purely-skipped run, so it can sit
// in a scheduler (the nightly backup uses a Windows task; this can ride the same
// one) without failing the machine every week because a tool is missing.
const { spawnSync } = require("child_process");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
process.chdir(ROOT);

const REPORT = path.join(ROOT, ".freebuff-tmp", "gitleaks-weekly.json");
const findings = [];
const accepted = [];
const skipped = [];

const tokenRole = (secret) => {
  try {
    const payload = secret.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(Buffer.from(payload, "base64").toString("utf8")).role ?? null;
  } catch {
    return null;
  }
};

const sha256 = (value) => crypto.createHash("sha256").update(value).digest("hex");

// Exact-value hashes of the two documented fake AWS test keys: the AWS
// documentation example (`AKIA…MPLE`) and the explicit test-only key
// (`AKIA…ONLY`). Do not replace these with a rule, prefix, file or path allowlist;
// any other AWS access token must reach `privileged` and fail the scan.
const AWS_TEST_KEY_SHA256 = new Set([
  "1a5d44a2dca19669d72edf4c4f1c27c4c1ca4b4408fbb17f6ce4ad452d78ddb3",
  "9ee0854d1cf4205b61157ca771e7ed254bb3693295bd117576dcb829ece0fe2d",
]);

const isFakeAwsTestKey = (hit) =>
  hit.RuleID === "aws-access-token" &&
  AWS_TEST_KEY_SHA256.has(sha256(String(hit.Secret ?? "")));

// ── 1. secrets across history ────────────────────────────────────────────────
// `gitleaks git --log-opts=--all` is the check recorded in AGENTS.md: the
// working-tree scan the pre-commit hook does is blind to anything already in a
// commit. The report is written unredacted only so the role claim and exact AWS
// key hashes can be read, and is deleted in the same call — it never leaves
// this folder, which is gitignored.
const wroteReport = () => {
  try {
    return fs.existsSync(REPORT);
  } catch {
    return false;
  }
};
fs.mkdirSync(path.dirname(REPORT), { recursive: true });
const gitleaks = spawnSync(
  "gitleaks",
  ["git", "--log-opts=--all", "--no-banner", "--report-format", "json", "--report-path", REPORT],
  { encoding: "utf8" },
);
if (gitleaks.error) {
  skipped.push("gitleaks not installed — history is not being scanned (install it, not --no-verify)");
} else if (wroteReport()) {
  try {
    const hits = JSON.parse(fs.readFileSync(REPORT, "utf8"));
    const privileged = [];
    const anonByFile = new Map();
    const awsTestByFile = new Map();
    for (const hit of hits) {
      const role = tokenRole(hit.Secret ?? "");
      if (role === "anon") {
        anonByFile.set(hit.File, (anonByFile.get(hit.File) ?? 0) + 1);
      } else if (isFakeAwsTestKey(hit)) {
        awsTestByFile.set(hit.File, (awsTestByFile.get(hit.File) ?? 0) + 1);
      } else {
        privileged.push(`${hit.File} (rule ${hit.RuleID}, role ${role ?? "unknown"}, commit ${String(hit.Commit).slice(0, 7)})`);
      }
    }
    for (const [file, n] of anonByFile) {
      accepted.push(`${n} anon-key match(es) in ${file} — legacy public key, disabled 2026-10-30`);
    }
    for (const [file, n] of awsTestByFile) {
      accepted.push(`${n} fake AWS test-key match(es) in ${file} — exact-value allowlist`);
    }
    const anonMatches = [...anonByFile.values()].reduce((sum, n) => sum + n, 0);
    const awsMatches = [...awsTestByFile.values()].reduce((sum, n) => sum + n, 0);
    if (privileged.length) {
      findings.push(
        `gitleaks found ${privileged.length} non-anon secret(s) in history — rotate, then report:\n  ${privileged.slice(0, 10).join("\n  ")}`,
      );
    } else {
      console.log(`secrets: history clean of privileged tokens (${anonMatches} accepted anon, ${awsMatches} accepted fake AWS test-key match(es))`);
    }
  } catch (e) {
    findings.push(`gitleaks report unreadable: ${e.message}`);
  } finally {
    try { fs.unlinkSync(REPORT); } catch { /* already gone */ }
  }
} else if (gitleaks.status !== 0) {
  findings.push(`gitleaks failed (exit ${gitleaks.status}) without writing a report`);
} else {
  console.log("secrets: history clean");
}

// ── 2. the pre-rewrite bundle ────────────────────────────────────────────────
// Gitignored, so never exposed, but it held a live credential from before the
// history rewrite and there was no reason for it to still be on disk. Deleted
// 2026-11-03; this check exists so it cannot quietly come back.
const bundle = path.join(ROOT, ".freebuff-tmp", "pre-purge.bundle");
if (fs.existsSync(bundle)) {
  const mb = (fs.statSync(bundle).size / (1024 * 1024)).toFixed(1);
  findings.push(
    `.freebuff-tmp/pre-purge.bundle exists again (${mb} MB) and contains the pre-rewrite session credential — delete it`,
  );
} else {
  console.log("bundle: gone");
}

// ── 3. dependency advisories ────────────────────────────────────────────────
// Bun is the project's package manager; `bun audit` is not in every release, so
// an unknown-command answer is a skip rather than a failure.
const bun =
  process.platform === "win32" && process.env.LOCALAPPDATA
    ? path.join(process.env.LOCALAPPDATA, "Programs", "@codebufffreebuff-desktop", "resources", "bun", "bun.exe")
    : "bun";
const auditBin = fs.existsSync(bun) ? bun : "bun";
const audit = spawnSync(auditBin, ["audit"], { encoding: "utf8" });
const auditOut = `${audit.stdout ?? ""}${audit.stderr ?? ""}`;
if (audit.error || /unknown command|not found|unrecognized/i.test(auditOut)) {
  skipped.push("dependency audit unavailable (this Bun has no `audit`) — run `npm audit` where a lockfile exists");
} else if (audit.status !== 0) {
  // Two advisories are accepted, by id rather than by package or by "any
  // moderate": both are dev/build-time only (eslint and tailwind's sucrase
  // pull them; neither ships in the bundle) and both fixes need a cross-major
  // bump that breaks `sucrase` and `typescript-eslint`. Measured 2026-11-10:
  // `bun audit fix` reports "Fixed 0 of 2". A new advisory id still fails the
  // run, so this cannot silently absorb the next one.
  // Keys are upper-case because the extracted ids are upper-cased below; a
  // mixed-case key here silently never matches (measured: the first version
  // still failed the run).
  const ACCEPTED_ADVISORIES = new Map([
    ["GHSA-3G3M-2FJR-6PW4", "glob via tailwindcss > sucrase — build-time only"],
    ["GHSA-G3HV-75WG-M249", "minimatch via eslint/typescript-eslint — build-time only"],
  ]);
  const ids = [...new Set(auditOut.match(/GHSA-[a-z0-9-]+/gi) ?? [])].map((id) => id.toUpperCase());
  const unknown = ids.filter((id) => !ACCEPTED_ADVISORIES.has(id));
  for (const id of ids.filter((i) => ACCEPTED_ADVISORIES.has(i))) {
    accepted.push(`dependency advisory ${id} — ${ACCEPTED_ADVISORIES.get(id)}`);
  }
  if (ids.length === 0 || unknown.length > 0) {
    findings.push(
      `dependency audit reported ${unknown.length ? unknown.join(", ") : "advisories it could not name"} — review before the next deploy:\n${auditOut.trim().slice(0, 4000)}`,
    );
  } else {
    console.log("dependencies: only accepted advisories");
  }
} else {
  console.log("dependencies: no advisories reported");
}

// ── report ──────────────────────────────────────────────────────────────────
console.log("");
for (const s of skipped) console.log(`SKIP  ${s}`);
for (const a of accepted) console.log(`OK    ${a}`);
for (const f of findings) console.log(`FAIL  ${f}`);
console.log(
  findings.length === 0
    ? `\nweekly security pass: clean${skipped.length ? ` (${skipped.length} skipped)` : ""}`
    : `\nweekly security pass: ${findings.length} finding(s)`,
);
process.exit(findings.length === 0 ? 0 : 1);
