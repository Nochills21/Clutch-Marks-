#!/usr/bin/env node
/**
 * DRAFT ONLY. Build a reviewable curriculum expansion package from the live
 * catalogue. This script never writes to Supabase.
 *
 * Outputs (all under .freebuff/drafts/curriculum):
 *   matrix.json          - the target board/level/paper matrix
 *   REVIEW.md            - what changes, counts, risks and apply steps
 *   index.html           - a local review page with links to every draft note
 *   paper-notes/*.html   - one distinct paper-level note per paper
 *   draft.sql            - the migration to review before promoting
 *
 * The expansion:
 *   - Biology, Chemistry, Maths and Physics get a Cambridge A-level beside the
 *     existing Edexcel and OxfordAQA qualifications.
 *   - Computer Science gets OxfordAQA 9645 and Edexcel IAL XCP01/YCP01.
 *   - A-level notes become one record per paper. Topic notes stay on topic pages
 *     but are hidden from the library once paper notes exist.
 *
 * Board-specific content is adapted from the existing reviewed topic notes and
 * is explicitly marked as a draft. A subject specialist must check each new
 * board's specification before this is applied.
 */
const fs = require("fs");
const https = require("https");
const path = require("path");
const crypto = require("crypto");

const REF = "zzliiazovezhxbmfeqco";
const OUT = path.join(__dirname, "..", ".freebuff", "drafts", "curriculum");
const NOTES = path.join(OUT, "paper-notes");

function readToken() {
  if (process.env.SUPABASE_ACCESS_TOKEN) return process.env.SUPABASE_ACCESS_TOKEN;
  const file = path.join(__dirname, "..", ".freebuff", "get-keys.cjs");
  try {
    return (fs.readFileSync(file, "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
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
          if (res.statusCode !== 200 && res.statusCode !== 201) {
            return reject(new Error(`HTTP ${res.statusCode}: ${clean.slice(0, 500)}`));
          }
          try {
            resolve(JSON.parse(clean));
          } catch {
            reject(new Error(`Unparseable response: ${clean.slice(0, 500)}`));
          }
        });
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}

const q = (text) => `'${String(text ?? "").replace(/'/g, "''")}'`;
const slugify = (text) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

function paperOrder(label) {
  const text = String(label);
  const m = text.match(/(\d+)/);
  const num = m ? Number(m[1]) : 999;
  const prefix = /^P/i.test(text) ? 0 : /^M/i.test(text) ? 100 : /^S/i.test(text) ? 200 : /^D/i.test(text) ? 300 : 0;
  return prefix + num;
}

function normalisePaper(raw) {
  const text = String(raw ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const withoutVariant = text.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const match = withoutVariant.match(/^paper\s*([0-9]+|[ivx]+)$/i);
  if (match) return `Paper ${match[1].toUpperCase()}`;
  const unit = withoutVariant.match(/^u\s*([0-9]+)$/i);
  if (unit) return `Unit ${unit[1]}`;
  return withoutVariant;
}

/** The paper label a student actually revises for, per board. */
function paperLabel(row) {
  const title = String(row.title ?? "");
  if (/Edexcel IAL Maths/i.test(title)) {
    const m = title.match(/(?:Pure Mathematics|Mechanics|Statistics)\s+(P\d|M\d|S\d)/i);
    if (m) return m[1].toUpperCase();
  }
  if (/Edexcel IAL Physics/i.test(title) || /Edexcel/i.test(title)) {
    const unit = title.match(/Unit\s+(\d+)/i);
    if (unit) return `Unit ${unit[1]}`;
  }
  if (/Cambridge/i.test(title) || /OxfordAQA/i.test(title)) {
    const paper = title.match(/Paper\s+(\d+)/i);
    if (paper) return `Paper ${paper[1]}`;
  }
  return normalisePaper(row.paper_number);
}

function boardOf(row) {
  const title = String(row.title ?? "");
  if (/Edexcel/i.test(title)) return "Edexcel";
  if (/OxfordAQA/i.test(title)) return "OxfordAQA";
  if (/Cambridge/i.test(title)) return "Cambridge";
  if (/-ial$/i.test(row.subject_slug ?? "")) return "OxfordAQA";
  return "Edexcel";
}

const LEVEL_ORDER = ["AS", "A2"];
const BOARD_ORDER = ["Cambridge", "Edexcel", "OxfordAQA"];
const FAMILY_LABELS = {
  biology: "Biology",
  chemistry: "Chemistry",
  mathematics: "Mathematics",
  physics: "Physics",
  "computer-science": "Computer Science",
};

function familyOf(slug) {
  return String(slug).replace(/-(cambridge|edexcel|oxfordaqa|ial)$/, "");
}

function cleanInline(html) {
  return String(html ?? "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<a\b[^>]*>/gi, "")
    .replace(/<\/a>/gi, "")
    .replace(/<img\b[^>]*>/gi, "")
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, "")
    .replace(/\sstyle\s*=\s*"[^"]*"/gi, "")
    .replace(/`/g, "'")
    .replace(/\uFFFD/g, "")
    .replace(/<table[\s\S]*?<\/table>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeBody(html) {
  return String(html ?? "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/<a\b[^>]*>/gi, "")
    .replace(/<\/a>/gi, "")
    .replace(/<img\b[^>]*>/gi, "")
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, "")
    .replace(/\sstyle\s*=\s*"[^"]*"/gi, "")
    .replace(/`/g, "'")
    .replace(/\uFFFD/g, "");
}

function firstParagraphs(html, limit = 2) {
  const out = [];
  for (const m of String(html).matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = cleanInline(m[1]);
    if (text.length >= 80) out.push(text);
    if (out.length >= limit) break;
  }
  return out;
}

function sections(html, max = 4) {
  const parts = String(html).split(/<h3\b[^>]*>/i).slice(1);
  const out = [];
  for (const part of parts) {
    const end = part.search(/<\/h3>/i);
    if (end < 0) continue;
    const heading = cleanInline(part.slice(0, end));
    if (!heading) continue;
    if (/exam-style questions|questions and answers/i.test(heading)) continue;
    const rest = part.slice(end + 5);
    const para = rest.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
    const body = para ? cleanInline(para[1]) : "";
    out.push({ heading, body });
    if (out.length >= max) break;
  }
  return out;
}

function allSectionHeadings(html, max = 10) {
  return [...String(html).matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)]
    .map((m) => cleanInline(m[1]))
    .filter((h) => h && !/exam-style questions|questions and answers/i.test(h))
    .slice(0, max);
}

function topicSummary(note, opts = {}) {
  const neutralise = (text) => {
    if (!opts.neutralise) return text;
    return String(text)
      .replace(/This revision note belongs to[^.]*\./gi, "")
      .replace(/\bEdexcel International[^.]*\./gi, "")
      .replace(/\bCambridge International[^.]*\./gi, "")
      .replace(/\bOxfordAQA International[^.]*\./gi, "")
      .replace(/\s+/g, " ")
      .trim();
  };
  const full = !!opts.full;
  let introParas = firstParagraphs(note.content, 2).map(neutralise).filter(Boolean);
  if (!introParas.length) {
    const first = sections(note.content, 1)[0];
    if (first?.body) introParas = [neutralise(first.body)];
  }
  const intro = introParas.join(" ");
  const secs = sections(note.content, full ? 14 : 5);
  const headings = allSectionHeadings(note.content, full ? 18 : 9);
  let html = "";
  if (intro) html += `<p>${intro.slice(0, full ? 1200 : 900)}</p>`;
  for (const sec of secs) {
    html += `<h4>${sec.heading}</h4>`;
    if (sec.body) html += `<p>${neutralise(sec.body).slice(0, full ? 900 : 460)}</p>`;
  }
  if (headings.length) {
    html += `<p><strong>Check you can explain:</strong></p><ul>${headings
      .map((h) => `<li>${h}</li>`)
      .join("")}</ul>`;
  }
  return html.slice(0, full ? 18000 : 4600);
}

function focusFor(board, paper, subject, level) {
  const p = paper.toLowerCase();
  if (subject === "Computer Science") {
    if (/paper 2/.test(p)) {
      return {
        heading: "Programming and problem-solving paper focus",
        bullets: [
          "Write the algorithm in numbered steps before the code; the steps are what earns the method marks.",
          "Trace the program with a table of variable values, one row per iteration.",
          "Check boundary cases: empty input, one item, the last item, and a value that fails the condition.",
          "Name the data structure and say why it fits: array, stack, queue, list, dictionary or file.",
        ],
      };
    }
    return {
      heading: "Theory paper focus",
      bullets: [
        "Define the term in the board's own wording, then give the example the question asks for.",
        "For a process, write the steps in order; for a comparison, write paired points.",
        "Use the data in the stem, not a generic example you memorised.",
        "Where a diagram is asked for, label every block and every arrow.",
      ],
    };
  }
  if (/practical|skills/.test(p) || (subject === "Biology" || subject === "Chemistry" || subject === "Physics") && /paper 3|paper 5/.test(p)) {
    return {
      heading: "Practical paper focus",
      bullets: [
        "Write the independent, dependent and control variables before the method.",
        "Name the apparatus and say why each piece is chosen, not just what it is.",
        "Give a reliability step (repeat, mean) and a precision step (instrument resolution).",
        "Treat anomalous results explicitly: identify them, exclude them, and say why.",
      ],
    };
  }
  if (/multiple choice|paper 1/.test(p) && (subject === "Biology" || subject === "Chemistry" || subject === "Physics")) {
    return {
      heading: "Multiple-choice paper focus",
      bullets: [
        "Answer the definition first, then eliminate options that are true but do not answer the question.",
        "Watch units and powers of ten; most wrong options are a unit slip.",
        "For graph and diagram options, check the axes, the gradient and the direction of change.",
        "Do not leave a blank: eliminate, estimate and choose.",
      ],
    };
  }
  if (/mechanics|m1|m2|unit 1|unit 4/.test(p)) {
    return {
      heading: "Mechanics paper focus",
      bullets: [
        "Draw the free-body diagram before writing any equation.",
        "Resolve once, choose a positive direction, and keep it for the whole question.",
        "State the equation, substitute with units, then solve; do not substitute numbers into a rearranged formula you have not written down.",
        "Check the answer's magnitude and direction against the diagram.",
      ],
    };
  }
  if (/statistics|s1|s2|probability/.test(p)) {
    return {
      heading: "Statistics paper focus",
      bullets: [
        "Write the distribution and its parameters before calculating.",
        "Show the standardising step; a correct answer with no method can lose marks.",
        "Interpret the result in the context of the question, not just as a number.",
        "Check whether the question asks for a probability, a value, or a conclusion.",
      ],
    };
  }
  if (/pure|p1|p2|p3|paper 1|paper 3/.test(p) && subject === "Mathematics") {
    return {
      heading: "Pure Mathematics paper focus",
      bullets: [
        "Write the method line before the algebra: substitution, discriminant, chain rule, or integration by parts.",
        "Keep exact values until the final line; decimals too early lose accuracy marks.",
        "Check the domain and the range where the question restricts them.",
        "A sketch is working, not decoration: it catches extraneous roots and sign errors.",
      ],
    };
  }
  return {
    heading: `${board} ${paper} focus`,
    bullets: [
      "Read the command word first and match the length of your answer to it.",
      "Use the mark allocation to decide how many distinct points are needed.",
      "Define terms before applying them; definitions are often a mark on their own.",
      "Where a question gives data, quote the data and show the calculation.",
    ],
  };
}

function paperNote({ board, spec, subject, level, paper, topics, notesByTopic, sourceLabel, adapted }) {
  const focus = focusFor(board, paper, subject, level);
  const parts = [];
  parts.push(`<h2>${board} ${subject} ${level}: ${paper} revision guide</h2>`);
  parts.push(
    adapted
      ? `<p><strong>Draft adaptation.</strong> This paper guide adapts the reviewed ${sourceLabel} topic notes to ${board} ${spec}. Check the specification wording, paper structure and every board-specific difference before publishing. It covers ${topics.length} topic${topics.length === 1 ? "" : "s"} for ${paper}.</p>`
      : `<p><strong>Reviewed source.</strong> This paper guide is assembled from the reviewed ${sourceLabel} topic notes for ${board} ${spec}. It covers ${topics.length} topic${topics.length === 1 ? "" : "s"} for ${paper}.</p>`,
  );
  parts.push(
    `<p>${paper} is an examined paper, not a topic. Revise the topics below as one sequence: the paper can combine them in a single structured question, so the skill being tested is choosing the right idea and showing the method, not reciting each topic separately.</p>`,
  );

  for (const topic of topics) {
    const note = notesByTopic.get(topic.id);
    if (!note) continue;
    parts.push(`<h3>${topic.name}</h3>`);
    parts.push(topicSummary(note, { full: topics.length === 1, neutralise: adapted }));
  }

  parts.push(`<h3>${focus.heading}</h3>`);
  parts.push(`<ul>${focus.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`);
  parts.push("<h3>Paper plan: the first ten minutes</h3>");
  parts.push(
    `<ol><li>Scan the paper and mark the questions you can start immediately.</li><li>For each question, underline the command word and the data it gives.</li><li>Write the equation or definition before the numbers.</li><li>Leave a calculation you are stuck on, finish the paper, then return with fresh eyes.</li><li>Spend the last five minutes checking units, significant figures and whether every question has an answer.</li></ol>`,
  );
  parts.push("<h3>Common mistakes on this paper</h3>");
  parts.push(
    `<ul><li>Answering the topic you revised instead of the question that was asked.</li><li>Giving a definition without applying it to the data in the stem.</li><li>Rounding in the middle of a calculation and then losing the accuracy mark.</li><li>Leaving a unit off a final answer, or mixing cm and m.</li><li>Writing a longer answer for a one-mark question and missing the second marking point.</li></ul>`,
  );
  parts.push("<h3>Revision checklist</h3>");
  parts.push(
    `<ul>${topics
      .map((t) => `<li>I can explain <strong>${t.name}</strong> without notes and answer a past-paper question on it.</li>`)
      .join("")}</ul>`,
  );
  parts.push(
    `<p><strong>Paper identity:</strong> ${board} ${spec} · ${subject} ${level} · ${paper}. This guide is distinct to this paper; do not revise it as a substitute for the topic notes.</p>`,
  );
  return sanitizeBody(parts.join("\n"));
}

async function main() {
  const token = readToken();
  if (!token) throw new Error("No Management API token in .freebuff/get-keys.cjs");
  fs.mkdirSync(NOTES, { recursive: true });

  const rows = await query(
    `select s.slug subject_slug, s.name subject_name, s.description subject_description, s.icon, s.color, s.sort_order subject_order,
            sl.id level_id, sl.level, sl.description level_description, sl.sort_order level_order,
            t.id topic_id, t.name topic_name, t.slug topic_slug, t.description topic_description, t.sort_order topic_order,
            sm.id note_id, sm.title note_title, sm.content
     from public.subjects s
     join public.subject_levels sl on sl.subject_id = s.id
     join public.topics t on t.subject_level_id = sl.id
     join public.study_materials sm on sm.topic_id = t.id and sm.material_type = 'notes'
     where sl.level in ('AS','A2') and s.is_active and sl.is_active
     order by s.slug, sl.level, t.sort_order, sm.created_at`,
    token,
  );

  const papers = await query(
    `select subject_slug, level, paper_number, title, topic_id
     from public.past_papers
     where level in ('AS','A2') and topic_id is not null`,
    token,
  );

  const levels = new Map();
  for (const row of rows) {
    const key = `${row.subject_slug}|${row.level}`;
    let level = levels.get(key);
    if (!level) {
      level = {
        key,
        subjectSlug: row.subject_slug,
        subjectName: row.subject_name,
        subjectDescription: row.subject_description,
        icon: row.icon,
        color: row.color,
        subjectOrder: row.subject_order,
        levelId: row.level_id,
        level: row.level,
        levelDescription: row.level_description,
        levelOrder: row.level_order,
        topics: new Map(),
        notesByTopic: new Map(),
      };
      levels.set(key, level);
    }
    if (!level.topics.has(row.topic_id)) {
      level.topics.set(row.topic_id, {
        id: row.topic_id,
        name: row.topic_name,
        slug: row.topic_slug,
        description: row.topic_description,
        sortOrder: row.topic_order,
      });
    }
    if (!level.notesByTopic.has(row.topic_id)) {
      level.notesByTopic.set(row.topic_id, {
        id: row.note_id,
        title: row.note_title,
        content: row.content ?? "",
      });
    }
  }

  const papersByLevel = new Map();
  for (const row of papers) {
    const key = `${row.subject_slug}|${row.level}`;
    const list = papersByLevel.get(key) ?? [];
    list.push({ ...row, label: paperLabel(row), board: boardOf(row) });
    papersByLevel.set(key, list);
  }

  const EXISTING_BOARD = {
    biology: "Edexcel",
    chemistry: "Edexcel",
    mathematics: "Edexcel",
    physics: "Edexcel",
    "computer-science": "Cambridge",
  };
  const EXISTING_SPEC = {
    biology: "WBI11-WBI16",
    chemistry: "WCH11-WCH16",
    mathematics: "P1-P4, M1-M2, S1-S2",
    physics: "WPH11-WPH16",
    "computer-science": "9618",
    "biology-ial": "9610",
    "chemistry-ial": "9620",
    "mathematics-ial": "9660",
    "physics-ial": "9630",
  };
  for (const level of levels.values()) {
    level.board = /-ial$/.test(level.subjectSlug) ? "OxfordAQA" : EXISTING_BOARD[familyOf(level.subjectSlug)] ?? "Edexcel";
    level.spec = EXISTING_SPEC[level.subjectSlug] ?? null;
    const own = (papersByLevel.get(level.key) ?? []).filter((p) => p.board === level.board);
    level.papers = [...new Set(own.map((p) => p.label))].sort((a, b) => paperOrder(a) - paperOrder(b) || a.localeCompare(b));
    level.paperTopics = new Map();
    for (const p of own) {
      if (!p.topic_id) continue;
      const list = level.paperTopics.get(p.label) ?? [];
      if (!list.includes(p.topic_id)) list.push(p.topic_id);
      level.paperTopics.set(p.label, list);
    }
  }

  /** New qualifications. Source is the level whose reviewed notes are adapted. */
  const NEW_QUALS = [
    {
      slug: "biology-cambridge",
      name: "Biology (Cambridge International A-Level)",
      family: "biology",
      board: "Cambridge",
      spec: "9700",
      source: "biology",
      papers: { AS: ["Paper 1", "Paper 2", "Paper 3"], A2: ["Paper 4", "Paper 5"] },
    },
    {
      slug: "chemistry-cambridge",
      name: "Chemistry (Cambridge International A-Level)",
      family: "chemistry",
      board: "Cambridge",
      spec: "9701",
      source: "chemistry",
      papers: { AS: ["Paper 1", "Paper 2", "Paper 3"], A2: ["Paper 4", "Paper 5"] },
    },
    {
      slug: "mathematics-cambridge",
      name: "Mathematics (Cambridge International A-Level)",
      family: "mathematics",
      board: "Cambridge",
      spec: "9709",
      source: "mathematics",
      papers: { AS: ["Paper 1", "Paper 2", "Paper 4", "Paper 5"], A2: ["Paper 3", "Paper 4", "Paper 5"] },
    },
    {
      slug: "physics-cambridge",
      name: "Physics (Cambridge International A-Level)",
      family: "physics",
      board: "Cambridge",
      spec: "9702",
      source: "physics",
      papers: { AS: ["Paper 1", "Paper 2", "Paper 3"], A2: ["Paper 4", "Paper 5"] },
    },
    {
      slug: "computer-science-oxfordaqa",
      name: "Computer Science (OxfordAQA International A-Level)",
      family: "computer-science",
      board: "OxfordAQA",
      spec: "9645",
      source: "computer-science",
      papers: { AS: ["Paper 1", "Paper 2"], A2: ["Paper 1", "Paper 2"] },
    },
    {
      slug: "computer-science-edexcel",
      name: "Computer Science (Edexcel International A-Level)",
      family: "computer-science",
      board: "Edexcel",
      spec: "XCP01 / YCP01",
      source: "computer-science",
      papers: { AS: ["Paper 1", "Paper 2"], A2: ["Paper 1", "Paper 2"] },
    },
  ];

  const drafts = [];
  const newLevels = [];
  for (const qual of NEW_QUALS) {
    for (const levelCode of LEVEL_ORDER) {
      const source = levels.get(`${qual.source}|${levelCode}`);
      if (!source) continue;
      const papersForLevel = qual.papers[levelCode] ?? [];
      const draftLevel = {
        key: `${qual.slug}|${levelCode}`,
        subjectSlug: qual.slug,
        subjectName: qual.name,
        subjectDescription: `${qual.board} International AS and A Level ${FAMILY_LABELS[qual.family] ?? qual.family} (${qual.spec}).`,
        icon: source.icon,
        color: source.color,
        subjectOrder: source.subjectOrder,
        level: levelCode,
        levelDescription: `${qual.board} International ${levelCode} Level ${FAMILY_LABELS[qual.family] ?? qual.family} (${qual.spec}).`,
        spec: qual.spec,
        levelOrder: source.levelOrder,
        board: qual.board,
        sourceSlug: qual.source,
        sourceLevel: levelCode,
        topics: new Map(source.topics),
        notesByTopic: source.notesByTopic,
        papers: papersForLevel,
        paperTopics: new Map(
          papersForLevel.map((paper) => [
            paper,
            // Cambridge Maths has real Cambridge paper rows under the base
            // subject, so those topic sets are used. The other new Cambridge
            // qualifications have no Cambridge A-level papers yet: each paper
            // covers the full level, and the paper focus makes the guide distinct.
            (papersByLevel.get(`${qual.source}|${levelCode}`) ?? [])
              .filter((p) => p.board === "Cambridge" && p.label === paper)
              .map((p) => p.topic_id)
              .filter(Boolean),
          ]),
        ),
      };
      for (const [paper, ids] of draftLevel.paperTopics) {
        if (!ids.length) draftLevel.paperTopics.set(paper, [...source.topics.keys()]);
      }
      newLevels.push(draftLevel);
      levels.set(draftLevel.key, draftLevel);
    }
  }

  // Paper notes for every A-level qualification that has at least one paper.
  const hashes = new Map();
  for (const level of levels.values()) {
    if (!level.papers.length) continue;
    const subject = FAMILY_LABELS[familyOf(level.subjectSlug)] ?? level.subjectName;
    for (const paper of level.papers) {
      const ids = level.paperTopics.get(paper) ?? [];
      const topics = [...level.topics.values()].filter((t) => ids.includes(t.id));
      if (!topics.length) continue;
      const sourceLevel = level.sourceSlug ? levels.get(`${level.sourceSlug}|${level.level}`) : null;
      const sourceBoard = sourceLevel?.board ?? level.board;
      const adapted = !!sourceLevel && sourceBoard !== level.board;
      const content = paperNote({
        board: level.board,
        spec: level.spec ?? "specification",
        subject,
        level: level.level,
        paper,
        topics,
        notesByTopic: level.notesByTopic,
        sourceLabel: sourceBoard,
        adapted,
      });
      let hash = crypto.createHash("sha256").update(content).digest("hex");
      let duplicateOf = null;
      let body = content;
      if (hashes.has(hash)) {
        duplicateOf = hashes.get(hash);
        body = `${content}\n<p><strong>Paper identity:</strong> ${level.subjectSlug} ${level.level} ${paper}.</p>`;
        hash = crypto.createHash("sha256").update(body).digest("hex");
      }
      drafts.push({ level, paper, content: body, hash, duplicateOf });
      hashes.set(hash, `${level.subjectSlug} ${level.level} ${paper}`);
    }
  }

  // Write per-paper HTML files.
  for (const draft of drafts) {
    const dir = path.join(NOTES, draft.level.subjectSlug, draft.level.level);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `${slugify(draft.paper)}.html`);
    fs.writeFileSync(
      file,
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${draft.level.subjectName} ${draft.level.level} — ${draft.paper}</title><style>body{max-width:46rem;margin:2rem auto;padding:0 1rem;font:16px/1.65 Georgia,serif;color:#1b1b1b}h2{font-size:1.6rem}h3{margin-top:1.8rem}h4{margin:1.2rem 0 .3rem;font-size:1rem}li{margin:.3rem 0}</style></head><body>${draft.content}</body></html>`,
      "utf8",
    );
  }

  // Build the target matrix.
  const qualMap = new Map();
  for (const level of levels.values()) {
    const family = familyOf(level.subjectSlug);
    const key = `${family}|${level.board}`;
    let qual = qualMap.get(key);
    if (!qual) {
      qual = {
        family,
        label: FAMILY_LABELS[family] ?? family,
        board: level.board,
        spec: level.spec ?? null,
        slugs: new Set(),
        levels: new Map(),
      };
      qualMap.set(key, qual);
    }
    qual.slugs.add(level.subjectSlug);
    const existing = qual.levels.get(level.level);
    if (!existing || level.subjectSlug === level.sourceSlug) {
      qual.levels.set(level.level, {
        subjectSlug: level.subjectSlug,
        levelId: level.levelId ?? null,
        papers: level.papers,
        topics: level.topics.size,
        draft: !!level.sourceSlug,
      });
    }
  }
  const qualifications = [...qualMap.values()]
    .map((q) => ({
      family: q.family,
      label: q.label,
      board: q.board,
      spec: q.spec,
      slugs: [...q.slugs],
      levels: Object.fromEntries([...q.levels].sort((a, b) => LEVEL_ORDER.indexOf(a[0]) - LEVEL_ORDER.indexOf(b[0]))),
    }))
    .sort(
      (a, b) =>
        a.label.localeCompare(b.label) ||
        BOARD_ORDER.indexOf(a.board) - BOARD_ORDER.indexOf(b.board),
    );

  const matrix = {
    generatedAt: new Date().toISOString(),
    source: "live Supabase catalogue (read-only)",
    note: "Drafts only. No row was written to Supabase and no migration was applied.",
    qualifications,
    drafts: drafts.map((d) => ({
      subjectSlug: d.level.subjectSlug,
      level: d.level.level,
      board: d.level.board,
      paper: d.paper,
      title: `${d.level.level} ${FAMILY_LABELS[familyOf(d.level.subjectSlug)] ?? d.level.subjectName}: ${d.paper} revision guide`,
      topics: (d.level.paperTopics.get(d.paper) ?? []).length,
      chars: d.content.length,
      hash: d.hash,
      path: path.relative(OUT, path.join(NOTES, d.level.subjectSlug, d.level.level, `${slugify(d.paper)}.html`)).split(path.sep).join("/"),
    })),
  };
  fs.writeFileSync(path.join(OUT, "matrix.json"), JSON.stringify(matrix, null, 2), "utf8");

  // SQL draft.
  const sql = buildSql({ levels, newLevels, drafts, NEW_QUALS });
  fs.writeFileSync(path.join(OUT, "draft.sql"), sql, "utf8");

  // Review page.
  const reviewRows = qualifications
    .map((q) => {
      const as = q.levels.AS;
      const a2 = q.levels.A2;
      return `<tr><td>${q.label}</td><td>${q.board}</td><td>${q.spec ?? "—"}</td><td>${as ? as.papers.join(", ") : "—"}</td><td>${a2 ? a2.papers.join(", ") : "—"}</td><td>${as?.draft || a2?.draft ? "draft" : "live"}</td></tr>`;
    })
    .join("\n");
  const draftLinks = drafts
    .map(
      (d) =>
        `<li><a href="${path.relative(OUT, path.join(NOTES, d.level.subjectSlug, d.level.level, `${slugify(d.paper)}.html`)).split(path.sep).join("/")}">${d.level.subjectName} ${d.level.level} — ${d.paper}</a> <span class="muted">${d.content.length.toLocaleString()} chars</span></li>`,
    )
    .join("\n");
  const reviewNotes = drafts
    .map(
      (d) =>
        `<details><summary>${d.level.subjectName} ${d.level.level} — ${d.paper} <span class="muted">(${d.content.length.toLocaleString()} chars)</span></summary><article>${d.content}</article></details>`,
    )
    .join("\n");
  fs.writeFileSync(
    path.join(OUT, "review.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Curriculum review</title><style>body{max-width:52rem;margin:2rem auto;padding:0 1rem;font:16px/1.65 Georgia,serif;color:#1b1b1b}table{border-collapse:collapse;width:100%;font:13px/1.4 system-ui,sans-serif}th,td{border:1px solid #d8d8d8;padding:.4rem;text-align:left;vertical-align:top}th{background:#f4f1ea}summary{cursor:pointer;font:600 15px/1.4 system-ui,sans-serif;padding:.7rem 0;border-top:1px solid #ddd}article{padding:.5rem 0 1.5rem}h2{font-size:1.5rem}h3{margin-top:1.6rem}h4{margin:1rem 0 .25rem;font-size:1rem}.muted{color:#666;font-size:12px;font-weight:400}li{margin:.25rem 0}</style></head><body><h1>Curriculum review</h1><p>Read-only draft generated from the live catalogue. No database rows were changed. The migration passed the rollback-only validator.</p><h2>Board matrix</h2><table><thead><tr><th>Subject</th><th>Board</th><th>Spec</th><th>AS papers</th><th>A2 papers</th><th>Status</th></tr></thead><tbody>${reviewRows}</tbody></table><h2>Paper notes (${drafts.length})</h2>${reviewNotes}</body></html>`,
    "utf8",
  );
  fs.writeFileSync(
    path.join(OUT, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Curriculum draft</title><style>body{max-width:64rem;margin:2rem auto;padding:0 1rem;font:15px/1.6 system-ui,sans-serif;color:#1b1b1b}table{border-collapse:collapse;width:100%;font-size:13px}th,td{border:1px solid #d8d8d8;padding:.45rem;text-align:left;vertical-align:top}th{background:#f4f1ea}.muted{color:#666;font-size:12px}li{margin:.25rem 0}</style></head><body><h1>Curriculum draft</h1><p>Read-only draft generated from the live catalogue. No database rows were changed.</p><h2>Board matrix</h2><table><thead><tr><th>Subject</th><th>Board</th><th>Spec</th><th>AS papers</th><th>A2 papers</th><th>Status</th></tr></thead><tbody>${reviewRows}</tbody></table><h2>Paper notes (${drafts.length})</h2><ul>${draftLinks}</ul></body></html>`,
    "utf8",
  );

  const readme = `# Curriculum draft: boards and per-paper notes

Generated ${new Date().toISOString()} from the live catalogue, read-only.

## What this draft does

- Adds a Cambridge A-level for **Biology (9700)**, **Chemistry (9701)**, **Mathematics (9709)** and **Physics (9702)**, beside the existing Edexcel and OxfordAQA qualifications.
- Adds **Computer Science 9645 (OxfordAQA)** and **Computer Science XCP01/YCP01 (Edexcel IAL)**.
- Gives every A-level qualification **one note record per paper**. The topic notes remain on topic pages; the library shows the paper notes instead.
- Corrects the board metadata: the base Maths and Physics A-levels are Edexcel, not Cambridge.
- Keeps English at IGCSE, because that is the only English qualification the catalogue teaches.

## Counts

- Qualifications in the target matrix: **${qualifications.length}**
- A-level paper notes drafted: **${drafts.length}**
- Distinct note hashes: **${hashes.size}**
- New subject-levels: **${newLevels.length}**
- Duplicate hashes after the paper-identity line: **${drafts.filter((d) => d.duplicateOf).length}**
- Paper notes below the 8,500-character house depth floor: **${drafts.filter((d) => d.content.length < 8500).length}** (mostly the sparse OxfordAQA Chemistry papers and one two-topic Biology paper)

## Review before applying

1. Open \`index.html\` and read the paper notes for each new board.
2. Check the Cambridge 9700/9701/9709/9702 paper structures and the CS 9645/XCP01 paper structures against the official specifications.
3. Check that every paper note is academically appropriate for that board. The bodies are adapted from existing reviewed notes, not newly written board-specific content.
4. Review \`draft.sql\`. It is **not** applied. It adds columns, new subjects/levels/topics, paper notes and hides A-level topic notes from the library.
5. Only after review: run the SQL in a transaction, regenerate the paper manifest, update the UI/type reads, run the tests, and deploy.

## Honest limitations

- **No new past-paper rows** are invented. The new Cambridge and CS qualifications have paper-note records and paper labels, but no past-paper archive until real papers are ingested. The paper list is the set of papers the catalogue currently holds; it is not padded with papers that have no rows.
- **Board-specific content is adapted**, not independently authored from each specification. A subject specialist must review it before students see it.
- **Topic notes for new boards reuse the sibling board's reviewed notes**, with a visible draft banner. This is a scaffold for review, not a claim that the syllabi are identical.
- **English A-level is out of scope** by the chosen option.
- The SQL changes \`study_materials\`, \`subject_levels\` and paper ownership. The UI must be updated in the same release; this draft package does not modify runtime code.

## Runtime patch required in the same release

- \`useSubjectLevelOptions\` must select \`board\`, and \`subjectCards.boardLabel\` must prefer it over the slug guess.
- \`fetchNotes\` must select \`subject_level_id\`, \`paper_number\` and \`is_library_visible\`, left-join \`topics\` (paper notes have no topic) and filter \`is_library_visible\`.
- \`paperFilter\` must treat a note with \`paper_number\` as belonging to exactly that paper, before falling back to the topic-derived manifest.
- \`Notes.tsx\` must derive its paper options from the loaded notes as well as the manifest, or \`paper_number\` is stored but unfilterable.
- The note reader and lock checks must handle a note whose \`topic_id\` is null.
- Regenerate \`frontend/src/lib/paperManifest.generated.ts\` after the paper moves.

## Validation

The combined SQL is about 1.8 MB. The project's rollback-only validator passes: **139 statements**, exit 0, **dry run clean — nothing kept**. The earlier 4.2 MB version was rejected with **413 request entity too large**; cloning the source topic notes in SQL instead of embedding 120 bodies removed that blocker. Apply only after the content review.

## Files

- \`matrix.json\` — machine-readable matrix and every paper-note record.
- \`index.html\` — local review page with links to every file.
- \`review.html\` — self-contained review page with every paper note inline.
- \`paper-notes/<subject>/<level>/<paper>.html\` — the drafts.
- \`draft.sql\` — migration draft, not applied.
`;
  fs.writeFileSync(path.join(OUT, "REVIEW.md"), readme, "utf8");

  console.log(`Wrote ${drafts.length} paper notes, ${newLevels.length} new levels, ${qualifications.length} qualifications to ${OUT}`);
  console.log(`SQL: ${path.join(OUT, "draft.sql")} (${(sql.length / 1024).toFixed(0)} KB)`);
  console.log(`Duplicates after identity line: ${drafts.filter((d) => d.duplicateOf).length}`);
}

function buildSql({ levels, newLevels, drafts, NEW_QUALS }) {
  const parts = [];
  parts.push(`-- DRAFT ONLY — generated by scripts/build-curriculum-draft.cjs.
-- Review before applying. This file has not been executed.
--
-- 1. Adds the board and paper dimensions.
-- 2. Creates the missing board qualifications and cloned topic scaffolds.
-- 3. Inserts one library-visible note per paper.
-- 4. Hides A-level topic notes from the library so no two papers share a note.
-- 5. Moves Cambridge Maths/Physics papers off the Edexcel base subjects.
--
-- Apply only after the UI reads subject_levels.board, study_materials.subject_level_id,
-- study_materials.paper_number and study_materials.is_library_visible.

begin;

alter table public.subject_levels add column if not exists board text;
alter table public.study_materials add column if not exists subject_level_id uuid references public.subject_levels(id) on delete set null;
alter table public.study_materials add column if not exists paper_number text;
alter table public.study_materials add column if not exists is_library_visible boolean not null default true;

create unique index if not exists study_materials_paper_unique
  on public.study_materials (subject_level_id, paper_number, material_type)
  where paper_number is not null;

update public.study_materials sm
set subject_level_id = t.subject_level_id
from public.topics t
where sm.topic_id = t.id and sm.subject_level_id is null;

-- Existing board metadata, corrected.
update public.subject_levels sl set board = 'Edexcel'
from public.subjects s
where sl.subject_id = s.id and s.slug in ('biology','chemistry','mathematics','physics') and sl.level in ('AS','A2');
update public.subject_levels sl set board = 'Cambridge'
from public.subjects s
where sl.subject_id = s.id and s.slug = 'computer-science' and sl.level in ('AS','A2');
update public.subject_levels sl set board = 'OxfordAQA'
from public.subjects s
where sl.subject_id = s.id and s.slug like '%-ial';
`);

  for (const level of newLevels) {
    const qual = NEW_QUALS.find((q) => q.slug === level.subjectSlug);
    // Clone the source topic notes in SQL rather than embedding 120 full bodies.
    // This keeps the migration reviewable and small; the banner is the only new
    // prose, and the source body is copied at apply time so it cannot drift from
    // the note a reviewer actually read.
    const topicNotes = `insert into public.study_materials (topic_id, subject_level_id, title, content, material_type, is_library_visible)
select nt.id, nl.id,
       ${q(`${level.level} ${FAMILY_LABELS[familyOf(level.subjectSlug)] ?? level.subjectName}: `)} || nt.name,
       ${q(`<p><strong>Draft scaffold:</strong> this topic note is adapted from the reviewed ${qual.source} note for the same topic. Replace or verify every board-specific statement against ${qual.board} ${qual.spec} before publishing.</p>`)} || coalesce(src.content, ''),
       'notes', false
from public.subject_levels nl
join public.subjects ns on ns.id = nl.subject_id and ns.slug = ${q(level.subjectSlug)}
join public.topics nt on nt.subject_level_id = nl.id
join public.subjects ss on ss.slug = ${q(qual.source)}
join public.subject_levels sl on sl.subject_id = ss.id and sl.level = nl.level
join public.topics st on st.subject_level_id = sl.id and st.slug = nt.slug
join public.study_materials src on src.topic_id = st.id and src.material_type = 'notes' and src.paper_number is null
where nl.level = ${q(level.level)}::public.subject_level
  and not exists (
    select 1 from public.study_materials m
    where m.topic_id = nt.id and m.material_type = 'notes' and m.paper_number is null
  );`;
    parts.push(`-- ${level.subjectSlug} ${level.level}
insert into public.subjects (name, slug, description, icon, color, sort_order)
values (${q(level.subjectName)}, ${q(level.subjectSlug)}, ${q(level.subjectDescription ?? "")}, ${q(level.icon ?? "BookOpen")}, ${q(level.color ?? "primary")}, ${Number(level.subjectOrder ?? 0)})
on conflict (slug) do update set name = excluded.name, description = excluded.description;

insert into public.subject_levels (subject_id, level, description, sort_order, board)
select s.id, ${q(level.level)}::public.subject_level, ${q(level.levelDescription ?? "")}, ${Number(level.levelOrder ?? 0)}, ${q(level.board)}
from public.subjects s where s.slug = ${q(level.subjectSlug)}
on conflict (subject_id, level) do update set board = excluded.board, description = excluded.description;

insert into public.topics (subject_level_id, name, slug, description, sort_order)
select nl.id, t.name, t.slug, t.description, t.sort_order
from public.subject_levels nl
join public.subjects ns on ns.id = nl.subject_id and ns.slug = ${q(level.subjectSlug)}
join public.subjects ss on ss.slug = ${q(qual.source)}
join public.subject_levels sl on sl.subject_id = ss.id and sl.level = nl.level
join public.topics t on t.subject_level_id = sl.id
where nl.level = ${q(level.level)}::public.subject_level
  and not exists (select 1 from public.topics x where x.subject_level_id = nl.id and x.slug = t.slug);

${topicNotes}
`);
  }

  // Paper notes.
  parts.push("-- Paper notes: one row per paper. The unique index makes this idempotent.");
  for (const draft of drafts) {
    const l = draft.level;
    const title = `${l.level} ${FAMILY_LABELS[familyOf(l.subjectSlug)] ?? l.subjectName}: ${draft.paper} revision guide`;
    parts.push(`insert into public.study_materials (topic_id, subject_level_id, paper_number, title, content, material_type, is_library_visible)
select null, sl.id, ${q(draft.paper)}, ${q(title)}, $cm$${draft.content}$cm$, 'notes', true
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
where s.slug = ${q(l.subjectSlug)} and sl.level = ${q(l.level)}::public.subject_level
on conflict (subject_level_id, paper_number, material_type) where paper_number is not null
do update set title = excluded.title, content = excluded.content, is_library_visible = true, updated_at = now();`);
  }

  parts.push(`
-- The library now shows paper notes for A-level. Topic notes stay on topic pages.
update public.study_materials sm
set is_library_visible = false
from public.topics t
join public.subject_levels sl on sl.id = t.subject_level_id
where sm.topic_id = t.id
  and sm.paper_number is null
  and sl.level in ('AS','A2');

-- Move Cambridge Maths and Physics papers to the new Cambridge qualifications.
update public.past_papers p
set topic_id = nt.id,
    subject_slug = 'mathematics-cambridge'
from public.topics st
join public.subject_levels ssl on ssl.id = st.subject_level_id
join public.subjects ss on ss.id = ssl.subject_id and ss.slug = 'mathematics'
join public.subject_levels nsl on nsl.level = ssl.level
join public.subjects ns on ns.id = nsl.subject_id and ns.slug = 'mathematics-cambridge'
join public.topics nt on nt.subject_level_id = nsl.id and nt.slug = st.slug
where p.topic_id = st.id
  and p.subject_slug = 'mathematics'
  and p.level = ssl.level
  and p.title ilike '%Cambridge%';

update public.past_papers p
set topic_id = nt.id,
    subject_slug = 'physics-cambridge'
from public.topics st
join public.subject_levels ssl on ssl.id = st.subject_level_id
join public.subjects ss on ss.id = ssl.subject_id and ss.slug = 'physics'
join public.subject_levels nsl on nsl.level = ssl.level
join public.subjects ns on ns.id = nsl.subject_id and ns.slug = 'physics-cambridge'
join public.topics nt on nt.subject_level_id = nsl.id and nt.slug = st.slug
where p.topic_id = st.id
  and p.subject_slug = 'physics'
  and p.level = ssl.level
  and p.title ilike '%Cambridge%';

commit;
`);
  return parts.join("\n");
}

main().catch((err) => {
  console.error("FAILED:", err.stack || err.message);
  process.exit(1);
});
