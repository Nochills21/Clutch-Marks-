#!/usr/bin/env node
/**
 * Seed the recall decks the 40 OxfordAQA International A-level Biology topics are missing.
 *
 *   node .freebuff/seed-oxfordaqa-cards.cjs            # dry run, prints samples
 *   node .freebuff/seed-oxfordaqa-cards.cjs --apply    # writes
 *   node .freebuff/seed-oxfordaqa-cards.cjs --show 3   # inspect N decks
 *
 * A deck is built from the topic's own note, never from a template: every back is
 * a sentence the note already writes. Two kinds of card are taken from it —
 *
 *   definition  "A monomer is a small molecule…"  →  front "A monomer is…"
 *                                                      back  "a small molecule…"
 *   section     the note's <h3> heading           →  front the heading
 *                                                      back  its first sentence
 *
 * Definitions come first because they are what a recall deck is for, and section
 * headings fill the deck out when a note states few definitions. A card cites the
 * specification statement whose title the section heading matches; a section that
 * matches none gets no Tag line rather than a guessed code.
 *
 * Idempotent: the set is matched on (topic_id, title) and a card on (set_id, front),
 * so a second run updates rather than duplicates. A card is never deleted here —
 * deleting one would take a student's flashcard_progress with it.
 */
const { sql } = require("./lib/supabase.cjs");

const APPLY = process.argv.includes("--apply");
const showFlag = process.argv.indexOf("--show");
const SHOW = showFlag > -1 ? Number(process.argv[showFlag + 1]) || 2 : 2;

const SPEC_CODE = "9620"; // OxfordAQA International A-level Chemistry
const MAX_CARDS = 12;
const MIN_CARDS = 8;
const MAX_BACK = 240;

const escapeSql = (value) => String(value).replace(/'/g, "''");
const stripTags = (html) =>
  String(html)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&minus;/g, "-")
    .replace(/&ndash;/g, "-")
    .replace(/&mdash;/g, "-")
    .replace(/&times;/g, "x")
    .replace(/&rarr;/g, "to")
    .replace(/&hArr;/g, "equilibrium")
    .replace(/&Delta;/g, "delta")
    .replace(/&pi;/g, "pi")
    .replace(/&radic;/g, "sqrt")
    .replace(/&deg;/g, " degrees")
    .replace(/&asymp;/g, "~")
    .replace(/&le;/g, "at most")
    .replace(/&ge;/g, "at least")
    .replace(/\s+/g, " ")
    .trim();

const normalize = (text) => stripTags(text).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** "AS Biology (OxfordAQA International A-level): BIOLOGICAL MOLECULES" → "Biological molecules". */
function displayName(raw) {
  const afterColon = raw.includes(":") ? raw.slice(raw.indexOf(":") + 1) : raw;
  const trimmed = afterColon.trim();
  if (trimmed !== trimmed.toUpperCase()) return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  const keep = ["DNA", "RNA", "ATP", "HIV", "ADP", "NAD", "FAD"];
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

/** A sentence short enough to be a card back, trimmed at a word boundary. */
function fit(sentence) {
  const text = sentence.replace(/\s+/g, " ").trim();
  if (text.length <= MAX_BACK) return text;
  const cut = text.slice(0, MAX_BACK);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 60 ? space : MAX_BACK)}…`;
}

/**
 * The note's sections, in order: heading, tag (when the heading is a statement
 * title) and the paragraphs under it.
 */
function readSections(noteHtml, statementsByTitle) {
  const sections = [];
  const pattern = /<h([23])[^>]*>([\s\S]*?)<\/h\1>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
  let match;
  while ((match = pattern.exec(noteHtml))) {
    const title = stripTags(match[2]);
    if (!title) continue;
    const tag = statementsByTitle.get(normalize(title));
    const text = stripTags(match[3]);
    const sentences = (text.match(/[^.!?]+[.!?]+/g) ?? [text]).map((s) => s.trim()).filter(Boolean);
    sections.push({ title, tag, sentences });
  }
  return sections;
}

/** "A monomer is a small molecule that…" → { term: "A monomer", tail: "a small molecule that…" }. */
function definitionOf(sentence) {
  const match = sentence.match(/^([A-Z][^,;:]{2,44}?)\s+(is|are|is called|is defined as|refers to|means)\s+([\s\S]{20,})$/);
  if (!match) return null;
  const [, term, verb, tail] = match;
  // A sentence starting with a whole clause ("Because the membrane is…") is prose, not a definition.
  if (/\b(which|because|when|if|although|since|so that)\b/i.test(term)) return null;
  // "The value is..." / "The x-axis is..." are sentence fragments, not terms
  // a student can recall. Keep real noun phrases such as "The amount in moles".
  if (/^(the value|the result|the x-axis|the y-axis|the area|the graph|the curve|this|it|there|these|those)$/i.test(term.trim())) return null;
  return { term: term.trim(), verb: verb.trim(), tail: tail.trim() };
}

// A few short notes do not yield eight definition/section cards on their own.
// These cards are taken from sentences already in that topic's note, so the
// deck stays grounded in the same material rather than padding with a template.
const SUPPLEMENTAL = {
  "3-3-3": [
    {
      front: "Relative rate of substitution for C-I and C-F",
      back: "The C-I bond is weakest and the C-F bond is strongest, so iodoalkanes react fastest and fluoroalkanes slowest in a given mechanism.",
    },
    {
      front: "Conditions that favour substitution",
      back: "Aqueous conditions favour substitution, while hot ethanolic conditions favour elimination.",
    },
  ],
  "3-1-12": [
    {
      front: "What are the units of Kp?",
      back: "The units of Kp depend on the stoichiometry and must be derived by substituting the units of pressure.",
    },
  ],
  "3-3-14": [
    {
      front: "Retrosynthesis",
      back: "Work backwards from the target: ask which reaction could make it, then which precursor that reaction needs.",
    },
    {
      front: "Protecting groups",
      back: "Use a protecting group when a reagent would attack another part of the molecule.",
    },
    {
      front: "Reactions that form carbon-carbon bonds",
      back: "Examples include nucleophilic addition of HCN, Friedel-Crafts reactions and the reaction of halogenoalkanes with cyanide.",
    },
  ],
};

function addSupplemental(deck, slug) {
  const extras = SUPPLEMENTAL[slug] ?? [];
  for (const card of extras) {
    if (deck.cards.length >= MAX_CARDS) break;
    if (deck.cards.some((existing) => normalize(existing.front) === normalize(card.front))) continue;
    deck.cards.push({ front: card.front, back: fit(card.back), tag: card.tag ?? null });
  }
  return deck;
}

function buildDeck({ topicName, noteHtml, statements }) {
  const title = displayName(topicName);
  const byTitle = new Map(statements.filter((s) => s.code).map((s) => [normalize(s.title), s.code]));
  const sections = readSections(noteHtml, byTitle);

  const cards = [];
  const seen = new Set();
  const push = (front, back, tag) => {
    const key = normalize(front);
    if (!front || !back || seen.has(key)) return;
    if (front.length < 6 || back.length < 12) return;
    seen.add(key);
    cards.push({ front, back: fit(back), tag: tag || null });
  };

  // 1. Definitions across the whole note, in note order.
  for (const section of sections) {
    for (const sentence of section.sentences) {
      const definition = definitionOf(sentence);
      if (!definition) continue;
      push(`${definition.term} ${definition.verb}…`, definition.tail, section.tag);
    }
  }

  // 2. Sections whose heading is a concept, so the deck is not only definitions.
  for (const section of sections) {
    if (/^(introduction|overview|summary|contents|key terms|exam|practice)/i.test(section.title)) continue;
    const body = section.sentences.join(" ");
    if (!body) continue;
    push(section.title, body, section.tag);
  }

  return { title, cards: cards.slice(0, MAX_CARDS) };
}

function validate(deck, topicLabel) {
  const problems = [];
  const fronts = new Set();
  if (deck.cards.length < MIN_CARDS) problems.push(`${topicLabel}: only ${deck.cards.length} card(s), need ${MIN_CARDS}`);
  for (const [index, card] of deck.cards.entries()) {
    const where = `${topicLabel} card ${index + 1}`;
    if (/[<>]|&#|\\uFFFD/.test(card.front + card.back)) problems.push(`${where}: markup or U+FFFD`);
    if (card.front.length < 6) problems.push(`${where}: front too short`);
    if (card.back.length < 12) problems.push(`${where}: back too short`);
    if (card.back.length > MAX_BACK + 1) problems.push(`${where}: back too long`);
    const key = card.front.toLowerCase();
    if (fronts.has(key)) problems.push(`${where}: duplicate front`);
    fronts.add(key);
  }
  return problems;
}

const literal = (value) => {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
};

function deckStatements(topicId, deck) {
  const setTitle = `${deck.title} — Key Terms & Definitions`;
  const tagged = deck.cards.some((card) => card.tag);
  const description = tagged
    ? `Recall cards for ${deck.title}, each tagged with the specification statement it covers.`
    : `Recall cards for ${deck.title}, drawn from this topic's notes.`;
  const statements = [
    `insert into public.flashcard_sets (topic_id, title, description)
     select ${literal(topicId)}, ${literal(setTitle)}, ${literal(description)}
     where not exists (
       select 1 from public.flashcard_sets fs
       where fs.topic_id = ${literal(topicId)} and fs.title = ${literal(setTitle)}
     );`,
    `update public.flashcard_sets fs
        set description = ${literal(description)}, updated_at = now()
      where fs.topic_id = ${literal(topicId)} and fs.title = ${literal(setTitle)};`,
  ];

  deck.cards.forEach((card, index) => {
    const back = card.tag ? `${card.back}<br><strong>Tag:</strong> ${card.tag} · ${SPEC_CODE}` : card.back;
    statements.push(
      `update public.flashcards f
          set "back" = ${literal(back)}, sort_order = ${index + 1}
         from public.flashcard_sets fs
        where f.set_id = fs.id and fs.topic_id = ${literal(topicId)} and fs.title = ${literal(setTitle)}
          and f.front = ${literal(card.front)};`,
      `insert into public.flashcards (set_id, front, "back", sort_order)
       select fs.id, ${literal(card.front)}, ${literal(back)}, ${index + 1}
         from public.flashcard_sets fs
        where fs.topic_id = ${literal(topicId)} and fs.title = ${literal(setTitle)}
          and not exists (
            select 1 from public.flashcards f where f.set_id = fs.id and f.front = ${literal(card.front)}
          );`,
    );
  });

  return statements;
}

/** The Management API throttles a burst of writes, so statements go up in chunks. */
async function runChunks(statements, size = 40) {
  for (let i = 0; i < statements.length; i += size) {
    const chunk = statements.slice(i, i + size);
    for (let attempt = 1; ; attempt += 1) {
      try {
        await sql(chunk.join("\n"));
        break;
      } catch (error) {
        const throttled = /429|Too Many Requests|ThrottlerException/i.test(error.message);
        if (!throttled || attempt === 5) throw error;
        await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
      }
    }
  }
}

async function main() {
  const topics = await sql(`
    select t.id, t.name, t.slug,
           (select content from study_materials m
             where m.topic_id = t.id and m.content is not null
             order by (m.material_type = 'notes') desc, length(m.content) desc, m.created_at desc
             limit 1) as note
    from topics t
    join subject_levels sl on sl.id = t.subject_level_id
    join subjects s on s.id = sl.subject_id
    where s.slug = 'chemistry-ial'
      and sl.level in ('AS', 'A2')
      and not exists (select 1 from flashcard_sets fs where fs.topic_id = t.id)
    order by sl.level, t.sort_order, t.slug
  `);

  const statements = await sql(`
    select topic_id, code, title from syllabus_statements
    where topic_id is not null and code is not null
    order by sort_order, code
  `);
  const byTopic = new Map();
  for (const statement of statements) {
    if (!byTopic.has(statement.topic_id)) byTopic.set(statement.topic_id, []);
    byTopic.get(statement.topic_id).push(statement);
  }

  console.log(`${topics.length} topic(s) without a deck\n`);
  const prepared = [];
  const problems = [];
  for (const topic of topics) {
    if (!topic.note) {
      problems.push(`${topic.slug}: no note to build from`);
      continue;
    }
    const deck = addSupplemental(
      buildDeck({
        topicName: topic.name,
        noteHtml: topic.note,
        statements: byTopic.get(topic.id) ?? [],
      }),
      topic.slug,
    );
    problems.push(...validate(deck, topic.slug));
    prepared.push({ topic, deck });
  }

  const sizes = prepared.map((entry) => entry.deck.cards.length);
  const tagged = prepared.reduce((n, entry) => n + entry.deck.cards.filter((card) => card.tag).length, 0);
  const total = sizes.reduce((a, b) => a + b, 0);
  console.log(
    `prepared ${prepared.length} deck(s), ${total} cards (min ${Math.min(...sizes)} / max ${Math.max(...sizes)} per deck, ${tagged} tagged)\n`,
  );

  for (const entry of prepared.slice(0, SHOW)) {
    console.log("─".repeat(70));
    console.log(`${entry.topic.slug} — ${entry.deck.title} (${entry.deck.cards.length} cards)`);
    for (const card of entry.deck.cards.slice(0, 5)) {
      console.log(`  ${card.front}`);
      console.log(`    → ${card.back}${card.tag ? `  [${card.tag}]` : ""}`);
    }
  }

  if (problems.length) {
    console.error(`\n${problems.length} problem(s):`);
    for (const problem of problems.slice(0, 20)) console.error("  - " + problem);
    console.error("refusing to write while a deck is invalid");
    process.exit(1);
  }

  if (!APPLY) {
    console.log("\ndry run — nothing written. Re-run with --apply.");
    return;
  }

  const all = prepared.flatMap((entry) => deckStatements(entry.topic.id, entry.deck));
  console.log(`\nwriting ${all.length} statement(s) in chunks…`);
  await runChunks(all);

  const check = await sql(`
    select fs.title, count(f.id)::int as cards
    from flashcard_sets fs
    join flashcards f on f.set_id = fs.id
    join topics t on t.id = fs.topic_id
    join subject_levels sl on sl.id = t.subject_level_id
    join subjects s on s.id = sl.subject_id
    where s.slug = 'chemistry-ial' and sl.level in ('AS', 'A2')
    group by fs.title
    order by fs.title
  `);
  console.log(`\n${check.length} deck(s) now hold ${check.reduce((n, row) => n + row.cards, 0)} card(s).`);
  for (const row of check.slice(0, 5)) console.log(`  ${row.cards}  ${row.title}`);
}

main().catch((error) => {
  console.error(`seed failed: ${error.message}`);
  process.exit(1);
});
