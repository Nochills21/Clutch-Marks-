// markScriptToItems: hand the marker the question the student answered, not a
// paper question number.
//
// The marker is asked to correct "the questions they attempted" against the
// paper's own scheme. When the submitted text opens with a question label
// ("Question 3 (a)"), the model looks that number up in the paper, finds a
// different question there, and marks the student's answer against *that*
// question's marks: measured 2026-11-14 on Edexcel IAL Maths P3, a correct
// "2x + 3 = 11 -> x = 4" came back as 0/6 five times out of five through the
// real dialog, because the paper's Question 3 (a) is worth 6 marks and this was
// not it. The same question and working, sent as `{question, answer}` without
// the label, scored full marks five times out of five.
//
// So: split the typed script into one item per question, drop the label, and
// keep the student's working as the answer. The client cannot change the
// marker's prompt (deploying `ai-correction` needs a scope this project does not
// hold), but it does choose the payload, and this is the payload the marker
// grounds correctly.
//
// Deliberately conservative: anything it cannot read confidently is left alone,
// so the caller falls back to the text exactly as the student typed it rather
// than sending a guess that could merge two answers or split one in half.

export interface MarkingItem {
  question: string;
  answer: string;
}

/** A line that is nothing but a question number: "3", "3 (a)", "Q3". */
const LABEL_ONLY = /^(?:question\s*|q\s*)?\d+\s*(?:\([a-z]\))?\s*$/i;
/** "Question 3 (a): ..." — the word makes the label unambiguous. */
const EXPLICIT_LABEL = /^(?:question|q)\s*\d+\s*(?:\([a-z]\))?\s*[:.)\-–—]?\s*/i;
/**
 * "3. Solve ...", "3) Find ...", "3 (a) Solve ...", "3 - Solve ...". The text
 * after the separator has to start with a letter or a bracket: that is what
 * separates a question label from arithmetic like "11 - 3" or "8 / 2".
 */
const NUMBERED_LABEL =
  /^\d+\s*(?:\([a-z]\))?\s*(?::\s*|(?:[.)\-–—]\s*)(?=$|[A-Za-z(]))/;
/**
 * "Solve 2x + 3 = 11 -> x = 4": a one-line paste where the arrow is the only
 * thing separating the question from the answer. Nothing else splits on an
 * arrow, so it cannot mistake a question's own working for this.
 */
const ARROW = /\s*(?:-{1,2}>|→|⇒|=>)\s*/;

/** The student's own divider between the question and their working. */
const ANSWER_MARKER =
  /^(?:my\s+|the\s+|your\s+)?(?:answer|answers|working|solution|response|calculation)\s*(?:is|:|=|–|—|-)\s*/i;

/** Length of the label at the start of this line, or null when there is none. */
function labelLength(line: string): number | null {
  const trimmed = line.trimStart();
  if (!trimmed) return null;
  if (LABEL_ONLY.test(trimmed)) return trimmed.length;
  const explicit = EXPLICIT_LABEL.exec(trimmed);
  if (explicit && explicit[0].length > 0) return explicit[0].length;
  const numbered = NUMBERED_LABEL.exec(trimmed);
  if (numbered && numbered[0].length > 0) return numbered[0].length;
  return null;
}

interface Block {
  question: string[];
  answer: string[];
  inAnswer: boolean;
}

/**
 * One item per question in the student's typed script, or `null` when the text
 * has no structure this can trust (a single answer line, a question with no
 * answer, anything ambiguous).
 */
export function markScriptToItems(text: string): MarkingItem[] | null {
  const source = String(text ?? "");
  if (!source.trim()) return null;

  const blocks: Block[] = [];
  let current: Block = { question: [], answer: [], inAnswer: false };

  for (const line of source.split(/\r?\n/)) {
    const label = labelLength(line);
    if (label !== null) {
      if (current.question.length > 0 || current.answer.length > 0) blocks.push(current);
      current = { question: [], answer: [], inAnswer: false };
      const rest = line.trimStart().slice(label).trim();
      if (rest) current.question.push(rest);
      continue;
    }
    const answerLine = line.trimStart();
    if (ANSWER_MARKER.test(answerLine)) {
      current.inAnswer = true;
      const rest = answerLine.replace(ANSWER_MARKER, "").trim();
      if (rest) current.answer.push(rest);
      continue;
    }
    (current.inAnswer ? current.answer : current.question).push(line);
  }
  if (current.question.length > 0 || current.answer.length > 0) blocks.push(current);

  const items: MarkingItem[] = [];
  for (const block of blocks) {
    let question = block.question.join("\n").trim();
    let answer = block.answer.join("\n").trim();
    // A one-line paste carries the answer after an arrow. Splitting there is
    // what turns "Solve 2x + 3 = 11 -> x = 4" from a submission the marker reads
    // as a question (and scores 0/6 against the paper's own numbering) into a
    // question and an answer, which earns the marks.
    if (question && !answer) {
      const last = [...question.matchAll(new RegExp(ARROW, "g"))].pop();
      if (last && last.index !== undefined) {
        const tail = question.slice(last.index + last[0].length).trim();
        const head = question.slice(0, last.index).trim();
        if (head && tail) {
          question = head;
          answer = tail;
        }
      }
    }
    // No question text means the label was the only identity, and a paper
    // question number is exactly what must not be sent. No answer means there is
    // nothing to mark. Either way the caller keeps the student's own text.
    if (!question || !answer) return null;
    items.push({ question, answer });
  }
  return items.length > 0 ? items : null;
}
