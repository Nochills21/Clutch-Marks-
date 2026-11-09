#!/usr/bin/env node
// Migration history guard.
//
// Two failures are caught here, because both have happened in this repo:
//
//   1. Two migration files sharing one 14-digit timestamp. `schema_migrations`
//      holds a single row per version, so a shared timestamp makes the pair
//      indistinguishable to it: one of the two is invisible to every later
//      comparison and `supabase db push` cannot address them separately. Four
//      such pairs predate this check and are baselined in
//      supabase/migration-duplicates-baseline.json. The baseline is validated in
//      both directions — a listed version whose files changed, or which no
//      longer has two files, fails the run — so it cannot rot into a permanent
//      excuse. `--strict` ignores it entirely for the day the pairs are fixed.
//
//   2. The files and the live project disagreeing. A file with no recorded row
//      is a migration applied by hand, which `db push` will happily replay; a
//      row with no file is history claiming an object nobody can reproduce. The
//      live half needs a Management API token; without one this exits 2 rather
//      than reporting a clean history it never looked at.
//
// Exit codes: 0 clean, 1 findings, 2 could not be determined (no token, HTTP or
// parse failure). The static half needs no credentials and always runs.
const fs = require("fs");
const os = require("os");
const path = require("path");
const https = require("https");

const ROOT = path.join(__dirname, "..");
const DEFAULT_DIR = path.join(ROOT, "supabase", "migrations");
const DEFAULT_BASELINE = path.join(ROOT, "supabase", "migration-duplicates-baseline.json");
// The project ref is already public in tracked files (supabase/base.sql and the
// cron migrations carry <ref>.supabase.co), so a literal default is not a secret.
const DEFAULT_REF = "zzliiazovezhxbmfeqco";
const NAME_RE = /^(\d{14})_(.+)\.sql$/;

const HELP = `usage: node scripts/check-migrations.cjs [options]

  (no options)   static checks, then compare against the live project
  --offline      static checks only; no token needed and no network call
  --strict       ignore the duplicate-timestamp baseline (use once pairs are fixed)
  --dir DIR      migrations directory (default supabase/migrations)
  --baseline F   duplicate baseline file (default supabase/migration-duplicates-baseline.json)
  --self-test    prove the checks fire, then exit
  --json         machine-readable summary on stdout
`;

function parseArgs(argv) {
  const opts = {
    offline: false,
    strict: false,
    selfTest: false,
    json: false,
    dir: DEFAULT_DIR,
    baseline: DEFAULT_BASELINE,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--offline") opts.offline = true;
    else if (arg === "--strict") opts.strict = true;
    else if (arg === "--self-test") opts.selfTest = true;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--dir") opts.dir = path.resolve(argv[(i += 1)]);
    else if (arg === "--baseline") opts.baseline = path.resolve(argv[(i += 1)]);
    else throw new Error(`unknown option ${arg}`);
  }
  return opts;
}

/** Read every .sql file in `dir`, grouping them by 14-digit version. */
function scanMigrations(dir) {
  if (!fs.existsSync(dir)) throw new Error(`no migrations directory at ${dir}`);
  const files = [];
  const malformed = [];
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    const match = NAME_RE.exec(file);
    if (!match) malformed.push(file);
    else files.push({ file, version: match[1], name: match[2] });
  }
  const byVersion = new Map();
  for (const entry of files) {
    if (!byVersion.has(entry.version)) byVersion.set(entry.version, []);
    byVersion.get(entry.version).push(entry.file);
  }
  return { dir, files, malformed, byVersion };
}

/** A missing baseline file is not an error: it just means nothing is allowed. */
function loadBaseline(file) {
  if (!fs.existsSync(file)) return { versions: new Map(), reason: null, present: false };
  const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  const versions = new Map();
  for (const [version, names] of Object.entries(parsed.versions || {})) {
    versions.set(version, Array.isArray(names) ? [...names].sort() : []);
  }
  return { versions, reason: parsed.reason ?? null, present: true };
}

/** Duplicate timestamps and filename shape. No credentials, no network. */
function auditStatic(scan, baseline, { strict = false } = {}) {
  const findings = [];
  const notes = [];

  for (const file of scan.malformed) {
    findings.push(`malformed migration filename: ${file} (expected <14 digits>_<name>.sql)`);
  }

  const reported = new Set();
  for (const [version, names] of [...scan.byVersion].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (names.length < 2) continue;
    const allowed = strict ? undefined : baseline.versions.get(version);
    if (!allowed) {
      findings.push(`two migration files share timestamp ${version}: ${names.join(", ")}`);
      reported.add(version);
      continue;
    }
    const matches = allowed.length === names.length && allowed.every((name, i) => name === names[i]);
    if (matches) notes.push(`baselined duplicate ${version}: ${names.join(" + ")}`);
    else findings.push(`baseline for ${version} is out of date: recorded [${allowed.join(", ")}], found [${names.join(", ")}]`);
    reported.add(version);
  }

  // The other direction: a baselined pair that no longer exists means the fix
  // happened and the entry should be deleted, not left to mask a future one.
  for (const [version] of [...baseline.versions].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (reported.has(version)) continue;
    const actual = scan.byVersion.get(version) ?? [];
    if (actual.length < 2) {
      findings.push(`baseline lists ${version} as a duplicate but it has ${actual.length} file(s); remove it from the baseline`);
    }
  }

  return { findings, notes };
}

function managementToken() {
  if (process.env.SUPABASE_ACCESS_TOKEN) return process.env.SUPABASE_ACCESS_TOKEN.trim();
  // Local convenience only: the token file is gitignored, so CI must supply the
  // environment variable instead.
  const file = path.join(ROOT, ".freebuff", "get-keys.cjs");
  if (fs.existsSync(file)) {
    const found = fs.readFileSync(file, "utf8").match(/sbp_[a-f0-9]{20,}/);
    if (found) return found[0];
  }
  return null;
}

function projectRef() {
  if (process.env.SUPABASE_PROJECT_REF) return process.env.SUPABASE_PROJECT_REF.trim();
  const env = path.join(ROOT, ".env");
  if (fs.existsSync(env)) {
    const match = fs.readFileSync(env, "utf8").match(/^\s*VITE_SUPABASE_PROJECT_ID\s*=\s*"?([^"\r\n]+)"?\s*$/m);
    if (match) return match[1].trim();
  }
  return DEFAULT_REF;
}

function postJson(requestPath, token, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api.supabase.com",
        path: requestPath,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve({ status: res.statusCode, body: data }));
      },
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

/** Every version recorded in supabase_migrations.schema_migrations. */
async function fetchRecordedVersions(ref, token) {
  const query = "select version from supabase_migrations.schema_migrations order by version";
  const { status, body } = await postJson(
    `/v1/projects/${ref}/database/query`,
    token,
    JSON.stringify({ query }),
  );
  if (status >= 400) throw new Error(`Management API ${status}: ${body.slice(0, 300)}`);
  let rows;
  try {
    rows = JSON.parse(body);
  } catch {
    throw new Error("Management API returned a body that is not JSON");
  }
  if (!Array.isArray(rows)) throw new Error("Management API returned no row array");
  return rows.map((row) => String(row.version));
}

function summarise(label, versions, limit = 8) {
  const shown = versions.slice(0, limit).join(", ");
  return `${label} (${versions.length}): ${shown}${versions.length > limit ? `, +${versions.length - limit} more` : ""}`;
}

/** Build throwaway migration directories and assert every branch behaves. */
function selfTest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "migrations-check-"));
  const make = (label, names) => {
    const dir = path.join(tmp, label);
    fs.mkdirSync(dir, { recursive: true });
    for (const name of names) fs.writeFileSync(path.join(dir, name), "-- fixture\n");
    return dir;
  };
  const none = { versions: new Map(), present: false };
  const cases = [];
  const check = (label, dir, baseline, expected, opts) => {
    const result = auditStatic(scanMigrations(dir), baseline, opts);
    const actual = result.findings.length;
    cases.push({
      label,
      expected,
      actual,
      findings: result.findings,
      notes: result.notes,
      pass: expected === 0 ? actual === 0 : actual >= expected,
    });
  };

  try {
    check("clean pair of files", make("clean", ["20260101000000_a.sql", "20260101000001_b.sql"]), none, 0);
    check("shared timestamp", make("dupe", ["20260101000000_a.sql", "20260101000000_b.sql"]), none, 1);
    check("malformed filename", make("bad-name", ["not-a-timestamp.sql"]), none, 1);
    check(
      "baselined duplicate is allowed",
      make("baselined", ["20260101000000_a.sql", "20260101000000_b.sql"]),
      { versions: new Map([["20260101000000", ["20260101000000_a.sql", "20260101000000_b.sql"]]]), present: true },
      0,
    );
    check(
      "baselined duplicate caught by --strict",
      make("baselined-strict", ["20260101000000_a.sql", "20260101000000_b.sql"]),
      { versions: new Map([["20260101000000", ["20260101000000_a.sql", "20260101000000_b.sql"]]]), present: true },
      1,
      { strict: true },
    );
    check(
      "baseline that no longer matches",
      make("baseline-stale", ["20260101000000_a.sql", "20260101000000_c.sql"]),
      { versions: new Map([["20260101000000", ["20260101000000_a.sql", "20260101000000_b.sql"]]]), present: true },
      1,
    );
    check(
      "baseline for a pair that was fixed",
      make("baseline-fixed", ["20260101000000_a.sql"]),
      { versions: new Map([["20260101000000", ["20260101000000_a.sql", "20260101000000_b.sql"]]]), present: true },
      1,
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  let failed = 0;
  for (const item of cases) {
    const verdict = item.pass ? "PASS" : "FAIL";
    if (!item.pass) failed += 1;
    console.log(`${verdict}  ${item.label} — findings ${item.actual} (expected ${item.expected})`);
    if (!item.pass) for (const finding of item.findings) console.log(`        ${finding}`);
  }
  console.log(
    failed === 0
      ? `self-test: all ${cases.length} cases behaved as expected`
      : `self-test: ${failed} of ${cases.length} cases did not behave as expected`,
  );
  return failed === 0 ? 0 : 1;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write(HELP);
    return 0;
  }
  if (opts.selfTest) return selfTest();

  const scan = scanMigrations(opts.dir);
  const baseline = loadBaseline(opts.baseline);
  const { findings, notes } = auditStatic(scan, baseline, { strict: opts.strict });
  for (const note of notes) console.log(`NOTE  ${note}`);

  const where = path.relative(ROOT, opts.dir) || opts.dir;
  console.log(
    `scanned ${scan.files.length} migration file(s) in ${where}` +
      (baseline.versions.size && !opts.strict ? `, ${baseline.versions.size} baselined duplicate(s)` : ""),
  );

  let recorded = null;
  if (!opts.offline) {
    const token = managementToken();
    if (!token) {
      console.error(
        "cannot compare with the live project: no SUPABASE_ACCESS_TOKEN in the environment " +
          "and no Management API token in .freebuff/get-keys.cjs. Run with --offline to check only the files.",
      );
      return 2;
    }
    const ref = projectRef();
    try {
      recorded = await fetchRecordedVersions(ref, token);
    } catch (error) {
      console.error(`cannot read supabase_migrations.schema_migrations for ${ref}: ${error.message}`);
      return 2;
    }

    const fileVersions = new Set(scan.files.map((entry) => entry.version));
    const liveVersions = new Set(recorded);
    const unapplied = [...fileVersions].filter((version) => !liveVersions.has(version)).sort();
    const unreproducible = [...liveVersions].filter((version) => !fileVersions.has(version)).sort();

    console.log(`live project ${ref} records ${liveVersions.size} version(s)`);
    if (unapplied.length) {
      findings.push(
        `${summarise("migration file(s) with no row in schema_migrations", unapplied)} — ` +
          "applied by hand, so `db push` would replay them",
      );
    }
    if (unreproducible.length) {
      findings.push(
        `${summarise("recorded version(s) with no migration file", unreproducible)} — ` +
          "history claims objects this checkout cannot rebuild",
      );
    }
  }

  for (const finding of findings) console.log(`FAIL  ${finding}`);

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          files: scan.files.length,
          recorded: recorded ? recorded.length : null,
          baselined: [...baseline.versions.keys()],
          findings,
          notes,
        },
        null,
        2,
      ),
    );
  }

  if (findings.length) {
    console.log(`\nmigration history: ${findings.length} finding(s)`);
    return 1;
  }
  console.log(
    recorded
      ? `\nmigration history: files and records agree (${scan.files.length} files, ${recorded.length} records, no duplicate timestamps)`
      : `\nmigration history: files are consistent (${scan.files.length} files, records not checked)`,
  );
  return 0;
}

main()
  .then((code) => process.exit(code))
  .catch((error) => {
    console.error(`check-migrations: ${error.message}`);
    process.exit(2);
  });
