#!/usr/bin/env node
/**
 * Regenerate frontend/src/lib/paperManifest.generated.ts from the live database.
 *
 * The notes library filters by paper, and `study_materials` has no paper column.
 *
 * The mapping comes from the specification (`paper_statements` -> a topic), which
 * is the same source the paper pages render. It used to come from the past-paper
 * archive (`past_papers.topic_id` + `paper_number`), and those two disagree: an
 * archived paper is filed under whichever paper the archive says, which for some
 * subjects is another paper than the spec assigns the topic to. That put
 * "Paper 1" on Programming and Algorithms notes, which Cambridge examines in
 * Paper 2. The archive is still used, but only for papers the spec has no
 * statements for (practical papers), where nothing else says what they cover.
 *
 * A build must not depend on a database (a timeout would publish an empty
 * filter), so the result is committed, like the topic manifest.
 *
 *   node scripts/generate-paper-manifest.cjs            # write the file
 *   node scripts/generate-paper-manifest.cjs --check     # compare, exit 1 on drift
 *
 * The normalisation below must stay identical to `normalisePaper` in
 * `frontend/src/lib/paperFilter.ts`; `paperFilter.test.ts` pins the cases that
 * matter, and this script prints the raw labels it could not map.
 */
const fs = require("fs");
const https = require("https");
const path = require("path");

const REF = "zzliiazovezhxbmfeqco";
const OUT = path.join(__dirname, "..", "frontend", "src", "lib", "paperManifest.generated.ts");

/**
 * Authoritative: which topics each paper's specification points belong to.
 * Every paper is listed, including ones with no statements (practical papers), so
 * an archived paper label can be resolved to the spec paper that owns it.
 */
const SPEC_SQL = `
select json_agg(x order by x.subject_name, x.level, x.paper)::text as manifest
from (
  select s.slug as subject_slug, s.name as subject_name, sl.level, sl.id::text as level_id,
         sp.code as paper, json_agg(distinct ss.topic_id::text) filter (where ss.topic_id is not null) as topics
  from spec_papers sp
  join subject_levels sl on sl.id = sp.subject_level_id
  join subjects s on s.id = sl.subject_id
  left join paper_statements ps on ps.paper_id = sp.id
  left join syllabus_statements ss on ss.id = ps.statement_id
  where s.is_active and sl.is_active
  group by 1, 2, 3, 4, 5
) x;
`;

/** Fallback for papers the spec carries no statements for — practical papers. */
const ARCHIVE_SQL = `
select json_agg(x order by x.subject_name, x.level, x.paper)::text as manifest
from (
  select s.slug as subject_slug, s.name as subject_name, sl.level, sl.id::text as level_id,
         p.paper_number as paper, json_agg(distinct p.topic_id::text) as topics
  from past_papers p
  join topics t on t.id = p.topic_id
  join subject_levels sl on sl.id = t.subject_level_id
  join subjects s on s.id = sl.subject_id
  where coalesce(p.paper_number, '') <> ''
    and coalesce(t.slug, '') <> ''
    and s.is_active and sl.is_active
  group by 1, 2, 3, 4, 5
) x;
`;

function readToken() {
  if (process.env.SUPABASE_ACCESS_TOKEN) return process.env.SUPABASE_ACCESS_TOKEN;
  try {
    return (fs.readFileSync(path.join(__dirname, "..", ".freebuff", "get-keys.cjs"), "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
  } catch {
    return undefined;
  }
}

function query(sql, token) {
  const body = JSON.stringify({ query: sql });
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api.supabase.com",
        path: `/v1/projects/${REF}/database/query`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => {
          const clean = data.replace(/[\u0000-\u001f]/g, " ");
          if (res.statusCode !== 200 && res.statusCode !== 201) return reject(new Error(`HTTP ${res.statusCode}: ${clean.slice(0, 400)}`));
          try {
            resolve(JSON.parse(clean));
          } catch {
            reject(new Error(`Unparseable response: ${clean.slice(0, 400)}`));
          }
        });
      },
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

/** Mirrors `normalisePaper` in frontend/src/lib/paperFilter.ts. */
function normalisePaper(raw) {
  const text = String(raw ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const withoutVariant = text.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const match = withoutVariant.match(/^paper\s*([0-9]+|[ivx]+)$/i);
  if (match) return `Paper ${match[1].toUpperCase()}`;
  // AQA shorthand: Physics A2 stores "U6" beside "Unit 4"/"Unit 5" for the same
  // course. Mirrors `normalisePaper` in frontend/src/lib/paperFilter.ts.
  const unit = withoutVariant.match(/^u\s*([0-9]+)$/i);
  if (unit) return `Unit ${unit[1]}`;
  // "Paper 1C" / "Paper 2E" are genuinely different papers (Core/Extension).
  return withoutVariant;
}

function build(specRows, archiveRows) {
  const levels = new Map();
  const unmapped = new Set();

  const entryFor = (row) => {
    const key = row.level_id;
    const entry =
      levels.get(key) ??
      { levelId: row.level_id, subjectSlug: row.subject_slug, subjectName: row.subject_name, level: row.level, papers: {} };
    levels.set(key, entry);
    return entry;
  };

  const add = (entry, paper, topics) => {
    const merged = new Set(entry.papers[paper] ?? []);
    for (const id of topics ?? []) merged.add(id);
    entry.papers[paper] = [...merged].sort();
  };

  // Every spec paper, by normalised label, with an exact code to resolve against.
  const specByLabel = new Map();
  const specByCode = new Map();

  for (const row of specRows) {
    const label = normalisePaper(row.paper);
    if (!label) {
      unmapped.add(String(row.paper));
      continue;
    }
    const entry = entryFor(row);
    const papers = row.topics ?? [];
    const spec = { code: row.paper, label, hasStatements: papers.length > 0 };
    const key = entry.levelId + "|" + label;
    specByLabel.set(key, [...(specByLabel.get(key) ?? []), spec]);
    specByCode.set(entry.levelId + "|" + row.paper, spec);
    // Normalised, because `paperFilter` normalises before it reads: an optioned
    // paper ("Paper 2 (Option A)") is one paper as far as the library is
    // concerned, and keeping the parenthetical here would be a label the filter
    // silently rewrites into a second "Paper 2" entry.
    if (spec.hasStatements) add(entry, label, papers);
  }

  let archiveUsed = 0;
  let archiveDropped = 0;
  let ambiguous = 0;
  const ambiguousLabels = new Set();
  const archiveOnly = new Map(); // levelId -> label -> true

  // The spec wins: an archived paper label whose spec paper has statements is
  // ignored outright. Only a paper without statements (practical papers) may
  // take its topics from the archive, and it keeps the spec's own label so the
  // library and the paper page print the same words.
  for (const row of archiveRows) {
    const label = normalisePaper(row.paper);
    if (!label) {
      unmapped.add(String(row.paper));
      continue;
    }
    const entry = entryFor(row);
    const candidates = specByLabel.get(entry.levelId + "|" + label) ?? [];
    const exact = specByCode.get(entry.levelId + "|" + String(row.paper).trim());

    if (exact) {
      if (exact.hasStatements) {
        archiveDropped++;
        continue;
      }
      archiveUsed++;
      add(entry, exact.code, row.topics);
      continue;
    }

    if (candidates.length === 0) {
      // A paper the spec does not hold at all: its archive label is all we have.
      archiveUsed++;
      add(entry, label, row.topics);
      archiveOnly.set(entry.levelId, { ...(archiveOnly.get(entry.levelId) ?? {}), [label]: true });
      continue;
    }

    if (candidates.length === 1) {
      // "Paper 1 (12)" in the archive is the spec's "Paper 1".
      const [only] = candidates;
      if (only.hasStatements) {
        archiveDropped++;
        continue;
      }
      archiveUsed++;
      add(entry, only.code, row.topics);
      continue;
    }

    // Two spec papers share this label (an optioned paper). Guessing between them
    // would put a note under the wrong option; leaving it untagged is honest.
    ambiguous++;
    ambiguousLabels.add(`${entry.subjectSlug}/${entry.level}: ${row.paper}`);
  }

  // "Paper 1P" in the archive is the spec's "Paper 1" under the board's own
  // code. When an archive-only label covers nothing its spec-named twin does not,
  // it is a duplicate the library would offer as a second, identical filter.
  for (const [levelId, labels] of archiveOnly) {
    const entry = levels.get(levelId);
    if (!entry) continue;
    for (const label of Object.keys(labels)) {
      const topics = entry.papers[label];
      if (!topics) continue;
      const duplicate = Object.entries(entry.papers).some(
        ([other, otherTopics]) =>
          other !== label &&
          !labels[other] &&
          topics.every((id) => otherTopics.includes(id)),
      );
      if (duplicate) {
        delete entry.papers[label];
        archiveDropped++;
      }
    }
  }

  return {
    levels: [...levels.values()].sort(
      (a, b) => a.subjectSlug.localeCompare(b.subjectSlug) || a.level.localeCompare(b.level),
    ),
    unmapped: [...unmapped],
    archiveUsed,
    archiveDropped,
    ambiguous,
    ambiguousLabels: [...ambiguousLabels],
  };
}

function serialise({ levels }) {
  const entries = levels.map(
    (level) =>
      `  { levelId: ${JSON.stringify(level.levelId)}, subjectSlug: ${JSON.stringify(level.subjectSlug)}, ` +
      `subjectName: ${JSON.stringify(level.subjectName)}, level: ${JSON.stringify(level.level)}, papers: ${JSON.stringify(level.papers)} },`,
  );

  const paperCount = levels.reduce((n, level) => n + Object.keys(level.papers).length, 0);
  const topicLinks = levels.reduce(
    (n, level) => n + Object.values(level.papers).reduce((m, topics) => m + topics.length, 0),
    0,
  );

  return `// GENERATED FILE — do not hand-edit.
//
// Which topics each paper examines, per subject+level, derived from
// public.past_papers (a paper row names its topic). The notes library filters by
// paper with this: a note belongs to a paper when its topic has that paper.
//
// \`study_materials\` has no paper column and 589 rows would have to be tagged by
// hand — and re-tagged every time a paper is added. Deriving it means the filter
// cannot disagree with the papers the site actually holds.
//
// Regenerate after importing papers:
//   node scripts/generate-paper-manifest.cjs
//
// Generated: ${new Date().toISOString().slice(0, 10)} · ${levels.length} subject-levels · ${paperCount} papers · ${topicLinks} topic links
export interface PaperManifestEntry {
  /** subject_levels.id, which a study_materials row carries directly. */
  levelId: string;
  subjectSlug: string;
  subjectName: string;
  level: string;
  /** Normalised paper label -> topic ids that paper examines. */
  papers: Record<string, string[]>;
}

export const PAPER_MANIFEST: PaperManifestEntry[] = [
${entries.join("\n")}
];
`;
}

(async () => {
  const token = readToken();
  if (!token) {
    console.error("No Management API token: set SUPABASE_ACCESS_TOKEN or keep .freebuff/get-keys.cjs");
    process.exit(1);
  }
  const parseManifest = (response, label) => {
    const raw = response[0]?.manifest;
    if (!raw) throw new Error(`${label} query returned no rows`);
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!Array.isArray(parsed) || parsed.length === 0) throw new Error(`${label} mapping is empty — refusing to write`);
    return parsed;
  };

  const specRows = parseManifest(await query(SPEC_SQL, token), "spec");
  const archiveRows = parseManifest(await query(ARCHIVE_SQL, token), "archive");

  const built = build(specRows, archiveRows);
  if (built.unmapped.length) console.warn(`unmapped paper labels (kept as-is): ${built.unmapped.join(", ")}`);
  console.log(
    `spec papers: ${specRows.length} · archive labels used for papers with no statements: ${built.archiveUsed}` +
      ` (${built.archiveDropped} archive labels overruled by the spec, ${built.ambiguous} ambiguous labels dropped)`,
  );
  if (built.ambiguousLabels.length) console.warn(`ambiguous paper labels: ${built.ambiguousLabels.join(", ")}`);

  const file = serialise(built);
  const check = process.argv.includes("--check");

  if (check) {
    const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
    const strip = (text) => text.replace(/^\/\/ Generated:.*$/m, "").trim();
    if (strip(current) !== strip(file)) {
      console.error("paper manifest is STALE — run: node scripts/generate-paper-manifest.cjs");
      process.exit(1);
    }
    console.log("paper manifest matches the database");
    return;
  }

  fs.writeFileSync(OUT, file);
  const papers = built.levels.reduce((n, l) => n + Object.keys(l.papers).length, 0);
  console.log(`wrote ${built.levels.length} subject-levels, ${papers} papers to ${path.relative(path.join(__dirname, ".."), OUT)}`);
})().catch((err) => {
  console.error("FAILED:", err.message);
  process.exit(1);
});
