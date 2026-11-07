// ai-explain — explains ONE lost mark on an already-marked paper.
//
// Deliberately not a chat: the browser sends a reference to a saved correction,
// not prose, so the model only ever sees the question, the student's own
// transcribed answer, the mark-scheme point and the examiner's evidence that
// were already recorded. It cannot re-mark — the prompt forbids it and the
// response carries no marks field.
//
// Access, in order:
//   1. 401 — no bearer token / invalid session (the platform gate is on too).
//   2. 403 "plan_required" — no active plan (admins exempt).
//   3. 429 — more than 20 explanations in an hour.
//   4. 404 — the audit_ref is not this caller's correction.
//
// Cost is a fraction of a marking (~800 input tokens, ~250 output). Repeat taps
// are served from `ai_audit_log` by the (audit_ref, question, point, model)
// hash, so a second look at the same mark makes no model call.
//
// `ai_audit_log_action_check` must include 'mark_explanation' or every
// successful explanation fails its audit insert (migration 20261107140000).

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";
import { buildExplainPrompt, parseExplanation, type ExplainTaskType } from "./explainPrompt.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cm-timeout-ms",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const GEMINI_MODEL = Deno.env.get("GEMINI_MODEL") || "gemini-3.5-flash-lite";
// Gemini 3.5 Flash-Lite list prices, USD per million tokens (Nov 2026). Kept
// here so `cost_cents` is a real number rather than the 0 the marker writes.
const INPUT_USD_PER_MILLION = 0.3;
const OUTPUT_USD_PER_MILLION = 2.5;

/** Modern service key first, legacy fallback — the shape quiz-feedback uses. */
function serviceKey(): string {
  const raw = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Record<string, string>;
      const key = parsed?.default ?? Object.values(parsed ?? {})[0];
      if (typeof key === "string" && key) return key;
    } catch {
      // Not JSON: fall through to the legacy variable.
    }
  }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function costCents(usage: unknown): number {
  const record = (usage ?? {}) as { promptTokenCount?: unknown; candidatesTokenCount?: unknown };
  const input = Number(record.promptTokenCount ?? 0);
  const output = Number(record.candidatesTokenCount ?? 0);
  if (!Number.isFinite(input) || !Number.isFinite(output)) return 0;
  const usd = (input * INPUT_USD_PER_MILLION + output * OUTPUT_USD_PER_MILLION) / 1_000_000;
  return Math.round(usd * 100 * 1000) / 1000;
}

interface StoredPoint {
  point?: unknown;
  verdict?: unknown;
  evidence?: unknown;
}

interface StoredQuestion {
  question?: unknown;
  original_answer?: unknown;
  correct_answer?: unknown;
  feedback?: unknown;
  marking_mode?: unknown;
  mark_points?: unknown;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Unauthorized" }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const key = serviceKey();
    if (!key) {
      console.error("ai-explain: no service key available");
      return json({ error: "Explanations are unavailable right now." }, 503);
    }

    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const admin = createClient(supabaseUrl, key);

    // Verified against GoTrue, not merely decoded: a forged or expired JWT gets
    // no further than this line.
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) return json({ error: "Unauthorized" }, 401);

    // ── plan gate ─────────────────────────────────────────────────────────
    // Fail closed. A missing/broken helper is a 503, never a 403, so a paying
    // student is not told to upgrade because a function was unavailable.
    const { data: hasPlan, error: planError } = await admin.rpc("has_active_plan", {
      _user_id: user.id,
    });
    if (planError) {
      console.error("ai-explain: plan check failed:", planError.message);
      return json({ error: "Explanations are temporarily unavailable. Please try again shortly." }, 503);
    }
    if (!hasPlan) {
      return json({
        error: "Explaining a mark is part of the full plan",
        message:
          "Explaining a mark is part of the full plan. Upgrade to see how the examiner reached yours.",
        code: "plan_required",
        upgrade: true,
      }, 403);
    }

    // ── rate limit ────────────────────────────────────────────────────────
    // 20 an hour covers a full paper review and stays far below a loop. The
    // check fails closed: a broken limiter must not become a free-for-all.
    const { data: limitRows, error: limitError } = await admin.rpc("consume_rate_limit", {
      _bucket: "ai_explain",
      _subject: user.id,
      _limit: 20,
      _window_seconds: 3600,
    });
    const limit = Array.isArray(limitRows) ? limitRows[0] : limitRows;
    if (limitError) {
      console.error("ai-explain: rate limit check failed:", limitError.message);
      return json({ error: "Explanations are temporarily unavailable. Please try again shortly." }, 503);
    }
    if (limit && limit.allowed === false) {
      const minutes = Math.max(1, Math.ceil(Number(limit.retry_after ?? 60) / 60));
      return json({
        error: `You have viewed a lot of explanations this hour. Try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
        code: "rate_limited",
        retry_after: limit.retry_after ?? 60,
      }, 429);
    }

    // ── input ─────────────────────────────────────────────────────────────
    const body = await req.json().catch(() => ({}));
    const auditRef = typeof body?.auditRef === "string" ? body.auditRef.trim() : "";
    const questionIndex = body?.questionIndex;
    const pointIndex = body?.pointIndex;

    if (
      !UUID_RE.test(auditRef) ||
      typeof questionIndex !== "number" || !Number.isInteger(questionIndex) || questionIndex < 0 ||
      typeof pointIndex !== "number" || !Number.isInteger(pointIndex) || pointIndex < 0
    ) {
      return json({ error: "A marked paper and a lost mark are required." }, 400);
    }

    // The lookup is the authorization: a ref that belongs to someone else
    // returns no row, and the 404 does not confirm that the ref exists.
    const { data: row, error: rowError } = await admin
      .from("ai_correction")
      .select("id, subject_level_id, corrected_papers")
      .eq("audit_ref", auditRef)
      .eq("user_id", user.id)
      .maybeSingle();
    if (rowError) {
      console.error("ai-explain: correction lookup failed:", rowError.message);
      return json({ error: "Explanations are temporarily unavailable. Please try again shortly." }, 503);
    }
    if (!row) return json({ error: "That marked paper was not found." }, 404);

    const papers: unknown[] = Array.isArray(row.corrected_papers) ? row.corrected_papers : [];
    const question = papers[questionIndex] as StoredQuestion | undefined;
    if (!question || typeof question !== "object") {
      return json({ error: "That question is not on this paper." }, 400);
    }

    const points: unknown[] = Array.isArray(question.mark_points) ? question.mark_points : [];
    if (points.length === 0) {
      return json({ error: "This paper was marked before per-point feedback existed, so there is no scheme point to explain." }, 400);
    }
    const point = points[pointIndex] as StoredPoint | undefined;
    if (!point || typeof point !== "object") {
      return json({ error: "That mark is not on this question." }, 400);
    }
    if (point.verdict !== "MISS") {
      return json({ error: "Only a lost mark can be explained." }, 400);
    }
    const schemePoint = String(point.point ?? "").trim();
    if (!schemePoint) {
      return json({ error: "This mark has no scheme point to explain." }, 400);
    }

    // Qualification is context, not a requirement: a missing join must not stop
    // the explanation.
    let qualification: string | null = null;
    if (row.subject_level_id) {
      const { data: levelRow } = await admin
        .from("subject_levels")
        .select("level, subjects(name)")
        .eq("id", row.subject_level_id)
        .maybeSingle();
      if (levelRow) {
        const subjectName = (levelRow.subjects as { name?: string | null } | null)?.name ?? "";
        qualification = [subjectName, levelRow.level].filter(Boolean).join(" · ") || null;
      }
    }

    const taskType: ExplainTaskType = question.marking_mode === "band" ? "band" : "mark_scheme";
    const { system, user: userPrompt } = buildExplainPrompt({
      qualification,
      taskType,
      question: String(question.question ?? ""),
      originalAnswer: String(question.original_answer ?? ""),
      correctAnswer: question.correct_answer ? String(question.correct_answer) : null,
      point: schemePoint,
      evidence: point.evidence ? String(point.evidence) : null,
      feedback: question.feedback ? String(question.feedback) : null,
    });

    // ── repeat taps are free ──────────────────────────────────────────────
    const inputHash = await sha256Hex(`${auditRef}|${questionIndex}|${pointIndex}|${GEMINI_MODEL}`);
    const { data: cachedRow } = await admin
      .from("ai_audit_log")
      .select("output_preview")
      .eq("user_id", user.id)
      .eq("action", "mark_explanation")
      .eq("input_hash", inputHash)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (cachedRow?.output_preview) {
      try {
        const cached = parseExplanation(cachedRow.output_preview);
        return json({ explanation: cached, model: GEMINI_MODEL, cached: true });
      } catch {
        // A damaged cached row must never block a fresh explanation.
      }
    }

    // ── model ─────────────────────────────────────────────────────────────
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) {
      console.error("ai-explain: GEMINI_API_KEY is not configured");
      return json({ error: "Explanations are not configured yet.", code: "ai_unavailable" }, 503);
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 400 },
        }),
      },
    );

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      if (response.status === 429) {
        // Record the refusal where /admin/ai-quota can see it. Non-fatal.
        await admin.from("ai_audit_log").insert({
          user_id: user.id,
          action: "quota_exhausted",
          model: GEMINI_MODEL,
          provider: "gemini",
          output_preview: detail.slice(0, 300),
        });
        return json({
          error: "Explanations are busy right now. Please try again in a moment.",
          code: "ai_busy",
        }, 429);
      }
      console.error("ai-explain Gemini error:", response.status, detail.slice(0, 300));
      return json({
        error: "The explanation could not be generated right now. Please try again.",
        code: "ai_failed",
      }, 502);
    }

    const data = await response.json();
    const parts: Array<{ text?: unknown }> = Array.isArray(data?.candidates?.[0]?.content?.parts)
      ? data.candidates[0].content.parts
      : [];
    const text = parts.map((part) => String(part?.text ?? "")).join("").trim();
    if (!text) {
      console.error("ai-explain: Gemini returned no text");
      return json({
        error: "The explanation came back empty. Please try again.",
        code: "ai_failed",
      }, 502);
    }

    let explanation;
    try {
      explanation = parseExplanation(text);
    } catch (parseError) {
      console.error("ai-explain: unparseable candidate", parseError);
      return json({
        error: "The explanation came back unreadable. Please try again.",
        code: "ai_failed",
      }, 502);
    }

    // Audit is the spend ledger and the cache. A failed write must not lose the
    // explanation the student is already waiting for.
    const { error: auditError } = await admin.from("ai_audit_log").insert({
      user_id: user.id,
      action: "mark_explanation",
      input_hash: inputHash,
      model: GEMINI_MODEL,
      provider: "gemini",
      output_preview: JSON.stringify(explanation).slice(0, 2000),
      cost_cents: costCents(data?.usageMetadata),
    });
    if (auditError) console.error("ai-explain audit failed:", auditError.message);

    return json({ explanation, model: GEMINI_MODEL, cached: false });
  } catch (error) {
    console.error("ai-explain error:", error);
    return json({ error: "Explanations are unavailable right now. Please try again." }, 503);
  }
});
