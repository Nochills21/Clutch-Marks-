#!/usr/bin/env node
/**
 * The three-board coverage gate.
 *
 *   node .freebuff/probe-board-matrix.cjs                 # whole matrix; exit 1 while any cell is missing
 *   node .freebuff/probe-board-matrix.cjs --only biology/AS/excel   # typo-safe: exact keys
 *   node .freebuff/probe-board-matrix.cjs --spine         # only asserts every subject_level has a board
 *   node .freebuff/probe-board-matrix.cjs --json out.json
 *   node .freebuff/probe-board-matrix.cjs --self-test     # prove the classifier still rejects a gap
 *
 * The target is fixed by the product, not by the database: Maths, Physics,
 * Chemistry, Biology and Computer Science each at IGCSE/AS/A2 under Cambridge,
 * Edexcel and OxfordAQA, and English at IGCSE under the same three. That is 48
 * cells. A cell is covered only when one subject_level row carries its board,
 * is active, has at least one topic, and every one of those topics has a
 * `material_type = 'notes'` row.
 *
 * Why this is separate from `gate-notes-depth.cjs`: presence and quality fail
 * for different reasons. This probe answers "does the cell exist and does every
 * topic have notes"; the depth gate answers "is each note good enough to sell".
 * A cell can be present and below the bar, and the two reports must not hide
 * that from each other.
 *
 * Read-only: SELECTs only, no writes.
 */
const fs = require("fs");
const { sql } = require("./lib/supabase.cjs");
const SPEC = require("./edexcel-igcse-spec.cjs");

const BOARDS = [
  { key: "cambridge", label: "Cambridge" },
  { key: "edexcel", label: "Edexcel" },
  { key: "oxfordaqa", label: "OxfordAQA" },
];

const SUBJECTS = [
  { family: "mathematics", label: "Maths", levels: ["IGCSE", "AS", "A2"] },
  { family: "physics", label: "Physics", levels: ["IGCSE", "AS", "A2"] },
  { family: "chemistry", label: "Chemistry", levels: ["IGCSE", "AS", "A2"] },
  { family: "biology", label: "Biology", levels: ["IGCSE", "AS", "A2"] },
  { family: "computer-science", label: "Computer Science", levels: ["IGCSE", "AS", "A2"] },
  { family: "english", label: "English", levels: ["IGCSE"] },
];

/** Same folding rule as `subjectCatalogue.ts` and `subjectCards.ts`. */
const familyOf = (slug) =>
  slug.startsWith("english-") ? "english" : slug.replace(/-(oxfordaqa|ial|cambridge|edexcel)$/, "");

/** OL and IGCSE are the same qualification; the matrix has one IGCSE cell. */
const levelKey = (level) => (String(level).toUpperCase() === "OL" ? "IGCSE" : String(level).toUpperCase());

function evaluate(rows) {
  const seen = new Map();
  const duplicates = [];

  for (const row of rows) {
    const family = familyOf(row.slug);
    const level = levelKey(row.level);
    const board = row.board || null;
    const key = `${family}/${level}/${board}`;
    const cell = {
      key,
      family,
      level,
      board,
      subjectSlug: row.slug,
      active: row.active === true || row.active === "true",
      topics: Number(row.topics || 0),
      notes: Number(row.notes || 0),
      reasons: [],
    };
    if (!cell.board) cell.reasons.push("board is null");
    else if (!BOARDS.some((b) => b.key === cell.board)) cell.reasons.push(`unknown board "${cell.board}"`);
    else if (duplicates.some((d) => d.key === key)) cell.reasons.push("duplicate subject_level rows");
    else if (!cell.active) cell.reasons.push("level is inactive");
    else if (cell.topics === 0) cell.reasons.push("no topics");
    else if (cell.notes < cell.topics) cell.reasons.push(`${cell.notes}/${cell.topics} topics have notes`);

    // The Edexcel IGCSE cells carry the specification's full topic list. Four
    // strand notes are a seed, not coverage, so the cell is red until every
    // named topic exists and the level has no extra seed topics left over.
    const spec = SPEC.CELLS[key];
    if (spec && Array.isArray(row.topic_slugs)) {
      const actual = new Set(row.topic_slugs);
      const missing = spec.filter((topic) => !actual.has(topic.slug)).map((topic) => topic.slug);
      if (missing.length) cell.reasons.push(`missing spec topics: ${missing.join(", ")}`);
      if (cell.topics !== spec.length) {
        cell.reasons.push(`${cell.topics} topics, spec lists ${spec.length}`);
      }
    }

    if (seen.has(key)) {
      if (!duplicates.some((d) => d.key === key)) duplicates.push({ key, rows: [seen.get(key).subjectSlug, row.slug] });
      const first = seen.get(key);
      first.reasons = [...new Set([...first.reasons, "duplicate subject_level rows"])];
      continue;
    }
    seen.set(key, cell);
  }

  const covered = [];
  const missing = [];
  for (const subject of SUBJECTS) {
    for (const level of subject.levels) {
      for (const board of BOARDS) {
        const key = `${subject.family}/${level}/${board.key}`;
        const cell = seen.get(key);
        if (cell && cell.reasons.length === 0) {
          covered.push({ ...cell, label: subject.label, boardLabel: board.label });
        } else {
          missing.push({
            key,
            label: subject.label,
            family: subject.family,
            level,
            board: board.key,
            boardLabel: board.label,
            reasons: cell ? cell.reasons : ["no subject_level row"],
          });
        }
      }
    }
  }

  const expected = new Set(SUBJECTS.flatMap((s) => s.levels.map((l) => `${s.family}/${l}`)));
  const unexpected = [...seen.values()].filter((cell) => !expected.has(`${cell.family}/${cell.level}`));

  return { seen, covered, missing, duplicates, unexpected, total: covered.length + missing.length };
}

function print(report) {
  for (const subject of SUBJECTS) {
    console.log(`\n${subject.label}`);
    for (const level of subject.levels) {
      for (const board of BOARDS) {
        const key = `${subject.family}/${level}/${board.key}`;
        const cell = report.seen.get(key);
        const mark = cell && cell.reasons.length === 0 ? "OK  " : "MISS";
        const detail =
          cell && cell.reasons.length === 0
            ? `${cell.topics} topics / ${cell.notes} notes`
            : cell
              ? cell.reasons.join("; ")
              : "no subject_level row";
        console.log(`  ${mark} ${level.padEnd(6)} ${board.label.padEnd(10)} ${detail}`);
      }
    }
  }
  for (const cell of report.duplicates) console.log(`\nDUPLICATE ${cell.key}: ${cell.rows.join(" + ")}`);
  for (const cell of report.unexpected) console.log(`\nUNEXPECTED ${cell.key} (${cell.subjectSlug})`);
  console.log(`\n${report.covered.length}/${report.total} cells covered · ${report.missing.length} missing`);
  if (report.missing.length) {
    console.log("missing:");
    for (const cell of report.missing) console.log(`  ${cell.key} — ${cell.reasons.join("; ")}`);
  }
}

const selfTest = () => {
  const row = (slug, level, board, active, topics, notes) => ({ slug, level, board, active, topics, notes });
  const full = [];
  for (const subject of SUBJECTS) {
    for (const level of subject.levels) {
      for (const board of BOARDS) full.push(row(`${subject.family}-${board.key}`, level, board.key, true, 4, 4));
    }
  }
  // English lives on suffixed slugs, so the family fold is exercised by the above;
  // one cell is then removed to prove the probe notices.
  const gap = full.filter((r) => !(r.slug === "biology-edexcel" && r.level === "AS"));
  const fullReport = evaluate(full);
  const gapReport = evaluate(gap);

  const nullBoard = evaluate([row("biology-edexcel", "AS", null, true, 4, 4)]);
  const spec = SPEC.CELLS["mathematics/IGCSE/edexcel"];
  const missingSpec = evaluate([
    {
      ...row("mathematics-edexcel", "IGCSE", "edexcel", true, spec.length, spec.length),
      topic_slugs: spec.slice(1).map((topic) => topic.slug),
    },
  ]);
  const checks = [
    ["a complete catalogue reads 48/48", fullReport.covered.length === 48 && fullReport.missing.length === 0],
    [
      "a removed cell is reported as missing",
      gapReport.covered.length === 47 && gapReport.missing.length === 1 && gapReport.missing[0].key === "biology/AS/edexcel",
    ],
    [
      "a null board is refused",
      nullBoard.seen.get("biology/AS/null")?.reasons.includes("board is null") === true,
    ],
  ];
  checks.push([
    "a topic without notes is refused",
    evaluate([row("biology-edexcel", "AS", "edexcel", true, 4, 3)]).missing.some((m) => /3\/4/.test(m.reasons.join(" "))),
  ]);
  checks.push([
    "an inactive level is refused",
    evaluate([row("biology-edexcel", "AS", "edexcel", false, 4, 4)]).missing.some((m) => m.reasons.includes("level is inactive")),
  ]);
  checks.push([
    "a missing specification topic is refused",
    missingSpec.missing.some((m) => m.reasons.some((reason) => reason.startsWith("missing spec topics:"))),
  ]);

  let failed = 0;
  for (const [name, ok] of checks) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
    if (!ok) failed++;
  }
  console.log(`\nself-test: ${checks.length - failed}/${checks.length}`);
  process.exit(failed ? 1 : 0);
};

async function load() {
  return sql(`
    select s.slug,
           s.name,
           sl.level::text as level,
           sl.board,
           sl.is_active as active,
           (select count(*) from public.topics t where t.subject_level_id = sl.id) as topics,
           (select coalesce(json_agg(t.slug order by t.sort_order), '[]'::json)
              from public.topics t where t.subject_level_id = sl.id) as topic_slugs,
           (select count(*) from public.study_materials m
              join public.topics t on t.id = m.topic_id
             where t.subject_level_id = sl.id and m.material_type = 'notes') as notes
      from public.subject_levels sl
      join public.subjects s on s.id = sl.subject_id
     order by s.slug, sl.level::text
  `);
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes("--self-test")) return selfTest();

  const onlyIndex = argv.indexOf("--only");
  const only = onlyIndex >= 0 ? argv[onlyIndex + 1] : null;
  const spine = argv.includes("--spine");
  const jsonIndex = argv.indexOf("--json");
  const jsonPath = jsonIndex >= 0 && argv[jsonIndex + 1] && !argv[jsonIndex + 1].startsWith("--") ? argv[jsonIndex + 1] : null;

  const rows = await load();
  const report = evaluate(rows);

  if (spine) {
    const nulls = rows.filter((r) => !r.board);
    console.log(`subject_levels rows: ${rows.length} · with a board: ${rows.length - nulls.length} · null: ${nulls.length}`);
    for (const row of nulls) console.log(`  NULL  ${row.slug} ${row.level}`);
    console.log(`covered cells: ${report.covered.length}/${report.total}`);
    if (nulls.length) process.exit(1);
    return;
  }

  if (only) {
    const [family, level, board] = only.split("/");
    const key = `${family}/${String(level).toUpperCase()}/${board}`;
    const cell = report.seen.get(key);
    if (!cell) {
      console.log(`MISS ${key} — no subject_level row`);
      process.exit(1);
    }
    console.log(`${cell.reasons.length ? "MISS" : "OK  "} ${key} — ${cell.reasons.length ? cell.reasons.join("; ") : `${cell.topics} topics / ${cell.notes} notes`}`);
    process.exit(cell.reasons.length ? 1 : 0);
  }

  print(report);
  const payload = {
    generated: new Date().toISOString(),
    total: report.total,
    covered: report.covered.map((c) => c.key),
    missing: report.missing.map((c) => ({ key: c.key, reasons: c.reasons })),
    duplicates: report.duplicates,
    unexpected: report.unexpected.map((c) => c.key),
  };
  if (jsonPath) {
    fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2));
    console.log(`\nwrote ${jsonPath}`);
  }
  process.exit(report.missing.length ? 1 : 0);
}

main().catch((error) => {
  console.error(`probe-board-matrix: ${error.message}`);
  process.exit(2);
});
