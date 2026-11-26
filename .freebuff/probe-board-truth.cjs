#!/usr/bin/env node
/**
 * Board truth: a note must teach the qualification it is filed under.
 *
 *   node .freebuff/probe-board-truth.cjs                     # every cell; exit 1 on a wrong-board note
 *   node .freebuff/probe-board-truth.cjs --only biology/AS/excel
 *   node .freebuff/probe-board-truth.cjs --json out.json
 *   node .freebuff/probe-board-truth.cjs --self-test
 *
 * Why this exists. Measured 2026-11-17: all 18 Computer Science AS/A2 notes
 * name Edexcel and none names 9618, while every statement they sit on cites
 * Cambridge 9618; three Physics AS notes cite WPH11 the same way. A note that
 * names another board is not a labelling detail — it teaches a different
 * syllabus, and a "three boards" estate full of copied or mis-filed prose is
 * worse than a smaller honest one.
 *
 * The rule applies to the head of the note only (title + first 1,200
 * characters): the opening must name its own board or one of its own
 * specification codes, and must not name another board or another board's
 * code. A body may compare boards later — that is teaching, not filing.
 *
 * Read-only: SELECTs only.
 */
const fs = require("fs");
const { sql } = require("./lib/supabase.cjs");

const BOARDS = ["cambridge", "edexcel", "oxfordaqa"];

const BOARD_WORDS = {
  cambridge: /\bcambridge\b|\bcaie\b|cambridge international/i,
  edexcel: /\bedexcel\b|\bpearson edexcel\b/i,
  oxfordaqa: /\boxford\s?aqa\b|\boxford international\b/i,
};

/**
 * Qualification codes, by board. These are the codes a note is allowed to cite
 * in its own opening; any code from another board's list fails. Only the codes
 * that appear in the estate or are planned in the 3-board programme are listed.
 */
const BOARD_CODES = {
  cambridge: [
    "0580", "9709", "0625", "9702", "0620", "9701", "0610", "9700", "0478", "9618", "0500",
  ],
  edexcel: [
    "4MA1", "4PH1", "4CH1", "4BI1", "4CP0", "4EA1",
    "XMA01", "YMA01", "XPH11", "YPH11", "XCH11", "YCH11", "XBI11", "YBI11",
    "WBI11", "WCH11", "WPH11", "XCP01", "YCP01",
    "9BI0", "9CH0", "9PH0",
  ],
  oxfordaqa: ["9201", "9202", "9203", "9210", "9260", "9280", "9610", "9620", "9630", "9660", "9645"],
};

/**
 * Cells whose statements do not carry a specification code (English has none),
 * or whose row predates the board column. Keyed `family/LEVEL/board`.
 */
const CELL_CODES = {
  "english/IGCSE/cambridge": ["0500"],
  "english/IGCSE/edexcel": ["4EA1"],
  "english/IGCSE/oxfordaqa": ["9280"],
};

const familyOf = (slug) =>
  slug.startsWith("english-") ? "english" : slug.replace(/-(oxfordaqa|ial|cambridge|edexcel)$/, "");
const levelKey = (level) => (String(level).toUpperCase() === "OL" ? "IGCSE" : String(level).toUpperCase());

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const codePattern = (code) => new RegExp(`(^|[^A-Za-z0-9])${escape(code)}([^A-Za-z0-9]|$)`, "i");

function inspect(note) {
  const own = note.board;
  if (!own || !BOARDS.includes(own)) return { ok: false, ownHit: false, foreign: [], reason: `cell board is ${own ?? "null"}` };

  // The rule is about the opening; the loader already truncates, and the
  // truncation is repeated here so every caller (including --self-test) gets
  // the same window.
  const text = `${note.title ?? ""} ${String(note.head ?? "").slice(0, 1200)}`;
  const ownCodes = [...new Set([...(note.codes || []), ...(CELL_CODES[note.key] || []), ...(BOARD_CODES[own] || [])])];
  const ownHit = BOARD_WORDS[own].test(text) || ownCodes.some((code) => codePattern(code).test(text));
  const foreign = BOARDS.filter((board) => board !== own).filter(
    (board) =>
      BOARD_WORDS[board].test(text) ||
      (BOARD_CODES[board] || []).some((code) => codePattern(code).test(text)),
  );

  if (!ownHit) {
    return {
      ok: false,
      ownHit,
      foreign,
      reason: foreign.length
        ? `opening names ${foreign.join(", ")} but not its own qualification`
        : "opening names no board or code of its own qualification",
    };
  }
  if (foreign.length) return { ok: false, ownHit, foreign, reason: `opening names ${foreign.join(", ")}` };
  return { ok: true, ownHit, foreign, reason: "" };
}

async function load() {
  const rows = await sql(`
    select s.slug,
           sl.level::text as level,
           sl.board,
           m.title,
           left(coalesce(m.content, ''), 1200) as head,
           coalesce((
             select json_agg(distinct st.spec_code)
               from public.syllabus_statements st
              where st.subject_level_id = sl.id and st.spec_code is not null
           ), '[]'::json) as codes
      from public.study_materials m
      join public.topics t on t.id = m.topic_id
      join public.subject_levels sl on sl.id = t.subject_level_id
      join public.subjects s on s.id = sl.subject_id
     where m.material_type = 'notes'
     order by s.slug, sl.level::text, t.sort_order
  `);

  return rows.map((row) => {
    const family = familyOf(row.slug);
    const level = levelKey(row.level);
    return {
      ...row,
      family,
      levelKey: level,
      key: `${family}/${level}/${row.board}`,
      codes: Array.isArray(row.codes) ? row.codes : JSON.parse(row.codes || "[]"),
    };
  });
}

function reportFor(notes, only = null) {
  const cells = new Map();
  for (const note of notes) {
    if (only && note.key !== only) continue;
    const cell = cells.get(note.key) ?? { key: note.key, total: 0, failures: [] };
    const verdict = inspect(note);
    cell.total++;
    if (!verdict.ok) cell.failures.push({ topic: note.topic ?? "", title: note.title, reason: verdict.reason });
    cells.set(note.key, cell);
  }
  const failing = [...cells.values()].filter((cell) => cell.failures.length > 0);
  return { cells: [...cells.values()], failing };
}

function selfTest() {
  const note = (board, title, head, codes = []) => ({ board, title, head, codes, key: "" });
  const checks = [
    ["own board + code passes", inspect(note("cambridge", "A Level Physics: Kinematics", "Cambridge International 9702 (2025–2027).", ["9702"])).ok],
    ["a foreign board fails", !inspect(note("cambridge", "A Level Physics: Kinematics", "Edexcel International A Level Physics WPH11.")).ok],
    ["a foreign code fails", !inspect(note("cambridge", "Kinematics", "This note follows 4PH1 Unit 1.")).ok],
    ["no board at all fails", !inspect(note("cambridge", "Kinematics", "Motion in a straight line, explained from first principles.")).ok],
    ["comparison outside the opening passes", inspect(note("cambridge", "Kinematics", `Cambridge 9702. ${"Motion. ".repeat(200)} Unlike Edexcel, the paper expects units in every answer.`, ["9702"])).ok],
    ["null board fails", !inspect(note(null, "Kinematics", "Cambridge 9702.")).ok],
  ];
  let failed = 0;
  for (const [name, ok] of checks) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
    if (!ok) failed++;
  }
  console.log(`\nself-test: ${checks.length - failed}/${checks.length}`);
  process.exit(failed ? 1 : 0);
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes("--self-test")) return selfTest();

  const onlyIndex = argv.indexOf("--only");
  const only = onlyIndex >= 0 ? argv[onlyIndex + 1] : null;
  const jsonIndex = argv.indexOf("--json");
  const jsonPath = jsonIndex >= 0 && argv[jsonIndex + 1] && !argv[jsonIndex + 1].startsWith("--") ? argv[jsonIndex + 1] : null;

  const notes = await load();
  const key = only ? (only.split("/")[1].toUpperCase() === "OL" ? only.replace("/OL/", "/IGCSE/") : only) : null;
  const { cells, failing } = reportFor(notes, key);

  if (!cells.length) {
    console.log(`MISS ${key ?? "(all)"} — no notes found`);
    process.exit(1);
  }

  let total = 0;
  let bad = 0;
  for (const cell of cells.sort((a, b) => a.key.localeCompare(b.key))) {
    total += cell.total;
    bad += cell.failures.length;
    console.log(`\n${cell.key} — ${cell.total} notes, ${cell.failures.length} wrong-board`);
    for (const failure of cell.failures) console.log(`  ✗ ${failure.topic || failure.title}: ${failure.reason}`);
  }
  console.log(`\n${total - bad}/${total} notes name their own board and no other`);

  if (jsonPath) {
    fs.writeFileSync(
      jsonPath,
      JSON.stringify({ generated: new Date().toISOString(), total, failures: failing.flatMap((c) => c.failures.map((f) => ({ cell: c.key, ...f }))) }, null, 2),
    );
    console.log(`wrote ${jsonPath}`);
  }
  process.exit(bad ? 1 : 0);
}

main().catch((error) => {
  console.error(`probe-board-truth: ${error.message}`);
  process.exit(2);
});
