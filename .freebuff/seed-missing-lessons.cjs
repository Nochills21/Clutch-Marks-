#!/usr/bin/env node
/**
 * Fill every remaining topic that has no lesson.
 *
 *   node .freebuff/seed-missing-lessons.cjs            # dry run, prints samples
 *   node .freebuff/seed-missing-lessons.cjs --apply    # writes
 *   node .freebuff/seed-missing-lessons.cjs --show 3   # inspect N generated lessons
 *
 * Same rule as the OxfordAQA pass: a lesson is composed from material the estate
 * already holds for that exact topic — its specification statements as the "must be
 * able to do" list, and the topic's own note for the key ideas. Nothing is invented,
 * and no paragraph is rewritten. The only authored sentences are the frame around
 * them and the exam-technique fallback used when a note has no exam section.
 *
 * These 18 topics (Cambridge Maths AS/A2, Physics AS/A2, CS A2, Oxford ESL IGCSE)
 * have no syllabus statements at all, so the objectives section falls back to a
 * generic statement of what the lesson covers.
 */
const { sql } = require("./lib/supabase.cjs");

const APPLY = process.argv.includes("--apply");
const showFlag = process.argv.indexOf("--show");
const SHOW = showFlag > -1 ? Number(process.argv[showFlag + 1]) || 2 : 2;

const MAX_IDEAS = 5;
const MAX_PARAGRAPH = 400;
const MAX_BULLETS = 3;

const escapeHtml = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const stripTags = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

/** "Exponentials and Logarithms" → "Exponentials and logarithms"; keeps acronyms. */
function displayName(raw) {
  const afterColon = raw.includes(":") ? raw.slice(raw.indexOf(":") + 1) : raw;
  const trimmed = afterColon.trim();
  if (trimmed !== trimmed.toUpperCase()) return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  const keep = ["DNA", "RNA", "ATP", "HIV", "ADP", "NAD", "FAD", "SHM", "M1", "S1", "C1", "C2", "C3", "C4"];
  return trimmed
    .split(/\s+/)
    .map((word, index) => {
      if (keep.includes(word)) return word;
      if (index === 0) return word.charAt(0) + word.slice(1).toLowerCase();
      return word.toLowerCase();
    })
    .join(" ")
    .replace(/^(\w)/, (c) => c.toUpperCase());
}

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
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).length > MAX_PARAGRAPH) break;
    out += sentence;
  }
  return `<p>${escapeHtml(out.trim() || text.slice(0, MAX_PARAGRAPH))}…</p>`;
}

/**
 * A paragraph that is balanced by construction.
 *
 * Note prose carries inline <code>, <sup> and <sub> and sometimes a table. Keeping
 * them would mean re-emitting markup whose nesting this script cannot guarantee — a
 * truncated <strong> renders the rest of the lesson bold — so the text is kept and
 * the tags are dropped.
 */
function plainParagraph(html) {
  const text = stripTags(truncate(html));
  return `<p>${escapeHtml(text)}</p>`;
}

function extractIdeas(noteHtml) {
  const ideas = [];
  const headingPattern = /<h[23][^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
  let match;
  while ((match = headingPattern.exec(noteHtml)) && ideas.length < MAX_IDEAS) {
    const title = stripTags(match[1]);
    const body = match[2];
    const paragraph = body.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const list = body.match(/<ul[^>]*>([\s\S]*?)<\/ul>/i);
    const items = list
      ? [...list[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
          .slice(0, MAX_BULLETS)
          .map((m) => `<li>${escapeHtml(stripTags(m[1]))}</li>`)
      : [];
    const text = paragraph ? plainParagraph(paragraph[1]) : "";
    if (!title || (!text && items.length === 0)) continue;
    if (/^(introduction|overview|contents)$/i.test(title)) continue;
    ideas.push({ title, text, items });
  }
  return ideas;
}

function extractExamTrap(noteHtml) {
  const pattern = /<h[23][^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
  let match;
  while ((match = pattern.exec(noteHtml))) {
    if (/exam\s*(trap|tip|technique|advice)|common (mistake|error)|examiner/i.test(stripTags(match[1]))) {
      const paragraph = match[2].match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      if (paragraph) return plainParagraph(paragraph[1]);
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
      "<p>State, explain and apply the ideas below — this topic's specification points are examined through definitions, processes and the questions that follow them.</p>",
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
      "<p>Answer definitions in one precise sentence, then show the method as numbered steps — the marks are in the working, not the final number. Where a question says \"explain\", each step needs its own cause or justification.</p>",
  );

  parts.push(
    "<h3>Check yourself</h3>",
    "<p>Open this topic's questions to test the ideas above, then come back to any you miss — the explanation under each question is the same idea seen from a different angle.</p>",
  );

  return { title, content: parts.join("\n") };
}

async function main() {
  const topics = await sql(`
    select t.id, t.name, t.slug, sl.level, s.name as subject,
           (select content from study_materials m
             where m.topic_id = t.id and m.content is not null
             order by (m.material_type = 'notes') desc, length(m.content) desc, m.created_at desc
             limit 1) as note
    from topics t
    join subject_levels sl on sl.id = t.subject_level_id
    join subjects s on s.id = sl.subject_id
    -- A topic with no lesson, or with only a lesson this script wrote (so a re-run
    -- repairs its own output rather than skipping it).
    where s.name not ilike '%OxfordAQA International A-Level%'
      and not exists (
      select 1 from lessons l
      where l.topic_id = t.id
        and l.content not like '%This lesson covers what the specification asks of you in%'
    )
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

  console.log(`${topics.length} topic(s) without a lesson\n`);
  const prepared = [];
  for (const topic of topics) {
    if (!topic.note) {
      console.log(`SKIP  ${topic.subject} ${topic.level} ${topic.slug} — no note to build from`);
      continue;
    }
    const lesson = buildLesson({
      topicName: topic.name,
      level: topic.level,
      statements: byTopic.get(topic.id) ?? [],
      noteHtml: topic.note,
    });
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
    console.log(`${lesson.topic.subject} ${lesson.topic.level} — ${lesson.topic.slug}`);
    console.log(`title: ${lesson.title}`);
    console.log(lesson.content.slice(0, 1400));
    console.log();
  }

  if (!APPLY) {
    console.log("dry run — nothing written. Re-run with --apply.");
    return;
  }

  let inserted = 0;
  let updated = 0;
  for (const lesson of prepared) {
    const tag = "$lesson$";
    const title = lesson.title.replace(/'/g, "''");
    const existing = await sql(`
      select id from lessons
      where topic_id = '${lesson.topic.id}'
        and content like '%This lesson covers what the specification asks of you in%'
      limit 1
    `);
    if (existing.length) {
      await sql(`
        update lessons set title = '${title}', content = ${tag}${lesson.content}${tag}
        where id = '${existing[0].id}'
      `);
      updated += 1;
    } else {
      const rows = await sql(`
        insert into lessons (topic_id, title, content, sort_order)
        values ('${lesson.topic.id}', '${title}', ${tag}${lesson.content}${tag}, 1)
        returning id
      `);
      if (rows.length) inserted += 1;
    }
  }
  console.log(`inserted ${inserted}, repaired ${updated} lesson(s).`);
}

main().catch((error) => {
  console.error(`seed failed: ${error.message}`);
  process.exit(1);
});
