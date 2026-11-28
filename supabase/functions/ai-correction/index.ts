// AI paper auto-correction worker — the paid "upload your solved paper and have
// it marked" service.
//
// Accepts either typed answers, uploaded photographs/PDF scans of a handwritten
// script, or both, and returns a mark-scheme breakdown per question.
//
// Access, in order:
//   1. 401 — no bearer token / invalid session.
//   2. 403 "plan_required" — no active subscription (admins exempt). This is
//      the paid gate; `has_active_plan()` is the single source of truth and it
//      is checked *here*, not in the browser, because the browser is not a
//      security boundary.
//
// Then: read the answer scripts out of the private `homework-uploads` bucket
// (service role, restricted to the caller's own folder), mark them with a
// Gemini model (Workers AI when AI_PROVIDER=cloudflare), audit-log the correction, and persist the result.
//
// On the Gemini path a PDF script is sent WHOLE (inline_data, application/pdf)
// — Gemini renders the pages itself, so scans with no text layer mark fine.
// The in-function text extractor remains only for the Workers AI fallback
// (its models cannot ingest PDFs); published mark schemes are read with unpdf.
//
// Two audit facts worth knowing: `ai_audit_log.action` for this work is
// 'paper_correction' (the CHECK constraint that omitted it is fixed by
// 20261008140000), and a failed audit write must never lose a student's marks.

import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";
// Mark schemes are board PDFs whose text is stored as hex CIDs with ToUnicode
// maps; the small extractor below only understands literal `(…)Tj`, so it read
// a real 414 KB scheme as 13 characters. unpdf handles both encodings.
import { extractText, getDocumentProxy } from "https://esm.sh/unpdf@2.1.0";
import { type MarkPoint, normaliseChecklist, normaliseMarks, questionList } from "./marks.ts";
import { geminiShouldRetry, isAiCapacityError } from "./errors.ts";
import { cardsFromMissedPoints } from "./reviewQueue.ts";
import {
  type BandCriterion,
  ENGLISH_SYSTEM_PROMPT,
  englishRubric,
  isEnglishSubject,
  reconcileBand,
} from "./englishMarker.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cm-timeout-ms",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Marking provider. Gemini is the default; AI_PROVIDER=cloudflare restores
// Workers AI (and its vision chain) without a code change.
const PROVIDER = Deno.env.get("AI_PROVIDER") || "gemini";
// Only Gemini can ingest a whole PDF; the Workers AI models take images, so
// on that fallback a PDF still goes through the text extractor.
const PDF_NATIVE = PROVIDER === "gemini";

// Workers AI retires models; a stale or bare name is rejected outright
// ("No such model"). `llama-3.1-8b-instruct` was deprecated on 2026-05-30 and
// older clients still send its short name, so map known names and default.
const MODEL_ALIASES: Record<string, string> = {
  "llama-3.1-8b-instruct": "@cf/meta/llama-3.1-8b-instruct-fp8",
  "@cf/meta/llama-3.1-8b-instruct": "@cf/meta/llama-3.1-8b-instruct-fp8",
  "llama-3.1-8b-instruct-fp8": "@cf/meta/llama-3.1-8b-instruct-fp8",
  "llama-3.3-70b-instruct-fp8-fast": "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
};
const DEFAULT_CF_MODEL = Deno.env.get("CLOUDFLARE_MODEL") ||
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

/**
 * Multimodal models to try, in order, when the script is a photograph.
 *
 * There is no way to ask the API which vision models this account has, and
 * Workers AI both retires and adds them, so this is a candidate list with
 * fallback rather than one pinned id: the first that answers is remembered for
 * the rest of the isolate's life. `CLOUDFLARE_VISION_MODEL` overrides it.
 */
const VISION_MODEL_CANDIDATES: string[] = [
  Deno.env.get("CLOUDFLARE_VISION_MODEL") ?? "",
  "@cf/meta/llama-4-scout-17b-16e-instruct",
  "@cf/meta/llama-3.2-11b-vision-instruct",
  "@cf/google/gemma-3-12b-it",
  "@cf/mistralai/mistral-small-3.1-24b-instruct",
  "@cf/llava-hf/llava-1.5-7b-hf",
].filter((m) => m.trim().length > 0);

/** Answer scripts live in the same private bucket as homework uploads. */
const ANSWER_BUCKET = "homework-uploads";
const MAX_ANSWER_FILES = 6;
const MAX_ANSWER_TOTAL_BYTES = 20 * 1024 * 1024;
/**
 * Cap on the *raw* bytes we attach inline on the Gemini path. Base64 inflates
 * by 4/3 and Gemini's per-request ceiling is 20 MB including the prompt, so
 * 14 MB raw (~18.7 MB base64) leaves headroom; the client already caps each
 * file at 12 MB, so only a multi-file upload can reach this.
 */
const MAX_INLINE_TOTAL_BYTES = 14 * 1024 * 1024;
/** Cap on extracted PDF text handed to the model, so a huge paper still fits. */
const MAX_EXTRACTED_CHARS = 24_000;
/**
 * The published mark schemes live in the same private bucket as the papers.
 * They are text-layer PDFs; the question papers are scans, so only the mark
 * scheme can be read (see `loadMarkScheme`).
 */
const PAPER_BUCKET = "past-papers";
const MAX_MARK_SCHEME_CHARS = 30_000;
/** Under this a "mark scheme" is a scan or a stray file, not text worth sending. */
const MIN_MARK_SCHEME_CHARS = 200;

const IMAGE_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp", "gif", "heic"]);
const MIME_BY_EXTENSION: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  heic: "image/heic",
};

interface AnswerFile {
  bucket: string;
  path: string;
  name?: string | null;
  mimeType?: string | null;
}

interface CorrectedPaper {
  question: string;
  original_answer: string;
  correct_answer: string;
  marks_earned: number;
  total_marks: number;
  feedback: string;
  grade: number;
  comment: string;
  /** Phase 3.1: one entry per mark-scheme point, rendered as a checklist. */
  mark_points: MarkPoint[];
  /**
   * Phase 3.3: which regime marked this question. "band" means the marks came
   * from a descriptor grid, not from points — the panel labels it accordingly
   * and must not compare a criterion count against the mark.
   */
  marking_mode?: "mark_scheme" | "band";
  /** The question-level band label, when the paper has bands. */
  band?: string;
  /** The band criteria this question was marked on (writing tasks only). */
  criteria?: BandCriterion[];
  watermark: string;
  audit_ref: string;
}

/** Accept a full `@cf/...` id, map a legacy/short name, else fall back. */
function resolveModel(raw: unknown): string {
  if (typeof raw === "string" && raw.trim()) {
    const name = raw.trim();
    if (MODEL_ALIASES[name]) return MODEL_ALIASES[name];
    if (name.startsWith("@cf/")) return name;
  }
  return DEFAULT_CF_MODEL;
}

type ChatMessage = { role: string; content: string | unknown[] };

/**
 * Cloudflare Workers AI.
 *
 * Uses `/ai/run/<model>` (the standard envelope) rather than the
 * OpenAI-compatible route, and returns the raw `response`: some models answer
 * with a JSON string while others hand back an already-parsed object, so both
 * shapes must be tolerated downstream. `messages` may carry multimodal content
 * arrays (a text part plus `image_url` parts) for the vision models.
 */
async function callCloudflareAI(
  model: string,
  messages: ChatMessage[],
  maxTokens = 6144,
): Promise<unknown> {
  const apiKey = Deno.env.get("CLOUDFLARE_API_KEY");
  const accountId = Deno.env.get("CLOUDFLARE_ACCOUNT_ID");
  if (!apiKey) throw new Error("CLOUDFLARE_API_KEY not set");
  if (!accountId) throw new Error("CLOUDFLARE_ACCOUNT_ID not set");
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      // Low temperature: marking must be deterministic — the same script
      // marked twice should get the same marks. Creativity here is a bug.
      body: JSON.stringify({ messages, max_tokens: maxTokens, temperature: 0 }),
    },
  );
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Cloudflare AI error: ${res.status} ${detail.slice(0, 300)}`);
  }
  const data = await res.json();
  if (data.success === false) {
    throw new Error(
      `Cloudflare AI error: ${JSON.stringify(data.errors ?? data).slice(0, 300)}`,
    );
  }
  return data.result?.response ?? "";
}

/**
 * Google Gemini, through the generativelanguage REST API.
 *
 * The key travels in the x-goog-api-key header, never in the URL, so it cannot
 * land in an access log. One multimodal model reads typed text and page photos
 * alike, so this path has no vision fallback chain. `messages` keeps the shape
 * the Cloudflare path uses; geminiParts converts it.
 */
const GEMINI_MODEL = Deno.env.get("GEMINI_MODEL") || "gemini-3.5-flash-lite";

function geminiParts(content: string | unknown[]): unknown[] {
  if (typeof content === "string") return [{ text: content }];
  return content.map((item) => {
    const part = item as
      | { type?: string; image_url?: { url?: string }; file?: { url?: string }; text?: string }
      | null;
    // Both page photos (image_url) and whole PDFs (file) travel as base64 data
    // URLs; the mime type in the data URL picks the inline_data type, so one
    // conversion serves both shapes.
    const dataUrl = part?.type === "file"
      ? String(part.file?.url ?? "")
      : part?.type === "image_url"
      ? String(part.image_url?.url ?? "")
      : "";
    if (dataUrl) {
      const match = /^data:([^;]+);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
      if (!match) throw new Error("Uploaded page image or PDF was not a base64 data URL");
      return { inline_data: { mime_type: match[1], data: match[2] } };
    }
    return { text: String(part?.text ?? "") };
  });
}

/** Gemini answered 429: the daily or per-minute free-tier limit was hit. */
class GeminiQuotaError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GeminiQuotaError";
  }
}

async function callGemini(
  messages: ChatMessage[],
): Promise<{ text: string; model: string }> {
  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) throw new Error("GEMINI_API_KEY not set");
  const system = messages
    .filter((m) => m.role === "system")
    .map((m) => String(m.content))
    .join("\n\n");
  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: geminiParts(m.content),
    }));
  // A 503 here is Google's own overload notice, not a fault in the script.
  // Two short retries usually get through; if they do not, the handler below
  // reports capacity honestly so the student knows to try again.
  for (let attempt = 0; ; attempt += 1) {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" +
        GEMINI_MODEL + ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        // Low temperature for the same reason as Workers AI: marks must repeat.
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents,
          generationConfig: {
            temperature: 0,
            maxOutputTokens: 32768,
            responseMimeType: "application/json",
          },
        }),
      },
    );
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      const message = "Gemini API error: " + res.status + " " + detail.slice(0, 300);
      if (attempt < 2 && geminiShouldRetry(res.status)) {
        console.warn("ai-correction: Gemini busy, retrying:", res.status, "attempt", attempt + 1);
        await new Promise((resolve) => setTimeout(resolve, 300 * 2 ** attempt + Math.random() * 200));
        continue;
      }
      if (res.status === 429) throw new GeminiQuotaError(message);
      throw new Error(message);
    }
    const data = await res.json();
    const candidate = data?.candidates?.[0];
    const parts: Array<{ text?: unknown }> = Array.isArray(candidate?.content?.parts)
      ? candidate.content.parts
      : [];
    const text = parts.map((p) => String(p?.text ?? "")).join("");
    if (!text.trim()) {
      const reason = candidate?.finishReason ??
        data?.promptFeedback?.blockReason ?? "no text returned";
      const thoughts = data?.usageMetadata?.thoughtsTokenCount ?? "?";
      throw new Error("Gemini returned no marking text (" + reason + ", thoughts=" + thoughts + ")");
    }
    return { text, model: GEMINI_MODEL };
  }
}

// OpenAI fallback (AI_PROVIDER=openai)
async function callOpenAiCompat(
  model: string,
  messages: ChatMessage[],
): Promise<string> {
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) throw new Error("OPENAI_API_KEY not set");
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ model, messages, max_tokens: 2048 }),
  });
  if (!res.ok) throw new Error(`OpenAI error: ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

/** What the marker was given, so the prompt can say so. */
type SubmissionSource = "paste" | "upload" | "mixed";

const SYSTEM_PROMPT = `You are an expert examiner for Edexcel IAL and Cambridge IGCSE / AS / A-Level Mathematics (0580/9709), Physics (0625/9702) and Computer Science (0478/9618). Mark strictly, like a real examiner: every mark is evidence-based, never impression-based.

Read the student's answer, compare it against the mark scheme, and return a structured JSON array with one object per question.

Each object MUST have exactly these keys:
- question: the question text
- original_answer: what the student actually wrote (transcribe faithfully, do not tidy it up)
- correct_answer: the examiner's model answer from the mark scheme
- marks_earned: integer marks awarded
- total_marks: the question's total from its bracket (e.g. "(3)") or the mark scheme — never invent or rescale a total
- feedback: 1-2 sentences on what was right / what to fix, in a tutor's voice, kind but precise
- grade: percentage for this question (0-100)
- comment: 1-2 sentences on the grade
- mark_points: one entry per mark-scheme point, in scheme order, each an object with exactly:
  - point: the scheme's own label and wording, e.g. "M1 — substitutes u = 0, a = 2 into v = u + at"
  - marks: integer marks this one scheme point is worth — 1 unless the scheme awards several marks for the same statement (e.g. "all factors of 18" is one statement worth 2). Never duplicate one statement to fake one-per-mark.
  - verdict: "PASS" or "MISS" — nothing else
  - evidence: the words, numbers or symbols from the student's answer that earned it (PASS) or the specific defect that lost it (MISS), quoted from their writing. Use "" only when the question was left blank.
  - accept_equivalents: array of other phrasings the scheme accepts (the scheme's "oe" / alternative answers). [] when the scheme names none.
  - reject_contradictions: array of what cancels the mark per the scheme. [] when the scheme names none.
  - ignore_clauses: array of what the scheme tells the examiner to ignore (e.g. "awrt 2 s.f.", "ignore units", "allow spelling"). [] when it says nothing.

How the checklist must agree with the marks:
- The sum of "marks" across mark_points must equal total_marks, and the sum of "marks" on PASS entries must equal marks_earned. If a single scheme statement carries 2 marks and the student earns only one of them, split it into the two marks the scheme actually awards; never mark an indivisible statement PASS for one and MISS for the other.
- A PASS is only allowed when evidence quotes something the student actually wrote. If you cannot quote it, the verdict is MISS.
- Never write a verdict to make the totals agree. If the scheme is ambiguous, mark MISS and say why in evidence — the student can see the point is disputed.

How marks work (Edexcel M/A/B; Cambridge method/accuracy equivalents):
- M (method): the correct method applied to the question — award it even when an arithmetic slip ruins the final answer.
- A (accuracy): the correct final answer from correct working, to the stated accuracy (significant figures, nearest integer, exact form). A wrong final answer loses the A mark, never the M marks already earned.
- B (independent): accuracy marks independent of method — award whenever the required result appears.
- Follow-through: an early error is penalised ONCE. Working that correctly follows through from the student's own (wrong) value still earns its method marks.
- A correct answer with no working earns full marks only if the scheme allows it; otherwise award the answer marks, withhold the method marks, and say so.

Anti-hallucination rules (hard requirements):
- QUOTE TO DEDUCT: every mark you withhold must be tied to a specific defect you QUOTE from the student's answer in feedback (their numbers, symbols or words), or to a blank/unattempted question you name as such. If you cannot point at the defect, award the mark.
- Do not invent requirements the question and scheme never set (working format, layout, extra steps, restating the question). Mark what is written.
- Do not downgrade correct mathematics: an equivalent form (unsimplified fraction, exact surd, a correct alternative method) earns full credit unless the question forbids it.
- Fill in correct_answer from the mark scheme even if the student got nothing.
- Never output anything except the JSON array.`;

const VISION_INSTRUCTIONS = `
The student's answers arrive as photographs, scans, or PDFs of their handwritten script.
- Transcribe each answer you can read before judging it, and use your transcription as original_answer.
- Handwriting is often ambiguous: if a value is genuinely illegible, say so in feedback and award no marks for it rather than guessing.
- The attached pages or PDF pages are the student's whole script, so find the question numbers on the page yourself.
- Answer every question you can identify, in question order.`;

/** Tolerate markdown fences, a JSON string, or an already-parsed value. */
function parseModelJson(text: unknown): unknown {
  if (typeof text === "object" && text !== null) return text;
  const cleaned = String(text ?? "")
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("[");
    const end = cleaned.lastIndexOf("]");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("The marking model did not return valid JSON.");
  }
}

/** Stable hash of the submitted paper, for the audit log. */
async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function extensionOf(pathOrName: string): string {
  const clean = pathOrName.split("?")[0].split("#")[0];
  const dot = clean.lastIndexOf(".");
  return dot === -1 ? "" : clean.slice(dot + 1).toLowerCase();
}

/* ─────────────────────── PDF text extraction (best effort) ─────────────── */

/**
 * Inflate a zlib stream. `DecompressionStream("deflate")` is RFC1950 (zlib),
 * which is what PDF FlateDecode streams use; returns null on any failure so a
 * single corrupt stream never sinks the whole extraction.
 */
async function inflate(bytes: Uint8Array): Promise<string | null> {
  try {
    const copy = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
    const stream = new Blob([copy]).stream().pipeThrough(new DecompressionStream("deflate"));
    const buf = new Uint8Array(await new Response(stream).arrayBuffer());
    return new TextDecoder("latin1").decode(buf);
  } catch {
    return null;
  }
}

/** Resolve PDF string escapes: \\( \\) \\\\ \n and octal \123. */
function unescapePdfString(raw: string): string {
  return raw.replace(/\\([nrtbf()\\]|[0-7]{1,3})/g, (_m, esc: string) => {
    switch (esc) {
      case "n": return "\n";
      case "r": return "\r";
      case "t": return "\t";
      case "b": return "\b";
      case "f": return "\f";
      case "(": return "(";
      case ")": return ")";
      case "\\": return "\\";
      default: return String.fromCharCode(parseInt(esc, 8));
    }
  });
}

/**
 * Best-effort plain text out of a text-layer PDF.
 *
 * Scanned scripts have no text layer and legitimately return "" — the caller
 * then tells the student to upload photographs instead. This is deliberately
 * small: no font metrics, no positioning, just "what words are on this page",
 * which is all the marker needs.
 */
/**
 * Text out of one `BT … ET` block, read from the text *operators*.
 *
 * Cambridge mark schemes are written as TJ arrays of glyph runs —
 * `[(C)-1(a)-1(m)-1(b)-1(ri)-1(dge)]TJ` — so treating every parenthesised
 * string as a word produced "C a m b r i d g e": 91-94% of the tokens were
 * single characters and the model's context went on spaces. The runs inside one
 * TJ array carry their own spacing, so they are concatenated; a text-positioning
 * operator (`Td`/`TD`/`T*`) is the only thing that opens a new line.
 */
function textFromTextBlock(block: string): string[] {
  const out: string[] = [];
  const operator = /\[([\s\S]*?)\]\s*TJ|\(((?:\\.|[^\\()])*)\)\s*Tj|\bT[dD*]\b/g;
  let match: RegExpExecArray | null;
  while ((match = operator.exec(block)) !== null) {
    const [whole, tjBody, tjString] = match;
    if (tjBody !== undefined) {
      const runs = tjBody.match(/\((?:\\.|[^\\()])*\)/g) ?? [];
      out.push(runs.map((literal) => unescapePdfString(literal.slice(1, -1))).join(""));
    } else if (tjString !== undefined) {
      out.push(unescapePdfString(tjString));
    } else if (whole === "Td" || whole === "TD" || whole === "T*") {
      out.push("\n");
    }
  }
  return out;
}

/** Walk every FlateDecode stream that carries a text block.
 *
 * Byte-level throughout, deliberately: `TextDecoder("latin1")` is NOT
 * byte-exact — WHATWG maps the label to windows-1252, so every byte in
 * 0x80–0x9F decodes to a C1 control's lookalike (0x93 becomes U+201C) and
 * `charCodeAt` can never rebuild the original bytes. Slicing the string and
 * inflating the rebuild corrupted every compressed stream that happened to
 * contain such a byte — i.e. essentially every real mark scheme — so scheme
 * grounding silently never loaded and the marker fell back to its own memory.
 * Only the inflated (or raw) *text* is ever decoded as a string.
 */
async function eachTextStream(
  bytes: Uint8Array,
  visit: (decoded: string) => void,
): Promise<void> {
  const STREAM = [0x73, 0x74, 0x72, 0x65, 0x61, 0x6d]; // "stream"
  const ENDSTREAM = [0x65, 0x6e, 0x64, 0x73, 0x74, 0x72, 0x65, 0x61, 0x6d]; // "endstream"
  const indexOf = (from: number, needle: number[]): number => {
    for (let i = from; i + needle.length <= bytes.length; i += 1) {
      let hit = true;
      for (let j = 0; j < needle.length; j += 1) {
        if (bytes[i + j] !== needle[j]) {
          hit = false;
          break;
        }
      }
      if (hit) return i;
    }
    return -1;
  };

  let searchFrom = 0;

  for (;;) {
    let start = indexOf(searchFrom, STREAM);
    // The spec requires an EOL right after `stream`: without it this is the
    // tail of an `endstream` (or binary data), not a stream boundary.
    while (
      start !== -1 &&
      bytes[start + STREAM.length] !== 0x0d &&
      bytes[start + STREAM.length] !== 0x0a
    ) {
      start = indexOf(start + 1, STREAM);
    }
    if (start === -1) break;
    const end = indexOf(start, ENDSTREAM);
    if (end === -1) break;
    searchFrom = end + ENDSTREAM.length;

    // Skip the EOL that must follow the `stream` keyword.
    let dataStart = start + STREAM.length;
    if (bytes[dataStart] === 0x0d) dataStart += 1;
    if (bytes[dataStart] === 0x0a) dataStart += 1;
    let dataEnd = end;
    if (bytes[dataEnd - 1] === 0x0a) dataEnd -= 1;
    if (bytes[dataEnd - 1] === 0x0d) dataEnd -= 1;
    if (dataEnd <= dataStart) continue;

    const chunk = bytes.subarray(dataStart, dataEnd);

    // Streams are usually Flate-compressed, but some are stored raw.
    const decoded = (await inflate(chunk)) ?? new TextDecoder("latin1").decode(chunk);
    if (!decoded.includes("BT")) continue;
    visit(decoded);
  }
}

async function extractPdfText(bytes: Uint8Array): Promise<string> {
  const pieces: string[] = [];
  await eachTextStream(bytes, (decoded) => {
    // Text lives inside BT … ET blocks.
    for (const block of decoded.match(/BT[\s\S]*?ET/g) ?? []) {
      pieces.push(...textFromTextBlock(block));
    }
  });

  // Pieces join with no separator. Removing every NUL is what the old
  // NUL-delimiter pass did, and a regex over control characters trips no-control-regex.
  return pieces
    .join("")
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").trim())
    .filter((line) => line.length > 0)
    .join("\n")
    .trim();
}

/* ───────────────────────── mark scheme grounding ──────────────────────── */

/**
 * What happened when the worker looked for the paper's published mark scheme.
 *
 * This is deliberately a result type, not `text | null`: a paper with no scheme
 * on file may still be marked (honestly labelled ungrounded), while a scheme
 * that is linked but unreadable must fail closed. Collapsing both into `null`
 * is what let the old worker return a clean 200 while marking from memory.
 */
type MarkSchemeResult =
  | {
    status: "loaded";
    loaded: true;
    chars: number;
    path: string;
    pages: number;
    extractor: "unpdf";
    text: string;
  }
  | {
    status: "missing" | "unreadable" | "not_requested";
    loaded: false;
    chars: 0;
    path: string | null;
    reason?: string;
  };

/** Read the text layer of a mark-scheme PDF with pdf.js (via unpdf). */
async function extractMarkSchemeText(bytes: Uint8Array): Promise<{ text: string; pages: number }> {
  const pdf = await getDocumentProxy(bytes);
  const { totalPages, text } = await extractText(pdf, { mergePages: true });
  return { text: Array.isArray(text) ? text.join("\n") : text, pages: totalPages };
}

/**
 * The published mark scheme for the paper the student sat, read out of the
 * private `past-papers` bucket.
 *
 * Before this the worker marked from the model's own memory: `paperRef` named
 * the paper in the prompt, but nothing ever loaded its mark scheme, so "marked
 * against the mark scheme" was a promise the function could not keep — and a
 * student's method mark turned on whether the model happened to recall the
 * scheme. A missing scheme is now surfaced as `missing`; a scheme that exists
 * but cannot be read is `unreadable` and the caller refuses to mark.
 */
async function loadMarkScheme(
  admin: SupabaseClient,
  paperRef: { id?: string; markSchemeUrl?: string | null } | null,
): Promise<MarkSchemeResult> {
  if (!paperRef) {
    return { status: "missing", loaded: false, chars: 0, path: null, reason: "no paper was selected" };
  }

  let path = typeof paperRef.markSchemeUrl === "string" ? paperRef.markSchemeUrl.trim() : "";
  if (!path && paperRef.id) {
    const { data, error } = await admin
      .from("past_papers")
      .select("mark_scheme_url")
      .eq("id", paperRef.id)
      .maybeSingle();
    if (error) {
      console.error("ai-correction: mark scheme lookup failed:", error.message);
      return {
        status: "unreadable",
        loaded: false,
        chars: 0,
        path: null,
        reason: "the paper's mark scheme link could not be looked up",
      };
    }
    path = String(data?.mark_scheme_url ?? "").trim();
  }
  if (!path) {
    return {
      status: "missing",
      loaded: false,
      chars: 0,
      path: null,
      reason: "this paper has no mark scheme on file",
    };
  }
  if (!path.toLowerCase().endsWith(".pdf")) {
    return {
      status: "unreadable",
      loaded: false,
      chars: 0,
      path,
      reason: "the stored mark scheme is not a PDF",
    };
  }
  // Accept a bare object path or a bucket-qualified one.
  path = path.replace(/^past-papers\//, "").replace(/^\/+/, "");

  const { data: blob, error: downloadError } = await admin.storage
    .from(PAPER_BUCKET)
    .download(path);
  if (downloadError || !blob) {
    console.error("ai-correction: mark scheme download failed:", path, downloadError?.message);
    return {
      status: "unreadable",
      loaded: false,
      chars: 0,
      path,
      reason: "the stored mark scheme could not be downloaded",
    };
  }

  let extracted: { text: string; pages: number };
  try {
    extracted = await extractMarkSchemeText(new Uint8Array(await blob.arrayBuffer()));
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error("ai-correction: mark scheme extraction failed:", path, detail);
    return {
      status: "unreadable",
      loaded: false,
      chars: 0,
      path,
      reason: "the stored mark scheme could not be read as text",
    };
  }

  const text = extracted.text.trim();
  if (text.length < MIN_MARK_SCHEME_CHARS) {
    console.error("ai-correction: mark scheme text too short:", path, text.length, "chars");
    return {
      status: "unreadable",
      loaded: false,
      chars: 0,
      path,
      reason: `only ${text.length} characters could be read`,
    };
  }
  console.log(
    "ai-correction: mark scheme loaded:",
    path,
    text.length,
    "chars across",
    extracted.pages,
    "pages",
  );
  return {
    status: "loaded",
    loaded: true,
    chars: text.length,
    path,
    pages: extracted.pages,
    extractor: "unpdf",
    text: text.slice(0, MAX_MARK_SCHEME_CHARS),
  };
}

/* ───────────────────────────── main handler ───────────────────────────── */

export async function handler(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Unauthorized" }, 401);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } },
    );
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return json({ error: "Unauthorized" }, 401);

    const admin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // ── caller role: only the admin plan-exemption matters ────────────────────────────────────────────────
    const { data: roleRow } = await admin
      .from("user_roles")
      .select("is_approved, role")
      .eq("user_id", user.id)
      .maybeSingle();
    const isAdmin = roleRow?.role === "admin" && roleRow?.is_approved === true;

    // ── input ───────────────────────────────────────────────────────────
    // Read before the plan gate: whether this is a paper-scoped correction is
    // what decides whether the plan applies at all. The handler used to gate
    // every request first, which is why a free account could open a paper and
    // then be refused the marking that ends the sitting.
    const body = await req.json().catch(() => ({}));
    const { paper: rawPaper, model } = body;

    // Past papers are free for any signed-in account (2026-11-28): sitting a
    // paper, and having that sitting marked against its mark scheme, are part
    // of the paper rather than of the paid study desk. What stays plan-gated is
    // a free-form script with no paper behind it — the AI marker's general
    // "mark my work" surface, which is the product the plan actually sells.
    //
    // The paper is resolved here, from the id the client sent, because everything
    // else in `paperRef` is free text. The first version of this exemption read
    // the presence of `title` or `paperNumber` as "this is paper-scoped", so a
    // free account could post an invented title and be marked for nothing; the
    // title only ever reached the prompt. A quarantined paper is not a paper a
    // student can sit (every read filters it), so it does not unlock the path.
    const PAPER_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const requestedPaperId = typeof body.paperRef?.id === "string" ? body.paperRef.id.trim() : "";
    let paper: { id: string; mark_scheme_url: string | null } | null = null;
    if (requestedPaperId && PAPER_ID.test(requestedPaperId)) {
      const { data, error } = await admin
        .from("past_papers")
        .select("id, mark_scheme_url")
        .eq("id", requestedPaperId)
        .is("quarantined_at", null)
        .maybeSingle();
      if (error) {
        console.error("ai-correction: paper lookup failed:", error.message);
        return json({ error: "AI marking is temporarily unavailable. Please try again shortly." }, 503);
      }
      paper = data ?? null;
    }

    // ── plan gate ────────────────────────────────────────────────────
    // Fail closed. If the helper is missing (migration not applied) this is a
    // 503 rather than a 403 so the failure is not misreported to a paying
    // student as "you need to upgrade".
    if (!isAdmin && !paper) {
      const { data: hasPlan, error: planError } = await admin.rpc("has_active_plan", {
        _user_id: user.id,
      });
      if (planError) {
        console.error("ai-correction: plan check failed:", planError.message);
        return json({ error: "AI marking is temporarily unavailable. Please try again shortly." }, 503);
      }
      if (!hasPlan) {
        return json({
          error: "AI marking is part of the full plan",
          message:
            "Upload a solved past paper and our AI examiner marks it, question by question, against the mark scheme. Upgrade to use it.",
          code: "plan_required",
          upgrade: true,
        }, 403);
      }
    }
    const subjectLevelId = body.subjectLevelId ?? null;

    const clientPaper = (body.paperRef ?? null) as
      | {
        id?: string;
        title?: string;
        session?: string | null;
        year?: number | null;
        paperNumber?: string | null;
        markSchemeUrl?: string | null;
      }
      | null;
    // When the row exists, its own id and mark-scheme link are what the marker
    // uses; the request's copies of those two fields are only for the paper-less
    // form, where no row was found and the plan gate has already decided access.
    const paperRef = paper
      ? { ...(clientPaper ?? {}), id: paper.id, markSchemeUrl: paper.mark_scheme_url }
      : clientPaper;

    const answerFiles: AnswerFile[] = (Array.isArray(body.answerFiles) ? body.answerFiles : [])
      .slice(0, MAX_ANSWER_FILES)
      .filter((f: unknown): f is Record<string, unknown> => Boolean(f) && typeof f === "object")
      .map((f: Record<string, unknown>) => ({
        bucket: String(f.bucket ?? ""),
        path: String(f.path ?? ""),
        name: typeof f.name === "string" ? f.name : null,
        mimeType: typeof f.mimeType === "string" ? f.mimeType : null,
      }));

    const hasTyped = typeof rawPaper === "string"
      ? rawPaper.trim().length > 0
      : Array.isArray(rawPaper) && rawPaper.length > 0;

    if (!hasTyped && answerFiles.length === 0) {
      return json({ error: "Nothing to mark — write or upload your answers first." }, 400);
    }

    // ── read the uploaded scripts ───────────────────────────────────────
    // Two checks, both server-side: the bucket is ours, and the object is
    // inside the caller's own folder. Without the second one a student could
    // ask us to download and mark another account's upload.
    const images: { dataUrl: string; name: string }[] = [];
    const pdfs: { dataUrl: string; name: string }[] = [];
    const pdfTexts: string[] = [];
    const acceptedFiles: AnswerFile[] = [];
    let totalBytes = 0;

    for (const file of answerFiles) {
      if (file.bucket !== ANSWER_BUCKET) {
        return json({ error: "Unsupported answer file location." }, 400);
      }
      const prefix = `${user.id}/`;
      if (!file.path.startsWith(prefix) || file.path.includes("..")) {
        return json({ error: "Unsupported answer file location." }, 403);
      }

      const { data: blob, error: downloadError } = await admin.storage
        .from(ANSWER_BUCKET)
        .download(file.path);
      if (downloadError || !blob) {
        console.error("ai-correction: download failed:", file.path, downloadError?.message);
        return json({ error: `Could not read one of your uploads (${file.name ?? file.path}).` }, 400);
      }
      totalBytes += blob.size;
      // The Gemini path base64-inlines everything, so its real budget is the
      // inflated payload, not the raw bytes; Workers AI extracts text instead
      // and keeps the old raw-bytes cap.
      const byteCap = PDF_NATIVE ? MAX_INLINE_TOTAL_BYTES : MAX_ANSWER_TOTAL_BYTES;
      if (totalBytes > byteCap) {
        return json({
          error: "Those uploads are too large to mark together — try fewer or smaller pages.",
        }, 413);
      }

      const ext = extensionOf(file.name ?? file.path);
      const isPdf = ext === "pdf" || file.mimeType === "application/pdf";
      const isImage = IMAGE_EXTENSIONS.has(ext) || String(file.mimeType ?? "").startsWith("image/");

      if (isImage) {
        const mime = file.mimeType?.startsWith("image/")
          ? file.mimeType
          : MIME_BY_EXTENSION[ext] ?? "image/jpeg";
        const bytes = new Uint8Array(await blob.arrayBuffer());
        let binary = "";
        for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
        images.push({
          dataUrl: `data:${mime};base64,${btoa(binary)}`,
          name: file.name ?? file.path,
        });
      } else if (isPdf) {
        if (PDF_NATIVE) {
          // Send the PDF whole: Gemini renders every page itself, so a scan
          // with no text layer marks exactly like typed answers. The old
          // extractor returned "" for scans and the student was told to
          // re-photograph their own paper — the scraper failing is why the
          // corrector "didn't work" for PDF uploads.
          const bytes = new Uint8Array(await blob.arrayBuffer());
          let binary = "";
          for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
          pdfs.push({
            dataUrl: `data:application/pdf;base64,${btoa(binary)}`,
            name: file.name ?? file.path,
          });
        } else {
          const extracted = await extractPdfText(new Uint8Array(await blob.arrayBuffer()));
          if (extracted) pdfTexts.push(extracted);
        }
      } else {
        return json({
          error: `We can mark PDFs and photos of your script, not ${ext || "that file type"}.`,
        }, 415);
      }
      acceptedFiles.push(file);
    }

    const source: SubmissionSource = images.length + pdfs.length + pdfTexts.length > 0
      ? (hasTyped ? "mixed" : "upload")
      : "paste";

    // Only reachable on the Workers AI fallback now: on Gemini a PDF always
    // reaches the model whole, whatever is (or isn't) in its text layer.
    if (source !== "paste" && images.length === 0 && pdfs.length === 0 && pdfTexts.length === 0) {
      return json({
        error:
          "We couldn't read any text from that PDF — it looks like a scan. Upload photographs of your pages instead, or type your answers.",
      }, 422);
    }

    // ── marking context ─────────────────────────────────────────────────
    let rubric = "";
    // Phase 3.3: English is marked on band descriptors, not on M1/A1 points,
    // so it gets its own prompt and rubric. The detection is server-side and
    // keyed on the subject row, never on anything the browser sends.
    let english = false;
    let subjectName = "";
    if (subjectLevelId) {
      const { data: levelRow } = await supabase
        .from("subject_levels")
        .select("subject_id, level")
        .eq("id", subjectLevelId)
        .single();
      const { data: subjectRows } = await supabase
        .from("subjects")
        .select("id, name, slug")
        .in("id", levelRow ? [levelRow.subject_id] : []);
      const subject = subjectRows?.[0];
      subjectName = String(subject?.name ?? "");
      english = isEnglishSubject(
        subject?.slug as string | undefined,
        subject?.name as string | undefined,
      );
      rubric = english
        ? englishRubric(subjectName, levelRow?.level as string | undefined)
        : `
## Subject context
- Subject: ${subject?.name ?? "IGCSE / AS / A-Level"}
- Level: ${levelRow?.level ?? ""}

Mark scheme style:
- Award marks only for correct methods and final answers.
- Partial credit for correct steps even if the final answer is wrong.
- Deduct marks with a one-line explanation.`;
    }

    if (paperRef && (paperRef.title || paperRef.paperNumber)) {
      const descriptor = [
        paperRef.title,
        paperRef.session ?? undefined,
        paperRef.year ? String(paperRef.year) : undefined,
        paperRef.paperNumber ?? undefined,
      ].filter(Boolean).join(" · ");
      rubric += `
## Paper being sat
- ${descriptor}
- Mark the student's answers against this paper's mark scheme for the questions they attempted.`;
    }

    const typedText = hasTyped
      ? (Array.isArray(rawPaper)
        ? rawPaper.map((p: { idx?: number; question?: string; answer?: string; text?: string }) =>
          `Q: ${p.question || "Question " + (p.idx ?? "")}\nStudent answer: ${p.answer || p.text || ""}`
        ).join("\n\n---\n\n")
        : String(rawPaper))
      : "";

    const textSections: string[] = [rubric];

    // The mark scheme is the authority the marks are awarded against, so it
    // goes in ahead of the student's answers. English has no scheme on file —
    // the 0500 and 9280 papers are catalogue-only — and its bands are in the
    // prompt instead, so asking for one would only add M/A/B language the
    // English prompt forbids.
    const markScheme: MarkSchemeResult = english
      ? { status: "not_requested", loaded: false, chars: 0, path: null }
      : await loadMarkScheme(admin, paperRef);

    // A linked scheme that cannot be read is not a reason to guess. Refuse
    // before the model call so a wrong key cannot be presented as grounded.
    if (markScheme.status === "unreadable") {
      console.error("ai-correction: mark scheme unavailable:", markScheme.path, markScheme.reason);
      const warning =
        "The stored mark scheme could not be read, so no marking was attempted.";
      return json({
        error:
          "The mark scheme for this paper could not be read, so the AI marker would be guessing. Nothing was marked — please report this paper on the feedback page.",
        code: "mark_scheme_unavailable",
        mark_scheme: {
          loaded: false,
          chars: 0,
          pages: null,
          path: markScheme.path,
          extractor: null,
          status: markScheme.status,
          reason: markScheme.reason,
          warning,
        },
        grounding: {
          status: "ungrounded",
          loaded: false,
          chars: 0,
          path: markScheme.path,
          warning,
        },
      }, 422);
    }

    const groundingStatus = markScheme.status === "loaded"
      ? "grounded"
      : markScheme.status === "not_requested"
      ? "not_applicable"
      : "ungrounded";
    const groundingWarning = groundingStatus === "ungrounded"
      ? "No mark scheme is on file for this paper. Marks were awarded from the model's syllabus knowledge, not the official scheme — treat them as indicative and check the board's published scheme."
      : null;

    if (markScheme.status === "loaded") {
      textSections.push(
        `## Official mark scheme for this paper (authoritative)\n` +
          `Award marks exactly as it specifies: the per-question totals, method (M) marks, ` +
          `accuracy (A) marks and follow-through. If the student's working matches an ` +
          `acceptable answer listed here, award the marks even when the wording differs. ` +
          `If a question they answered is not covered by this extract, mark it from your own ` +
          `knowledge of the syllabus and say so in the feedback.\n\n${markScheme.text}`,
      );
    } else if (groundingWarning) {
      textSections.push(
        `## Mark scheme grounding\n${groundingWarning}\n` +
          `Do not claim to quote an official mark scheme. Say in each question's feedback that the scheme was unavailable.`,
      );
    }

    if (typedText.trim()) {
      textSections.push(`## The paper to correct (typed by the student)\n${typedText}`);
    }
    for (const [index, text] of pdfTexts.entries()) {
      textSections.push(
        `## Uploaded script ${index + 1} (text extracted from PDF, may be in page order with layout artefacts)\n${
          text.slice(0, MAX_EXTRACTED_CHARS)
        }`,
      );
    }
    if (pdfs.length > 0) {
      textSections.push(
        `## Uploaded script (${pdfs.length} PDF file${pdfs.length === 1 ? "" : "s"} attached in full — read every page yourself, including handwritten pages)`,
      );
    }
    if (images.length > 0) {
      textSections.push(
        `## Uploaded script (${images.length} page image${images.length === 1 ? "" : "s"} attached, in order)`,
      );
    }
    textSections.push("## Instructions\nReturn ONLY a JSON array. No markdown fences, no explanations outside the JSON.");

    const fullPrompt = textSections.filter(Boolean).join("\n\n");
    const basePrompt = english ? ENGLISH_SYSTEM_PROMPT : SYSTEM_PROMPT;
    const systemPrompt = images.length + pdfs.length > 0
      ? basePrompt + VISION_INSTRUCTIONS
      : basePrompt;

    // ── rate limit ───────────────────────────────────────────────────────
    // The plan gate decides who may mark; it says nothing about how often.
    // Charge the slot only after the request is known to be markable and its
    // uploads have passed validation. Doing this first meant an empty body or
    // a forbidden file path burned one of the student's six hourly markings
    // without ever reaching the model.
    const { data: limitRows, error: limitError } = await admin.rpc("consume_rate_limit", {
      _bucket: "ai_marking",
      _subject: user.id,
      _limit: 6,
      _window_seconds: 3600,
    });
    const limit = Array.isArray(limitRows) ? limitRows[0] : limitRows;
    if (limitError) {
      console.error("ai-correction: rate limit check failed:", limitError.message);
      return json({ error: "AI marking is temporarily unavailable. Please try again shortly." }, 503);
    }
    if (limit && limit.allowed === false) {
      const minutes = Math.max(1, Math.ceil((limit.retry_after ?? 60) / 60));
      return json({
        error: `You have used your markings for this hour. Try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
        code: "rate_limited",
        retry_after: limit.retry_after ?? 60,
      }, 429);
    }

    // ── call the model ──────────────────────────────────────────────────
    const requestedModel = typeof model === "string" && model.trim() ? model.trim() : "";
    const textModel = PROVIDER === "gemini"
      ? GEMINI_MODEL
      : PROVIDER === "cloudflare"
      ? resolveModel(requestedModel)
      : (requestedModel || "gpt-4o-mini");

    // Text-only prompts stay plain strings; a photographed script adds one
    // image_url part per page and a PDF script one file part per document, in
    // order. geminiParts turns both into Gemini inline_data; only images ever
    // reach the Workers AI path (pdfs is empty there).
    const multimodalMessages: ChatMessage[] = [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: images.length + pdfs.length > 0
          ? [
              { type: "text", text: fullPrompt },
              ...images.map((img) => ({
                type: "image_url",
                image_url: { url: img.dataUrl },
              })),
              ...pdfs.map((pdf) => ({
                type: "file",
                file: { url: pdf.dataUrl },
              })),
            ]
          : fullPrompt,
      },
    ];

    let llmOutput: unknown;
    let modelName = textModel;

    if (PROVIDER === "gemini") {
      let gemini: { text: string; model: string };
      try {
        gemini = await callGemini(multimodalMessages);
      } catch (error) {
        // Record each refusal so /admin/ai-quota can show how close marking is
        // to the limit. Non-fatal: the student still gets the 503 below.
        if (error instanceof GeminiQuotaError) {
          const { error: quotaError } = await admin.from("ai_audit_log").insert({
            user_id: user.id,
            action: "quota_exhausted",
            model: GEMINI_MODEL,
            provider: "gemini",
            output_preview: error.message.slice(0, 300),
          });
          if (quotaError) console.error("ai-correction quota log failed:", quotaError.message);
        }
        throw error;
      }
      llmOutput = gemini.text;
      modelName = gemini.model;
    } else if (images.length > 0 && PROVIDER === "cloudflare") {
      // Keep every candidate's failure, not just the last one: the chain ends
      // with older models whose payload shape differs, so the final error used
      // to be the least informative one. The detail stays server-side (the
      // handler below answers a generic 502), which is what makes it safe to
      // name the models here.
      const visionFailures: string[] = [];
      for (const candidate of visionModelCandidates()) {
        try {
          llmOutput = await callCloudflareAI(candidate, multimodalMessages);
          modelName = candidate;
          cachedVisionModel = candidate;
          break;
        } catch (error) {
          const detail = error instanceof Error ? error.message : String(error);
          visionFailures.push(`${candidate}: ${detail}`);
          console.error("ai-correction: vision model failed:", candidate, detail);
        }
      }
      if (llmOutput === undefined) {
        throw new Error(
          `No vision model was available to read the upload (${visionFailures
            .join(" | ")
            .slice(0, 600)}).`,
        );
      }
    } else if (PROVIDER === "cloudflare") {
      llmOutput = await callCloudflareAI(textModel, [
        { role: "system", content: systemPrompt },
        { role: "user", content: fullPrompt },
      ]);
      modelName = textModel;
    } else {
      llmOutput = await callOpenAiCompat(textModel, [
        { role: "system", content: systemPrompt },
        { role: "user", content: fullPrompt },
      ]);
      modelName = textModel;
    }

    const parsed = questionList(parseModelJson(llmOutput));
    if (!parsed || parsed.length === 0) {
      throw new Error("The marking model returned no usable results. Please try again.");
    }

    const auditRef = crypto.randomUUID();

    const corrected: CorrectedPaper[] = parsed.map((item, idx: number) => {
      const raw = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
      // Bounded to 0..total_marks: a stray model value must never give a
      // negative mark or a grade above 100% (see marks.ts).
      const marks = normaliseMarks(raw);

      // Phase 3.3: on an English paper a writing task is marked on band
      // descriptors, so the criteria are the authority for its marks. A
      // reading question returns no criteria and keeps the point path below.
      // The question-level mark is passed in as a fallback, not as the answer:
      // it is what saves a reply that named a band and dropped the arithmetic
      // from becoming a 0-mark composition (see englishMarker.ts).
      const band = english ? reconcileBand(raw, marks.total_marks, marks.marks_earned) : null;
      const banded = Boolean(band && !band.absent);
      const checklist = banded ? null : normaliseChecklist(raw, marks.marks_earned);
      const possible = banded ? band!.total_marks : marks.total_marks;
      // When the checklist accounts for every mark on the question, it is the
      // evidence record: an unquoted PASS has already been downgraded to MISS,
      // so using the model's original total would still award the credit the
      // checklist refused. A checklist that does not span the question stays a
      // warning, not a quiet rescale.
      const checklistComplete = Boolean(
        checklist && !checklist.absent && checklist.marks_available === possible,
      );
      const earned = banded
        ? band!.marks_earned
        : checklistComplete
        ? Math.min(possible, checklist!.marks_awarded)
        : marks.marks_earned;
      const grade = possible > 0 ? Math.round((earned / possible) * 100) : 0;

      return {
        question: String(raw.question ?? `Question ${idx + 1}`),
        original_answer: String(raw.original_answer ?? ""),
        correct_answer: String(raw.correct_answer ?? ""),
        marks_earned: earned,
        total_marks: possible,
        feedback: String(raw.feedback ?? ""),
        grade,
        comment: String(raw.comment ?? ""),
        // Phase 3.1: the per-mark-point checklist the panel renders beside the
        // mark. Normalised here, not in the browser, so a malformed list cannot
        // become a UI claim about which marks were awarded. English writing
        // tasks get one entry per band criterion instead, built server-side
        // from the same normaliser that reconciled the marks.
        mark_points: banded ? band!.points : (checklist?.points ?? []),
        marking_mode: banded ? "band" : "mark_scheme",
        ...(banded
          ? {
            band: band!.band,
            criteria: band!.criteria,
          }
          : {}),
        watermark: `Clutch Marks · AI-marked · ${auditRef.slice(0, 8)}`,
        audit_ref: auditRef,
      };
    });

    const totalPossible = corrected.reduce((s, q) => s + q.total_marks, 0);
    const totalEarned = corrected.reduce((s, q) => s + q.marks_earned, 0);
    const overallGrade = totalPossible > 0
      ? Math.round((totalEarned / totalPossible) * 100)
      : 0;

    // Audit log is written with the service role: students never write here.
    const inputHash = await sha256Hex(
      `${fullPrompt}\n\n[files] ${acceptedFiles.map((f) => f.path).join(",")}`,
    );
    const { error: auditError } = await admin.from("ai_audit_log").insert({
      user_id: user.id,
      action: "paper_correction",
      input_hash: inputHash,
      model: modelName,
      provider: PROVIDER,
      output_preview: JSON.stringify(corrected).slice(0, 2000),
      grade: overallGrade,
      corrected_paper: corrected,
      mark_scheme_loaded: markScheme.loaded,
      mark_scheme_chars: markScheme.status === "loaded" ? markScheme.chars : null,
      mark_scheme_path: markScheme.path,
      grounding_status: groundingStatus,
      cost_cents: 0,
    });
    // A failed audit write must not lose the student's marking.
    if (auditError) console.error("ai-correction audit log failed:", auditError.message);

    // Persist the marked script so the student can revisit it. Also non-fatal.
    const { error: persistError } = await admin.from("ai_correction").insert({
      user_id: user.id,
      subject_level_id: subjectLevelId ?? null,
      paper_text: typedText.slice(0, 20_000) || null,
      corrected_papers: corrected,
      overall_grade: overallGrade,
      total_possible: totalPossible,
      total_earned: totalEarned,
      audit_ref: auditRef,
      model: modelName,
      source,
      answer_files: acceptedFiles.length
        ? acceptedFiles.map((f) => ({ bucket: f.bucket, path: f.path, name: f.name ?? null }))
        : null,
      paper_ref: paperRef ?? null,
      mark_scheme_loaded: markScheme.loaded,
      mark_scheme_chars: markScheme.status === "loaded" ? markScheme.chars : null,
      mark_scheme_path: markScheme.path,
      grounding_status: groundingStatus,
    });
    if (persistError) console.error("ai-correction persist failed:", persistError.message);

    // Phase 3.4: the points this student just lost go into their review queue,
    // due now. Non-fatal on purpose — a marking must not fail because a card
    // could not be queued, and the student's marks are already safe above.
    const reviewQueue = await enqueueMissedPoints(admin, user.id, paperRef, corrected).catch(
      (err: Error) => {
        console.error("ai-correction review queue failed:", err.message);
        return { cards: 0, topics: [] as string[] };
      },
    );

    return json({
      corrected_papers: corrected,
      overall_grade: overallGrade,
      total_possible: totalPossible,
      total_earned: totalEarned,
      audit_ref: auditRef,
      source,
      review_queue: { enqueued_cards: reviewQueue.cards, focus_topics: reviewQueue.topics },
      // Phase 3.3: which rubric marked this paper, so the panel and any later
      // audit can tell a band-marked English script from a point-marked one.
      marking: {
        regime: english ? "english_band" : "mark_scheme",
        subject: subjectName || null,
        banded_questions: corrected.filter((q) => q.marking_mode === "band").length,
        grounded: markScheme.loaded,
      },
      model: modelName,
      watermark: `Clutch Marks · AI-marked · ${auditRef.slice(0, 8)}`,
      // Whether this marking had the paper's published mark scheme to work
      // from — a wrong key here is the difference between a method mark and a
      // lost one, and the probe asserts it. `status` distinguishes a paper with
      // no scheme on file (honestly ungrounded) from a linked scheme that could
      // not be read (refused with 422 before this point).
      mark_scheme: {
        loaded: markScheme.loaded,
        chars: markScheme.chars,
        pages: markScheme.status === "loaded" ? markScheme.pages : null,
        path: markScheme.path,
        extractor: markScheme.status === "loaded" ? markScheme.extractor : null,
        status: markScheme.status,
        ...(groundingWarning ? { warning: groundingWarning } : {}),
      },
      grounding: {
        status: groundingStatus,
        loaded: markScheme.loaded,
        chars: markScheme.chars,
        path: markScheme.path,
        ...(groundingWarning ? { warning: groundingWarning } : {}),
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    // The detail goes to the function log, never to the student: an upstream
    // body like "Cloudflare AI error: 429 …10,000 neurons" is useless to them.
    console.error("ai-correction failed:", message);
    // Provider capacity is not a broken script: Workers AI's free daily neuron
    // allocation, a Gemini rate limit, or Gemini answering 503 under load. Say
    // so; the student can retry instead of assuming their upload was lost.
    if (isAiCapacityError(message)) {
      return json({
        error: "The AI marker is briefly rate-limited. Nothing was lost — wait a few seconds, then try again.",
        code: "ai_busy",
      }, 503);
    }
    return json({
      error:
        "The AI marker could not finish marking that script. Nothing was lost — please try again, and report it on the feedback page if it keeps happening.",
      code: "ai_failed",
    }, 502);
  }
}

/** The first vision model that worked in this isolate, tried first thereafter. */
let cachedVisionModel: string | null = null;

function visionModelCandidates(): string[] {
  const rest = VISION_MODEL_CANDIDATES.filter((m) => m !== cachedVisionModel);
  return cachedVisionModel ? [cachedVisionModel, ...rest] : [...VISION_MODEL_CANDIDATES];
}

/* ───────────────── review queue from missed marks (phase 3.4) ───────────── */

interface QueueResult {
  /** Cards newly queued for this student (already-due cards are not re-queued). */
  cards: number;
  /** Topic names that gained weight, for the planner. */
  topics: string[];
}

/**
 * Cards per marking run, across every question.
 *
 * A ten-question paper can miss 80 points, and 80 cards is a wall nobody
 * reviews — it also spends the whole 40-point daily flashcard XP allowance at
 * once, because `flashcard_progress` awards XP on insert. Twelve is about two
 * questions' worth: enough to be honest about what was lost, few enough to be
 * worked through before the next paper.
 */
const MAX_CARDS_PER_MARKING = 12;

/**
 * Which topic a marked paper belongs to.
 *
 * `past_papers.topic_id` is the only link, and it is often null (a board paper
 * can span a whole syllabus). No topic means no set to file the cards under, so
 * the queue is skipped rather than inventing an attribution — a card in the
 * wrong topic would raise the wrong subtopic in the planner.
 */
async function topicOfPaper(admin: SupabaseClient, paperId?: string): Promise<{ id: string; name: string } | null> {
  if (!paperId) return null;
  const { data } = await admin
    .from("past_papers")
    .select("topic_id, topics(id, name)")
    .eq("id", paperId)
    .maybeSingle();
  const topic = (data as { topics?: { id?: string; name?: string | null } | null } | null)?.topics;
  if (!topic?.id) return null;
  return { id: topic.id, name: String(topic.name ?? "this topic") };
}

/**
 * Queue one card per question that lost marks, due immediately (interval 0).
 *
 * One per question, not per mark point: the card's front is the question, so a
 * question that cost three marks is one thing to revise, not three identically
 * fronted cards. The lost marks ride on the back, so nothing is hidden.
 *
 * Cards live in a per-topic set shared by every student — "Marking misses: …" —
 * because a mark-scheme point and its model answer are curriculum, not personal
 * data. The student's own queue entry is `flashcard_progress`, which is what
 * carries the interval. Nothing of a student's wording is written to the set.
 *
 * `upsert … ignoreDuplicates` is deliberate: (user_id, flashcard_id) is unique,
 * so sitting the same paper twice refreshes nothing and the student's existing
 * schedule is not reset by a repeat miss.
 */
async function enqueueMissedPoints(
  admin: SupabaseClient,
  userId: string,
  paperRef: { id?: string } | null,
  corrected: CorrectedPaper[],
): Promise<QueueResult> {
  const topic = await topicOfPaper(admin, paperRef?.id);
  if (!topic) return { cards: 0, topics: [] };

  // In question order, so the first things lost are the first things queued.
  const cards: { front: string; back: string }[] = [];
  for (const q of corrected) {
    const room = MAX_CARDS_PER_MARKING - cards.length;
    if (room <= 0) break;
    cards.push(...cardsFromMissedPoints(q.mark_points, q.correct_answer, room, q.question));
  }
  if (cards.length === 0) return { cards: 0, topics: [] };

  const title = `Marking misses: ${topic.name}`.slice(0, 120);
  const { data: existingSet } = await admin
    .from("flashcard_sets")
    .select("id")
    .eq("topic_id", topic.id)
    .eq("title", title)
    .maybeSingle();

  let setId: string | null = existingSet?.id ?? null;
  if (!setId) {
    const { data: created, error } = await admin
      .from("flashcard_sets")
      .insert({
        topic_id: topic.id,
        title,
        description: "Mark-scheme points lost when a paper was AI-marked. Review them until they stick.",
      })
      .select("id")
      .single();
    if (error || !created) throw new Error(error?.message ?? "could not create the review set");
    setId = created.id;
  }

  const { data: inSet } = await admin.from("flashcards").select("id, front").eq("set_id", setId);
  const byFront = new Map<string, string>(
    (inSet ?? []).map((c: { id: string; front: string }) => [String(c.front).trim().toLowerCase(), c.id]),
  );

  const wantedIds: string[] = [];
  const toInsert: { front: string; back: string }[] = [];
  const pending = new Set<string>();
  for (const card of cards) {
    const key = card.front.toLowerCase();
    const existingId = byFront.get(key);
    if (existingId) {
      wantedIds.push(existingId);
      continue;
    }
    if (pending.has(key)) continue;
    pending.add(key);
    toInsert.push(card);
  }

  if (toInsert.length > 0) {
    const { data: created, error } = await admin
      .from("flashcards")
      .insert(
        toInsert.map((card, index) => ({
          set_id: setId,
          front: card.front,
          back: card.back,
          sort_order: 1000 + index,
        })),
      )
      .select("id, front");
    if (error) throw new Error(error.message);
    for (const row of created ?? []) wantedIds.push(row.id);
  }

  const ids = [...new Set(wantedIds)];
  if (ids.length === 0) return { cards: 0, topics: [topic.name] };

  const now = new Date().toISOString();
  const { error: queueError } = await admin.from("flashcard_progress").upsert(
    ids.map((flashcardId) => ({
      user_id: userId,
      flashcard_id: flashcardId,
      ease_factor: 2.5,
      interval_days: 0,
      repetitions: 0,
      next_review_at: now,
    })),
    { onConflict: "user_id,flashcard_id", ignoreDuplicates: true },
  );
  if (queueError) throw new Error(queueError.message);

  return { cards: ids.length, topics: [topic.name] };
}

// Without this the function deploys ACTIVE but is never dispatched: only
// `handler` is exported, so invocations hang until the platform kills them.
// The import-only switch lets the Deno acceptance test call `handler` with a
// mocked network without starting a listener.
if (Deno.env.get("AI_CORRECTION_IMPORT_ONLY") !== "1") Deno.serve(handler);
