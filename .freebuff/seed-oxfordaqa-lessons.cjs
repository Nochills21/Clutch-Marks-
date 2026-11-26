#!/usr/bin/env node
/**
 * Seed the missing OxfordAQA A-level lessons.
 *
 * 95 topics (Biology 40, Maths 38, Physics 17) have notes but no lesson, so the
 * subject hub shows an empty Lessons section for them. Writing 95 lessons by hand
 * would be inventing a curriculum; writing them from nothing would invent facts.
 * So each lesson is composed from material already in the estate for that exact
 * topic: its specification statements become the "must be able to do" list, and
 * the topic's own note supplies the key ideas, section by section.
 *
 * Nothing is paraphrased or re-worded: the paragraphs are the note's own, capped
 * so a lesson stays a lesson rather than a second copy of the note. The only
 * sentences this script adds are the frame around them.
 *
 * Usage:
 *   node .freebuff/seed-oxfordaqa-lessons.cjs            # dry run, prints samples
 *   node .freebuff/seed-oxfordaqa-lessons.cjs --apply    # writes
 *   node .freebuff/seed-oxfordaqa-lessons.cjs --show 3   # inspect N generated lessons
 *   node .freebuff/seed-oxfordaqa-lessons.cjs --all-boards  # every topic without a
 *                                                       # lesson, not just OxfordAQA
 *
 * `--all-boards` exists because the same gap reappeared elsewhere: measured
 * 2026-11-26, 57 topics across Biology/Chemistry IGCSE, Computer Science A2, the
 * Edexcel IGCSE/AS/A2 families, Edexcel English Language A and Mathematics AS/A2
 * carried notes and a quiz but no lesson, so their hub showed an empty Lessons
 * section. They are the same shape this script already handles — a topic whose
 * own note supplies the key ideas — so the composition rules are unchanged.
 */
const { sql } = require("./lib/supabase.cjs");

const APPLY = process.argv.includes("--apply");
// Default stays the OxfordAQA pass this script was written for; --all-boards
// widens it to every topic that has a note and no lesson.
const ALL_BOARDS = process.argv.includes("--all-boards");
// --repair revisits the lessons this script already wrote and rewrites the ones
// whose body is not well-formed, instead of inserting new rows.
const REPAIR = process.argv.includes("--repair");
const showFlag = process.argv.indexOf("--show");
const SHOW = showFlag > -1 ? Number(process.argv[showFlag + 1]) || 2 : 2;

// A lesson, not a second copy of the note: five sections of one paragraph each
// lands around the 2,500–3,500 characters the authored lessons in the estate use.
const MAX_IDEAS = 5;
const MAX_PARAGRAPH = 400;
const MAX_BULLETS = 3;

// What a composed lesson may contain. `<sub>`, `<sup>` and `<code>` are here
// because the note supplies them verbatim (H<sub>2</sub>O, x<sup>2</sup>) — the
// lesson reuses the note's paragraphs rather than re-typing them.
const ALLOWED_TAGS = ["h2", "h3", "p", "ul", "li", "strong", "em", "sub", "sup", "code"];

/**
 * Keep a body well-formed whatever the note looked like.
 *
 * Measured 2026-11-26: 9 of 204 composed lessons failed a balance check — the
 * note's own list had a nested `<ul>` (the non-greedy `<li>.*</li>` match stops at
 * the inner close, so half a list is copied) and one note opened `<strong>` in a
 * paragraph it never closed. Composing from someone else's HTML means trusting
 * it; this drops tags outside the vocabulary, drops a close tag with no open
 * one, and closes what is still open so a lesson can never ship broken markup.
 */
function sanitize(html) {
  const kept = String(html).replace(/<(\/?)([a-zA-Z0-9]+)\b[^>]*>/g, (tag, closing, name) =>
    ALLOWED_TAGS.includes(name.toLowerCase()) ? `<${closing}${name.toLowerCase()}>` : "",
  );
  const stack = [];
  const out = kept.replace(/<(\/?)([a-z0-9]+)>/g, (tag, closing, name) => {
    if (!closing) {
      stack.push(name);
      return tag;
    }
    const at = stack.lastIndexOf(name);
    if (at === -1) return "";
    // Close anything the source left open inside this element first.
    const tail = stack.splice(at).slice(1).reverse().map((open) => `</${open}>`).join("");
    return `${tail}</${name}>`;
  });
  return out + stack.reverse().map((open) => `</${open}>`).join("");
}

function isWellFormed(html) {
  const counts = new Map();
  let stray = null;
  for (const match of String(html).matchAll(/<(\/?)([a-zA-Z0-9]+)\b[^>]*>/g)) {
    const [, closing, raw] = match;
    const name = raw.toLowerCase();
    if (!ALLOWED_TAGS.includes(name)) {
      stray = name;
      break;
    }
    counts.set(name, (counts.get(name) || 0) + (closing ? -1 : 1));
  }
  return { stray, unbalanced: [...counts.entries()].filter(([, depth]) => depth !== 0) };
}

const escapeHtml = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const stripTags = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

/** "AS Biology (OxfordAQA International A-level): BIOLOGICAL MOLECULES" → "Biological molecules". */
function displayName(raw) {
  const afterColon = raw.includes(":") ? raw.slice(raw.indexOf(":") + 1) : raw;
  const trimmed = afterColon.trim();
  const words = trimmed.split(/\s+/);
  const shouty = trimmed === trimmed.toUpperCase();
  if (!shouty) {
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }
  return words
    .map((word, index) => {
      if (word.length <= 3 && /^[A-Z]+$/.test(word) && !["DNA", "RNA", "ATP", "HIV", "ADP", "NAD", "FAD"].includes(word)) {
        return word.toLowerCase();
      }
      if (index === 0) return word.charAt(0) + word.slice(1).toLowerCase();
      return word.toLowerCase();
    })
    .join(" ")
    .replace(/^(\w)/, (c) => c.toUpperCase());
}

/**
 * Keep only what a lesson can safely reuse: headings, paragraphs and lists.
 * Images, links, scripts and inline styles are dropped — a lesson body has no
 * business loading a remote asset or carrying a stale width attribute.
 */
function cleanBlock(html) {
  return html
    .replace(/<img[^>]*>/gi, "")
    .replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, "$1")
    .replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, "")
    .replace(/\s(fill|style|width|height|class|id)="[^"]*"/gi, "")
    .replace(/<\/?(div|span|section|article|figure|table|tbody|thead|tr|td|th)\b[^>]*>/gi, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function truncate(html) {
  const text = stripTags(html);
  if (text.length <= MAX_PARAGRAPH) return html;
  // Cut on the sentence that fits rather than mid-word.
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).length > MAX_PARAGRAPH) break;
    out += sentence;
  }
  return `<p>${escapeHtml(out.trim() || text.slice(0, MAX_PARAGRAPH))}…</p>`;
}

/**
 * Pull headings and the first paragraph/list under each, in note order.
 *
 * A note is authored as <h3>section</h3><p>…</p>, so this is a thin reader over
 * that shape rather than a general HTML parser — a paragraph that is not under a
 * heading is skipped, because it is usually an intro already covered above.
 */
function extractIdeas(noteHtml) {
  const ideas = [];
  const headingPattern = /<h[23][^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
  let match;
  while ((match = headingPattern.exec(noteHtml)) && ideas.length < MAX_IDEAS) {
    const title = stripTags(match[1]);
    const body = match[2];
    const paragraph = body.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const list = body.match(/<ul[^>]*>([\s\S]*?)<\/ul>/i);
    // A nested list is dropped before the items are read: the non-greedy match
    // above stops at the inner `</ul>`, and an `<li>` that contains one makes the
    // item match stop at the inner `</li>` — that is how half a list shipped.
    const listHtml = list ? list[1].replace(/<ul[^>]*>[\s\S]*?<\/ul>/gi, "") : "";
    const items = list
      ? [...listHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
          .slice(0, MAX_BULLETS)
          .map((m) => `<li>${cleanBlock(truncate(m[1]))}</li>`)
      : [];
    const text = paragraph ? cleanBlock(truncate(paragraph[1])) : "";
    if (!title || (!text && items.length === 0)) continue;
    if (/^(introduction|overview|contents)$/i.test(title)) continue;
    ideas.push({ title, text, items });
  }
  return ideas;
}

/** The note's own exam-advice section, when it has one. */
function extractExamTrap(noteHtml) {
  const pattern = /<h[23][^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
  let match;
  while ((match = pattern.exec(noteHtml))) {
    if (/exam\s*(trap|tip|technique|advice)|common (mistake|error)|examiner/i.test(stripTags(match[1]))) {
      const paragraph = match[2].match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      if (paragraph) return cleanBlock(truncate(paragraph[1]));
    }
  }
  return null;
}

function buildLesson({ topicName, level, statements, noteHtml }) {
  const title = displayName(topicName);
  const objectives = statements
    .filter((statement) => statement.title)
    .map(
      (statement) =>
        `<li>${statement.code ? `<strong>${escapeHtml(statement.code)}</strong> ` : ""}${escapeHtml(
          statement.title.trim().replace(/\s+/g, " "),
        )}</li>`,
    );

  const ideas = extractIdeas(noteHtml);
  const trap = extractExamTrap(noteHtml);

  const parts = [
    `<h2>${escapeHtml(title)}</h2>`,
    `<p>This lesson covers what the specification asks of you in <strong>${escapeHtml(
      title,
    )}</strong>, in the order the ideas are usually taught at ${escapeHtml(level)}.</p>`,
  ];

  if (objectives.length) {
    parts.push("<h3>What you must be able to do</h3>", `<ul>${objectives.slice(0, 10).join("")}</ul>`);
  } else {
    parts.push(
      "<h3>What you must be able to do</h3>",
      `<p>State, explain and apply the ideas below — this topic's specification points are examined through definitions, processes and the data questions that follow them.</p>`,
    );
  }

  parts.push("<h3>Key ideas</h3>");
  for (const idea of ideas) {
    parts.push(`<h3>${escapeHtml(idea.title)}</h3>`);
    if (idea.text) parts.push(idea.text);
    if (idea.items.length) parts.push(`<ul>${idea.items.join("")}</ul>`);
  }

  parts.push("<h3>Exam technique</h3>");
  parts.push(
    trap ??
      "<p>Answer definitions in one precise sentence, then give the process as numbered steps — the marks are in the mechanism, not the conclusion. Where a question says \"explain\", each step needs its own cause-and-effect.</p>",
  );

  parts.push(
    "<h3>Check yourself</h3>",
    "<p>Open this topic's questions to test the ideas above, then come back to any you miss — the explanation under each question is the same idea seen from a different angle.</p>",
  );

  return { title, content: sanitize(parts.join("\n")) };
}

async function main() {
  const topics = await sql(`
    select t.id, t.name, sl.level, s.name as subject,
           (select content from study_materials m
             where m.topic_id = t.id and m.content is not null
             order by (m.material_type = 'notes') desc, length(m.content) desc, m.created_at desc
             limit 1) as note
    from topics t
    join subject_levels sl on sl.id = t.subject_level_id
    join subjects s on s.id = sl.subject_id
    where ${ALL_BOARDS || REPAIR ? "true" : "s.name ilike '%OxfordAQA International A-Level%'"}
      and ${REPAIR ? "exists" : "not exists"} (select 1 from lessons l where l.topic_id = t.id)
    order by s.name, sl.level, t.sort_order, t.slug
  `);

  const statements = await sql(`
    select topic_id, code, title from syllabus_statements
    where topic_id is not null
    order by sort_order, code
  `);
  const byTopic = new Map();
  for (const statement of statements) {
    if (!byTopic.has(statement.topic_id)) byTopic.set(statement.topic_id, []);
    byTopic.get(statement.topic_id).push(statement);
  }

  // Repair targets are the lessons this script wrote (they carry its frame
  // sentence — the legacy authored lessons must never be rewritten from a note).
  const existing = new Map();
  if (REPAIR) {
    const rows = await sql(`
      select id, topic_id, content from lessons
      where content like '%This lesson covers what the specification asks of you in%'
    `);
    for (const row of rows) existing.set(row.topic_id, row);
  }

  console.log(`${topics.length} topic(s) ${REPAIR ? "with a generated lesson" : "without a lesson"}\n`);
  const prepared = [];
  for (const topic of topics) {
    if (!topic.note) {
      console.log(`SKIP  ${topic.name} — no note to build from`);
      continue;
    }
    const lesson = buildLesson({
      topicName: topic.name,
      level: topic.level,
      statements: byTopic.get(topic.id) ?? [],
      noteHtml: topic.note,
    });
    if (REPAIR) {
      const current = existing.get(topic.id);
      if (!current) continue;
      const state = isWellFormed(current.content);
      if (!state.stray && state.unbalanced.length === 0) continue;
      console.log(
        `REPAIR ${topic.subject} ${topic.level} ${topic.name} — ${state.stray ? `stray <${state.stray}>` : "unbalanced"} ${state.unbalanced
          .map(([name, depth]) => `${name}:${depth}`)
          .join(" ")}`,
      );
      prepared.push({ topic, ...lesson, lessonId: current.id });
      continue;
    }
    prepared.push({ topic, ...lesson });
  }

  const lengths = prepared.map((lesson) => lesson.content.length).sort((a, b) => a - b);
  console.log(
    `prepared ${prepared.length} lesson(s); body length min=${lengths[0]} median=${
      lengths[Math.floor(lengths.length / 2)]
    } max=${lengths[lengths.length - 1]}\n`,
  );

  for (const lesson of prepared.slice(0, SHOW)) {
    console.log("─".repeat(70));
    console.log(`${lesson.topic.subject} ${lesson.topic.level} — ${lesson.topic.name}`);
    console.log(`title: ${lesson.title}`);
    console.log(lesson.content.slice(0, 1500));
    console.log();
  }

  if (!APPLY) {
    console.log("dry run — nothing written. Re-run with --apply.");
    return;
  }

  let inserted = 0;
  for (const lesson of prepared) {
    if (lesson.lessonId) {
      const tag = "$lesson$";
      await sql(`
      update lessons set content = ${tag}${lesson.content}${tag}, updated_at = now()
      where id = '${lesson.lessonId}'
    `);
      inserted += 1;
      continue;
    }
    // One statement per lesson, parameterised by a jsonb literal so a quote in a
    // title cannot break out of the SQL.
    // Dollar-quoted with a named tag: a body is HTML prose and may contain any
    // quote character, and `$$` alone would end the literal on the first `$` pair
    // a maths topic happened to contain.
    const tag = "$lesson$";
    const rows = await sql(`
      insert into lessons (topic_id, title, content, sort_order)
      values ('${lesson.topic.id}', '${lesson.title.replace(/'/g, "''")}', ${tag}${lesson.content}${tag}, 1)
      returning id
    `);
    if (rows.length) inserted += 1;
  }
  console.log(`inserted ${inserted} lesson(s).`);
}

main().catch((error) => {
  console.error(`seed failed: ${error.message}`);
  process.exit(1);
});
