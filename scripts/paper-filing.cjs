#!/usr/bin/env node
/**
 * The one check every past_papers writer runs before it writes.
 *
 *   const { loadIndex, checkFiling, assertFiling } = require("./lib/paper-filing.cjs");
 *   const index = await loadIndex();
 *   const verdict = checkFiling({ subject_slug, level, title, paper_number, topic_id, source_url }, index);
 *   if (!verdict.ok) throw new Error(`${verdict.code}: ${verdict.reason}`);
 *
 *   node scripts/paper-filing.cjs --self-test   # offline, no database or credentials
 *
 * Why: the archive's worst rows did not come from bad data, they came from a
 * writer that never asked whether the paper belonged where it was putting it.
 * `pmt-bulk-ingest.cjs` declared the Edexcel IAL Maths/Physics pages with the
 * Cambridge subject slugs (`mathematics`, `physics`) and the wrong levels, so
 * 354 IAL papers were filed under Cambridge AS/A2 — `audit-archive-paper-numbers`
 * later had to quarantine them. Nothing in the insert path compared the board or
 * paper the title names against the level it was going into, so nothing refused.
 * A paper can also be filed under the wrong *topic*: the round-robin in
 * `link-past-paper-topics.sql` gave paper #k the k-th topic, which files a Paper 1
 * row under a Paper 2 topic.
 *
 * This file is the tracked copy, and it is deliberately pure: `checkFiling(row,
 * index)` takes an index and decides, and the self-test builds a small index by
 * hand. That is why `npm run check:paper-filing` can run inside `verify` on a
 * clean clone with no `.env` and no Supabase token. The loader that builds the
 * index from the live database lives in `.freebuff/lib/paper-filing.cjs`, which
 * re-exports everything here plus `loadIndex`; the ingest scripts use that one.
 */
const { expectedForTopic, hasEdexcelMap } = require("./paper-units.cjs");

/** Coarse board families — mirrors `BOARD_WORDS` in the archive audit. */
const BOARD_WORDS = [
  [/oxford\s*aqa|oxfordaqa/i, "oxfordaqa"],
  [/\baqa\b/i, "aqa"],
  [/cambridge|caie|\bcie\b/i, "cambridge"],
  [/edexcel|pearson/i, "edexcel"],
];

const text = (v) => (v == null ? "" : String(v));

function boardClaimed(value) {
  for (const [pattern, board] of BOARD_WORDS) if (pattern.test(value)) return board;
  return null;
}

/**
 * The board a row claims. The title is prose written for a student and wins;
 * URLs are only a fallback, and only the part after the origin — mirrors such as
 * `pastpapers.papacambridge.com` carry a board's name in the *host* while serving
 * another board's files, and reading the host is what let Edexcel rows pass as
 * Cambridge here.
 */
function boardClaimOf(row) {
  const fromTitle = boardClaimed(text(row.title));
  if (fromTitle) return fromTitle;
  for (const url of [row.source_url, row.official_paper_url, row.paper_url]) {
    const value = text(url);
    if (!value) continue;
    const path = value.replace(/^https?:\/\/[^/]+/i, "");
    const claimed = boardClaimed(path);
    if (claimed) return claimed;
  }
  return null;
}

/** Mirrors `normalisePaper` in frontend/src/lib/paperFilter.ts and the audit. */
function paperLabel(raw) {
  const value = text(raw).replace(/\s+/g, " ").trim();
  if (!value) return "";
  const withoutVariant = value.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const paper = withoutVariant.match(/^paper\s*([0-9]+|[ivx]+)$/i);
  if (paper) return `Paper ${paper[1].toUpperCase()}`;
  const unit = withoutVariant.match(/^u\s*([0-9]+)$/i);
  if (unit) return `Unit ${unit[1]}`;
  return withoutVariant;
}

/**
 * The paper the row's own words name, as the archive labels it. The title is
 * prose and wins; file names and codes follow. Returns null rather than guessing.
 */
function paperClaimed(row) {
  const sources = [row.title, row.official_paper_url, row.source_url, row.paper_number];
  for (const source of sources) {
    const value = text(source);
    if (!value) continue;
    // Only the sciences encode a unit as the last digit (WPH11 = Unit 1). An IAL
    // Maths module code does not: WMA13 is Pure Mathematics P3, WST02 is S2 and
    // WME01 is M1, so reading the digit there invents "Unit 3" for a P3 row.
    const edexcelUnit = value.match(/\bw(?:ph|bi|ch)\d(\d)\b/i);
    if (edexcelUnit) return `Unit ${edexcelUnit[1]}`;
    const unit = value.match(/\bunit[\s-]*(\d)\b/i);
    if (unit) return `Unit ${unit[1]}`;
    const paper = value.match(/\bpaper[\s-]*(\d)([a-z])?(?![0-9/])/i);
    if (paper) return `Paper ${paper[1]}${paper[2] ? paper[2].toUpperCase() : ""}`;
    const carousel = value.match(/question-paper-(\d)\d\.pdf/i);
    if (carousel) return `Paper ${carousel[1]}`;
    const module = value.match(/\b(?:pure mathematics|mechanics|statistics|further pure)\s+(p|m|s|fp)(\d)\b/i);
    if (module) return `${module[1].toUpperCase()}${module[2]}`;
  }
  return null;
}

const unitToken = (value) => text(value).toUpperCase().replace(/^(UNIT|U|PAPER)\s*/, "").trim();

/**
 * A tier or variant suffix on one side only still names the same paper.
 * AQA GCSE serves `Paper 1F`/`Paper 1H`; the title says `Paper 1 (Foundation)`
 * and `paperLabel` keeps only `Paper 1`. Edexcel IGCSE Physics serves `Paper 1`
 * and the title says `Paper 1P`. An optioned paper keeps its bracket, so
 * `Paper 2 (Option A)` is not folded into `Paper 2`.
 */
const basePaper = (label) => {
  const match = text(label).match(/^Paper\s*(\d+)[A-Z]$/i);
  return match ? `Paper ${match[1]}` : text(label);
};

/** The tier the row itself names, if any. */
function tierOf(row) {
  const prose = `${text(row.title)} ${text(row.paper_number)}`.toLowerCase();
  if (/\bfoundation\b/.test(prose)) return "F";
  if (/\bhigher\b/.test(prose)) return "H";
  if (/\bcore\b/.test(prose)) return "C";
  if (/\bextension\b/.test(prose)) return "E";
  return null;
}

/**
 * Is this paper one the level serves? A named tier must be the tier served;
 * a bare number is served by whichever tier/variant the level publishes.
 */
function paperServed(claim, papers, tier) {
  const label = paperLabel(claim);
  if (papers.has(label)) return true;
  // Compare on the base paper, so `Paper 1` meets `Paper 1F` and `Paper 1P`
  // meets `Paper 1` — in either direction.
  const base = basePaper(label);
  const served = [...papers];
  if (!served.some((value) => basePaper(value) === base)) return false;
  if (!tier) return true;
  if (papers.has(`${base}${tier}`)) return true;
  // The row names a tier this level does not publish. A level serving only the
  // bare paper is not tiered, so that is still the same paper.
  return !served.some((value) => value !== base && basePaper(value) === base);
}

/**
 * Does this row belong where it is being written?
 * Returns { ok: true } or { ok: false, code, reason }.
 */
function checkFiling(row, index) {
  const slug = text(row.subject_slug).toLowerCase();
  const levelName = text(row.level).toUpperCase();
  const level = index.levels.get(`${slug}|${levelName}`);
  if (!level) return { ok: false, code: "unknown-level", reason: `no subject_levels row for ${slug}/${levelName}` };

  const board = boardClaimOf(row);
  if (board && level.board && board !== level.board) {
    return {
      ok: false,
      code: "foreign-board",
      reason: `the row's own title/URL names ${board}, but ${slug}/${levelName} is a ${level.board} level`,
    };
  }

  const paper = paperClaimed(row);
  const papers = index.levelPapers.get(level.id);
  if (paper && papers && papers.size && !paperServed(paper, papers, tierOf(row))) {
    return {
      ok: false,
      code: "unknown-paper",
      reason: `${slug}/${levelName} serves ${[...papers].sort().join(", ")}, not ${paper}`,
    };
  }

  if (row.topic_id) {
    const topic = index.topics.get(text(row.topic_id));
    if (!topic) return { ok: false, code: "unknown-topic", reason: `no topic ${row.topic_id}` };
    if (topic.subject_slug !== slug || topic.level.toUpperCase() !== levelName) {
      return {
        ok: false,
        code: "topic-on-other-level",
        reason: `topic ${topic.slug} is on ${topic.subject_slug}/${topic.level}, not ${slug}/${levelName}`,
      };
    }
    if (paper) {
      const specPapers = index.topicPapers.get(text(row.topic_id));
      let allowed = specPapers && specPapers.size ? [...specPapers] : null;
      if (!allowed && level.board === "edexcel") {
        // The unit maps are keyed by the qualification's subject ("physics"),
        // while the Edexcel levels live on their own subject slugs.
        const base = slug.replace(/-(edexcel|aqa|oxfordaqa|ial|cambridge|oxford)$/, "");
        for (const candidate of [slug, base]) {
          if (!hasEdexcelMap(candidate, levelName)) continue;
          allowed = expectedForTopic(candidate, levelName, topic.slug);
          if (allowed) break;
        }
      }
      if (allowed && allowed.length && !allowed.some((value) => unitToken(value) === unitToken(paper))) {
        // Only refuse when the specification actually says what this paper
        // examines. A synoptic paper (`whole-spec`) covers the course, and a
        // paper whose statements carry no topic at all (Cambridge Paper 4
        // Mechanics) has unknown coverage — neither is evidence against a row.
        const claim = paperLabel(paper);
        const scope = index.paperScope?.get(level.id)?.get(claim);
        const coverage = index.paperTopics?.get(level.id)?.get(claim);
        const unknownCoverage = !coverage || coverage.size === 0;
        if (scope !== "whole-spec" && !unknownCoverage) {
          return {
            ok: false,
            code: "paper-topic-mismatch",
            reason: `${paper} does not examine topic ${topic.slug} (${[...allowed].sort().join(", ")} do)`,
          };
        }
      }
    }
  }

  return { ok: true };
}

function assertFiling(row, index) {
  const verdict = checkFiling(row, index);
  if (!verdict.ok) throw new Error(`${verdict.code}: ${verdict.reason}`);
  return verdict;
}

/* ── self-test ────────────────────────────────────────────────────────────────
 * An index built by hand, so the check is testable without the database. It is
 * shaped exactly like the one `loadIndex` returns: levels keyed
 * `slug|LEVEL`, topics keyed by id, and the two paper Set maps keyed by level id
 * and topic id.
 */
function fixtureIndex() {
  const level = (key, board) => [`${key}`, { id: `lv-${key}`, board, slug: key.split("|")[0], level: key.split("|")[1] }];
  const topic = (id, subject_slug, level, slug) => [id, { id, subject_slug, level, slug }];

  const levels = new Map([
    level("physics|AS", "cambridge"),
    level("physics-edexcel|AS", "edexcel"),
    level("physics-edexcel|A2", "edexcel"),
    level("mathematics|AS", "cambridge"),
    level("mathematics-edexcel|A2", "edexcel"),
    level("mathematics-aqa|GCSE", "aqa"),
    level("chemistry-aqa|GCSE", "aqa"),
    level("physics-edexcel|IGCSE", "edexcel"),
    level("physics-ial|A2", "oxfordaqa"),
    level("computer-science|AS", "cambridge"),
  ]);
  const topics = new Map([
    topic("t-waves", "physics-edexcel", "AS", "waves-and-electricity"),
    topic("t-fields", "physics-edexcel", "A2", "further-mechanics-and-fields"),
    topic("t-s2", "mathematics-edexcel", "A2", "statistics-2"),
    topic("t-mech", "mathematics", "AS", "mechanics"),
    topic("t-syn", "physics-ial", "A2", "physics-options"),
    topic("t-prog", "computer-science", "AS", "programming-and-algorithms"),
    topic("t-db", "computer-science", "AS", "databases"),
  ]);
  const topicByLevelSlug = new Map([
    ["physics-edexcel|AS|waves-and-electricity", "t-waves"],
    ["physics-edexcel|A2|further-mechanics-and-fields", "t-fields"],
    ["mathematics-edexcel|A2|statistics-2", "t-s2"],
    ["mathematics|AS|mechanics", "t-mech"],
    ["physics-ial|A2|physics-options", "t-syn"],
    ["computer-science|AS|programming-and-algorithms", "t-prog"],
    ["computer-science|AS|databases", "t-db"],
  ]);
  // A level's papers are held both ways, because a row may name either form:
  // the spec's code ("P3", "Unit 4") or its printed name ("Pure Mathematics 3
  // (WMA13/01)"). Only building the set from names refused every Edexcel row.
  const levelPapers = new Map([
    ["lv-physics-edexcel|AS", new Set(["Unit 1", "Unit 2", "Unit 3"])],
    ["lv-physics-edexcel|A2", new Set(["Unit 4", "Further Mechanics, Fields and Particles (WPH14/01)"])],
    ["lv-mathematics|AS", new Set(["Paper 1", "Paper 4"])],
    ["lv-mathematics-edexcel|A2", new Set(["P3", "P4", "S2", "Statistics 2 (WST02/01)"])],
    ["lv-mathematics-aqa|GCSE", new Set(["Paper 1F", "Paper 1H", "Paper 2F", "Paper 2H"])],
    ["lv-chemistry-aqa|GCSE", new Set(["Paper 1H"])],
    ["lv-physics-edexcel|IGCSE", new Set(["Paper 1", "Paper 2"])],
    ["lv-physics-ial|A2", new Set(["Paper 1", "Paper 2", "Paper 3"])],
    ["lv-computer-science|AS", new Set(["Paper 1", "Paper 2"])],
  ]);
  const topicPapers = new Map([
    ["t-prog", new Set(["Paper 2"])],
    ["t-db", new Set(["Paper 1"])],
    ["t-fields", new Set(["Unit 4", "Further Mechanics, Fields and Particles (WPH14/01)"])],
    ["t-s2", new Set(["S2", "Statistics 2 (WST02/01)"])],
    ["t-mech", new Set(["Paper 1"])],
    ["t-syn", new Set(["Paper 1", "Paper 2"])],
  ]);
  // What each paper's own statements cover. A paper missing here has unknown
  // coverage, and an empty set says the spec links no topic to it.
  const paperTopics = new Map([
    ["lv-computer-science|AS", new Map([["Paper 1", new Set(["t-db"])], ["Paper 2", new Set(["t-prog"])]])],
    ["lv-mathematics|AS", new Map([["Paper 1", new Set(["t-mech"])], ["Paper 4", new Set()]])],
    ["lv-physics-ial|A2", new Map([["Paper 1", new Set(["t-syn"])], ["Paper 2", new Set(["t-syn"])], ["Paper 3", new Set()]])],
  ]);
  const paperScope = new Map([
    ["lv-physics-ial|A2", new Map([["Paper 3", "whole-spec"]])],
  ]);

  return { levels, topics, topicByLevelSlug, levelPapers, topicPapers, paperTopics, paperScope };
}

const CASES = [
  {
    name: "Edexcel IAL Physics Unit 1 filed under Cambridge AS Physics (what created the 354)",
    row: {
      subject_slug: "physics",
      level: "AS",
      title: "Edexcel IAL Physics — Unit 1: Mechanics and Materials (WPH11/01)",
      paper_number: "U1",
      source_url: "https://pastpapers.papacambridge.com/Edexcel-IAL/physics/WPH11/…",
    },
    expect: "foreign-board",
  },
  {
    name: "a mirror host's name is not the row's board (PMT serving an Edexcel paper to Cambridge)",
    row: {
      subject_slug: "mathematics",
      level: "AS",
      title: "Cambridge International AS Level Mathematics 9709 — Paper 1",
      paper_number: "Paper 1",
      source_url: "https://pmt.physicsandmathstutor.com/download/Edexcel-IAL/papers/qp.pdf",
    },
    expect: "ok",
  },
  {
    name: "the same paper on the level that actually serves it",
    row: { subject_slug: "physics-edexcel", level: "AS", title: "Edexcel IAL Physics — Unit 1: Mechanics and Materials (WPH11/01)", paper_number: "U1" },
    expect: "ok",
  },
  {
    name: "Cambridge 9709 Paper 1 on Cambridge AS Mathematics",
    row: { subject_slug: "mathematics", level: "AS", title: "Cambridge International AS Level Mathematics 9709 — Paper 1: Pure Mathematics 1", paper_number: "Paper 1" },
    expect: "ok",
  },
  {
    name: "a paper the level does not serve",
    row: { subject_slug: "mathematics", level: "AS", title: "Cambridge International AS Level Mathematics 9709 — Paper 7: Further Pure", paper_number: "Paper 7" },
    expect: "unknown-paper",
  },
  {
    name: "AQA GCSE Paper 1 (Foundation) on a level serving Paper 1F/1H",
    row: { subject_slug: "mathematics-aqa", level: "GCSE", title: "AQA GCSE Mathematics 8300 — Paper 1 (Foundation) (8300/1F)", paper_number: "Paper 1" },
    expect: "ok",
  },
  {
    name: "a tier the level does not serve is still refused",
    row: { subject_slug: "chemistry-aqa", level: "GCSE", title: "AQA GCSE Chemistry 8462 — Paper 1 (Foundation) (8462/1F)", paper_number: "Paper 1" },
    expect: "unknown-paper",
  },
  {
    name: "Edexcel IGCSE Paper 1P is the level's Paper 1",
    row: { subject_slug: "physics-edexcel", level: "IGCSE", title: "Edexcel International GCSE Physics — Paper 1P (4PH1/1P)", paper_number: "Paper 1P" },
    expect: "ok",
  },
  {
    name: "a synoptic paper (whole-spec) may point at any topic of its level",
    row: { subject_slug: "physics-ial", level: "A2", title: "OxfordAQA International A-level Physics 9630 — Paper 3: Physics Options", paper_number: "Paper 3", topic: ["physics-ial", "A2", "physics-options"] },
    expect: "ok",
  },
  {
    name: "a paper whose statements carry no topic is not evidence against a row",
    row: { subject_slug: "mathematics", level: "AS", title: "Cambridge International AS Level Mathematics 9709 — Paper 4: Mechanics", paper_number: "Paper 4", topic: ["mathematics", "AS", "mechanics"] },
    expect: "ok",
  },
  {
    name: "a level that does not exist",
    row: { subject_slug: "mathematics", level: "A2", title: "Cambridge International A Level Mathematics 9709 — Paper 1" },
    expect: "unknown-level",
  },
  {
    name: "a Paper 1 row pointed at a topic the level does not have",
    row: { subject_slug: "mathematics", level: "AS", title: "Cambridge International AS Level Mathematics 9709 — Paper 1", paper_number: "Paper 1", topic: ["physics-edexcel", "AS", "waves-and-electricity"] },
    expect: "topic-on-other-level",
  },
  {
    name: "a Paper 1 row filed under a Paper 2 topic (what the topic round-robin did)",
    row: { subject_slug: "computer-science", level: "AS", title: "Cambridge International AS Level Computer Science 9618 — Paper 1: Theory Fundamentals", paper_number: "Paper 1", topic: ["computer-science", "AS", "programming-and-algorithms"] },
    expect: "paper-topic-mismatch",
  },
  {
    name: "the same paper on a topic it does examine",
    row: { subject_slug: "computer-science", level: "AS", title: "Cambridge International AS Level Computer Science 9618 — Paper 1: Theory Fundamentals", paper_number: "Paper 1", topic: ["computer-science", "AS", "databases"] },
    expect: "ok",
  },
  {
    name: "a row that names no board and no paper is not refused",
    row: { subject_slug: "physics", level: "AS", title: "Waves and refraction: practice questions" },
    expect: "ok",
  },
  {
    name: "IAL Maths WMA13 is Pure Mathematics P3, not Unit 3",
    row: { subject_slug: "mathematics-edexcel", level: "A2", title: "Edexcel IAL Maths — Pure Mathematics P3 (WMA13/01)", paper_number: "P3" },
    expect: "ok",
  },
  {
    name: "a spec paper matches by its code as well as its printed name",
    row: { subject_slug: "mathematics-edexcel", level: "A2", title: "Edexcel IAL Maths — Statistics S2 (WST02/01)", paper_number: "S2", topic: ["mathematics-edexcel", "A2", "statistics-2"] },
    expect: "ok",
  },
  {
    name: "an Edexcel A2 unit still matches its printed spec name",
    row: { subject_slug: "physics-edexcel", level: "A2", title: "Edexcel IAL Physics — Unit 4: Further Mechanics, Fields and Particles (WPH14/01)", paper_number: "Unit 4", topic: ["physics-edexcel", "A2", "further-mechanics-and-fields"] },
    expect: "ok",
  },
];

function selfTest() {
  const index = fixtureIndex();
  let failed = 0;
  for (const test of CASES) {
    const { topic, ...rest } = test.row;
    const row = { ...rest };
    if (topic) {
      const [subject, level, slug] = topic;
      const id = index.topicByLevelSlug.get(`${subject}|${level.toUpperCase()}|${slug}`);
      if (!id) {
        console.log(`FAIL  ${test.name} — topic ${topic.join("/")} is missing from the fixture index`);
        failed += 1;
        continue;
      }
      row.topic_id = id;
    }
    const verdict = checkFiling(row, index);
    const got = verdict.ok ? "ok" : verdict.code;
    if (got === test.expect) console.log(`PASS  ${test.name}`);
    else {
      console.log(`FAIL  ${test.name} — expected ${test.expect}, got ${got}${verdict.reason ? ` (${verdict.reason})` : ""}`);
      failed += 1;
    }
  }
  console.log(failed ? `${failed} of ${CASES.length} checks failed` : `${CASES.length}/${CASES.length} filing checks passed`);
  return failed;
}

module.exports = {
  checkFiling,
  assertFiling,
  boardClaimed,
  boardClaimOf,
  paperClaimed,
  paperLabel,
  paperServed,
  basePaper,
  tierOf,
  unitToken,
  fixtureIndex,
  selfTest,
};

if (require.main === module) {
  if (!process.argv.includes("--self-test")) {
    console.log("usage: node scripts/paper-filing.cjs --self-test");
    process.exit(2);
  }
  process.exit(selfTest() ? 1 : 0);
}
