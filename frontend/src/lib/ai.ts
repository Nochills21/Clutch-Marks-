// AI client: thin wrappers around the Supabase Edge workers.
// - Study planner: POST /ai/study-planner
// - Paper auto-correction: POST /ai-correction
// Both workers enforce plan gates + audit logging server-side. (Accounts are
// approved automatically at signup, so there is no account-approval gate.)

import { supabase } from "@/integrations/supabase/client";
import { markScriptToItems } from "@/lib/markingScript";
import type { Json } from "@/integrations/supabase/types";
import { AI_TIMEOUT_MS, TIMEOUT_HEADER } from "@/lib/net";
// Type-only: the checklist shape is defined once, in the edge function's pure
// module, where the marking tests also import it from.
import type { MarkPoint } from "../../../supabase/functions/ai-correction/marks";

/**
 * AI generation legitimately outlasts a normal request, so these calls raise
 * the ceiling above `DEFAULT_TIMEOUT_MS` instead of being cut off mid-plan.
 */
const aiRequest = { headers: { [TIMEOUT_HEADER]: String(AI_TIMEOUT_MS) } };

export type AiProvider = "gemini" | "cloudflare" | "openai";

export interface AiStudyPlanInput {
  quizPerformance: string;      // e.g. "Quiz: 3/5; Midpaper: 7/10"
  upcomingHomework: string;     // e.g. "Vectors due 2026-09-30"
  weakTopics: string;           // e.g. "Integration, Circular measure"
  targetExamDate: string;       // ISO date
  hoursPerWeek: number;
  subjectLevelId?: string;      // which subject/syllabus to scope the plan to
}

export interface AiStudyPlanOutput {
  plan: string;     // markdown
  model: string;
  costCents: number;
}

export interface CorrectedPaper {
  question: string;
  original_answer: string;
  correct_answer: string;
  marks_earned: number;
  total_marks: number;
  feedback: string;
  grade: number;        // 0-100 per question
  comment: string;
  /**
   * One entry per mark-scheme point (phase 3.1), rendered as a checklist rather
   * than prose. Optional because a paper marked before this shipped has no
   * checklist stored, and an older worker may omit it.
   */
  mark_points?: MarkPoint[];
  /**
   * Phase 3.3: how this question was marked. "band" means the marks came from
   * an English descriptor grid, so `criteria` hold the assessment and the
   * checklist entries are criteria rather than mark-scheme points. Absent on
   * papers marked before this shipped.
   */
  marking_mode?: "mark_scheme" | "band";
  /** The question-level band label on a band-marked English task. */
  band?: string;
  /** One entry per descriptor criterion, on a band-marked English task. */
  criteria?: BandCriterion[];
  watermark: string;
  audit_ref: string;
}

/** A band descriptor the English marker placed the writing in (phase 3.3). */
export interface BandCriterion {
  name: string;
  band: string;
  marks_awarded: number;
  marks_available: number;
  descriptor: string;
  evidence: string;
  next_step: string;
}

export interface AiCorrectionOutput {
  corrected_papers: CorrectedPaper[];
  overall_grade: number;
  total_possible: number;
  total_earned: number;
  audit_ref: string;
  /** How the answers reached the marker. */
  source?: "paste" | "upload" | "mixed";
  /** Model that actually marked the paper (the worker picks/falls back). */
  model?: string;
  /**
   * Phase 3.4: what the marking did to the review queue. `enqueued_cards` counts
   * cards due now, and `focus_topics` names the topics that gained weight in the
   * study plan. Absent when the paper is not linked to a topic.
   */
  review_queue?: { enqueued_cards: number; focus_topics: string[] };
  /**
   * Phase 3.3: which rubric marked the paper. `regime: "english_band"` means
   * English band descriptors were used, not M/A/B mark-scheme points.
   */
  marking?: {
    regime: "english_band" | "mark_scheme";
    subject: string | null;
    banded_questions: number;
    /** True only when the paper's own mark scheme was read and sent to the model. */
    grounded?: boolean;
  };
  /**
   * The mark scheme lookup, as the worker saw it. `status: "missing"` is an
   * honest ungrounded marking; `"unreadable"` is refused with 422 before any
   * marking. `"not_requested"` is English band marking, whose descriptors are
   * in the prompt instead.
   */
  mark_scheme?: {
    loaded: boolean;
    chars: number;
    pages: number | null;
    path: string | null;
    extractor: string | null;
    status: "loaded" | "missing" | "unreadable" | "not_requested";
    reason?: string;
    warning?: string;
  };
  /** Top-level grounding verdict for the marking as a whole. */
  grounding?: {
    status: "grounded" | "ungrounded" | "not_applicable";
    loaded: boolean;
    chars: number;
    path: string | null;
    warning?: string;
  };
}

/** One uploaded answer script, as referenced in the private storage bucket. */
export interface AnswerFileRef {
  bucket: string;
  path: string;
  name?: string;
  mimeType?: string;
}

/** The worker's `code` when it refuses a request for want of a paid plan. */
export const PLAN_REQUIRED_CODE = "plan_required";

/**
 * Thrown when the AI marker answers 403 with `code: "plan_required"`.
 *
 * Distinguishable from every other failure on purpose: the UI shows an upgrade
 * card for this and a retry/error message for anything else, and a stale
 * client that pre-checks the plan locally still needs the server's verdict.
 */
export class PlanRequiredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PlanRequiredError";
  }
}

export function isPlanRequiredError(error: unknown): error is PlanRequiredError {
  return error instanceof PlanRequiredError;
}

/**
 * Read a `plan_required` refusal out of a failed `functions.invoke`.
 *
 * get-js throws (and `invoke` returns) a `FunctionsHttpError` whose `context`
 * is the *unread* Response for a non-2xx reply, so the JSON body is still
 * available here. The body is consumed once, deliberately — nothing else looks
 * at it.
 */
async function planRequiredFrom(error: unknown): Promise<string | null> {
  const response: Response | undefined = (error as { context?: Response } | null)?.context;
  if (!response || typeof response.status !== "number") return null;
  if (response.status !== 403) return null;
  try {
    const body = await response.clone().json();
    if (body?.code === PLAN_REQUIRED_CODE) {
      return typeof body.message === "string" && body.message
        ? body.message
        : "AI marking is part of the full plan.";
    }
  } catch {
    // Not JSON, or already consumed — not a plan refusal we can name.
  }
  return null;
}

/**
 * The worker's own explanation for a failed marking, when it sent one.
 *
 * `ai-correction` answers 503 `code: "ai_busy"` when the AI provider is out of
 * capacity and 502 `code: "ai_failed"` when marking itself broke, each with a
 * sentence written for the student. get-js turns every non-2xx into the same
 * "non-2xx status code", which told them nothing about whether to retry.
 */
async function workerErrorMessage(error: unknown): Promise<string | null> {
  const response: Response | undefined = (error as { context?: Response } | null)?.context;
  if (!response || typeof response.status !== "number") return null;
  try {
    const body = await response.clone().json();
    if (typeof body?.error === "string" && body.error.trim()) return body.error.trim();
  } catch {
    // Not JSON — nothing to quote.
  }
  return null;
}

/** The worker's `code` when its AI provider is briefly out of capacity. */
const AI_BUSY_CODE = "ai_busy";

/** A 503 `ai_busy` refusal, distinguishable from every other marking failure. */
class AiBusyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiBusyError";
  }
}

/** Whether a failed invoke was the worker's capacity refusal, not a bad script. */
async function isAiBusyError(error: unknown): Promise<boolean> {
  const response: Response | undefined = (error as { context?: Response } | null)?.context;
  if (!response || response.status !== 503) return false;
  try {
    const body = await response.clone().json();
    return body?.code === AI_BUSY_CODE;
  } catch {
    return false;
  }
}

/**
 * Call the study-planner Edge worker. Falls back to a deterministic
 * offline plan if AI_PROVIDER is unset or the worker returns an error.
 */
export async function callStudyPlanner(
  input: AiStudyPlanInput,
  provider: AiProvider = "cloudflare",
): Promise<AiStudyPlanOutput> {
  // The deployed worker is named `study-planner`. This used to request
  // `ai-study-planner`, which does not exist, so every call 404'd and the
  // planner silently served the offline fallback forever.
  const { data, error } = await supabase.functions.invoke("study-planner", {
    body: input,
    ...aiRequest,
  });
  if (error || !data) {
    // Fallback: build a deterministic plan inline so the planner stays
    // functional even before the worker is configured. Logged so a real outage
    // is distinguishable from the intentional offline plan.
    console.warn("study-planner unavailable, using offline plan:", error?.message ?? "no data");
    return buildFallbackPlan(input);
  }
  if (data.error) {
    return buildFallbackPlan(input);
  }
  return {
    plan: data.plan,
    model: data.model ?? "unknown",
    costCents: data.costCents ?? 0,
  };
}

function buildFallbackPlan(input: AiStudyPlanInput): AiStudyPlanOutput {
  const weeks = Math.max(2, Math.min(12, Math.ceil(28 / Math.max(1, input.hoursPerWeek))));
  const focus = input.weakTopics
    ? input.weakTopics.split(/[;\n]/).map((s) => s.trim()).filter(Boolean).slice(0, 5)
    : ["a balanced review of all your subjects"];
  const lines: string[] = [
    `# Your ${weeks}-week study plan`,
    ``,
    `Target: ${input.targetExamDate || "no exam date set"} · ${input.hoursPerWeek} h/week. Generated offline (AI planner not configured) — still personalised to your quiz results.`,
    ``,
  ];
  for (let w = 1; w <= weeks; w += 1) {
    const topic = focus[(w - 1) % focus.length];
    lines.push(`## Week ${w}`, `- Focus topic: ${topic}`, `- 2 lessons + 1 quiz on the focus topic`, `- 1 set of flashcards on the topics you missed last week`, `- 1 past-paper section under timed conditions`, ``);
  }
  lines.push(`## Tips`, `- Do quizzes before reading notes — the misses tell you what to study.`, `- Review last week's incorrect questions every Monday.`, `- Keep sessions under 45 minutes and log them in the planner.`);
  return { plan: lines.join("\n"), model: "offline-fallback", costCents: 0 };
}

/** Names the exact past paper a correction is scoped to (paper-scoped practice). */
export interface PaperRef {
  id?: string;
  title?: string;
  session?: string | null;
  year?: number | null;
  paperNumber?: string | null;
  markSchemeUrl?: string | null;
}

/**
 * Call the AI paper auto-correction worker.
 *
 * `paperRef` (optional) anchors the marking to one specific past paper, so the
 * paper-scoped practice flow corrects against that paper rather than a generic
 * set of answers. It is ignored by clients that don't send it.
 */
export async function callPaperCorrector(
  paper: string | CorrectedPaperInput[],
  provider: AiProvider = "gemini",
  subjectLevelId?: string,
  paperRef?: PaperRef,
  /** Uploaded answer scripts (photos or PDFs) already in the private bucket. */
  answerFiles?: AnswerFileRef[],
): Promise<AiCorrectionOutput> {
  /**
   * One short retry when the marker answers 503 `ai_busy`.
   *
   * Measured on 2026-11-24: three back-to-back markings of the same script
   * returned 200, 503, 200. The provider's capacity refusal is a burst, not a
   * broken request, so one retry a moment later turns that middle failure into
   * a mark without making a genuinely overloaded marker wait.
   */
  const CAPACITY_RETRY_DELAY_MS = 1_500;
  const CAPACITY_RETRIES = 1;
  // A paper-scoped marking sends the typed script as the question. If it opens
  // with "Question 3 (a)", the marker looks that number up in the paper and
  // marks against a different question's marks (0/6 for a correct answer, five
  // calls out of five). Splitting the script into question/answer items and
  // dropping the label is the only lever the client has, since the marker's own
  // prompt lives in a function this project cannot deploy. Uploaded scripts are
  // left alone: their text is the attachment, not the notes box.
  const structured =
    paperRef && typeof paper === "string" && !answerFiles?.length
      ? markScriptToItems(paper)
      : null;
  const invoke = () =>
    supabase.functions.invoke("ai-correction", {
      body: {
        paper: structured ?? paper,
        subjectLevelId,
        paperRef,
        answerFiles: answerFiles?.length ? answerFiles : undefined,
        // No model is pinned here: the worker chooses it (GEMINI_MODEL by
        // default, or the Workers AI model when AI_PROVIDER=cloudflare).
        provider,
      },
      ...aiRequest,
    });

  const unwrap = async (result: { data: unknown; error: unknown }) => {
    const { data, error } = result;
    const payload = data as Record<string, unknown> | null;
    if (error || !payload) {
      const planMessage = await planRequiredFrom(error);
      if (planMessage) throw new PlanRequiredError(planMessage);
      // Prefer the worker's own sentence; fall back to naming the endpoint,
      // since this is a separate deployment and an undeployed function
      // otherwise surfaces only as "non-2xx status code".
      const workerMessage = await workerErrorMessage(error);
      if (await isAiBusyError(error)) {
        throw new AiBusyError(
          workerMessage ??
            "The AI marker is briefly rate-limited. Nothing was lost — wait a few seconds, then try again.",
        );
      }
      throw new Error(
        workerMessage ??
          `AI marking is unavailable right now (ai-correction): ${(error as Error)?.message ?? "no data"}`,
      );
    }
    return payload;
  };

  /** Invoke the worker, retrying once only for a capacity refusal. */
  const invokeAndUnwrap = async () => {
    for (let attempt = 0; ; attempt += 1) {
      try {
        return await unwrap(await invoke());
      } catch (error) {
        if (!(error instanceof AiBusyError) || attempt >= CAPACITY_RETRIES) throw error;
        await new Promise((resolve) => setTimeout(resolve, CAPACITY_RETRY_DELAY_MS));
      }
    }
  };

  type WorkerData = Awaited<ReturnType<typeof invoke>>["data"];
  let data = (await invokeAndUnwrap()) as WorkerData;
  // A marking with no total against it is not a verdict, it is a marking that
  // failed to read a question out of a terse submission (measured: "Question 3
  // (a): Solve 2x + 3 = 11 -> x = 4" came back 0/0 once in five, 1/1 the rest).
  // One retry turns it into a real mark rather than a 0% result.
  if (
    Number(data.total_possible ?? 0) === 0 &&
    !answerFiles?.length &&
    Boolean(paperRef || structured)
  ) {
    data = (await invokeAndUnwrap()) as WorkerData;
    // Still nothing to mark: the second attempt is not a verdict either, and
    // returning it would save a 0/0 script — a paper Progress counts that has
    // no percentage against it and an XP award for a marking that never
    // happened. Refuse it instead, so the caller keeps the answers and can
    // resubmit.
    if (Number(data.total_possible ?? 0) === 0) {
      throw new Error(
        "The marker could not read a markable answer out of that, so nothing was saved. Try again, or paste your working question by question.",
      );
    }
  }
  return {
    corrected_papers: data.corrected_papers ?? [],
    overall_grade: data.overall_grade ?? 0,
    total_possible: data.total_possible ?? 0,
    total_earned: data.total_earned ?? 0,
    audit_ref: data.audit_ref ?? "",
    source: data.source,
    model: data.model,
    // These are the worker's own grounding verdict, not something the panel may
    // infer. Dropping them here made an ungrounded marking look identical to a
    // scheme-grounded one, and hid the positive grounded state entirely.
    review_queue: data.review_queue,
    marking: data.marking,
    mark_scheme: data.mark_scheme,
    grounding: data.grounding,
  };
}

/** One lost mark, explained from the saved correction by the ai-explain worker. */
export interface MarkExplanation {
  what_went_wrong: string;
  what_the_examiner_wanted: string;
  do_this_next_time: string;
}

export interface ExplainMarkResult {
  explanation: MarkExplanation;
  cached: boolean;
  model?: string;
}

/**
 * Ask the ai-explain worker to explain one lost mark.
 *
 * The worker re-reads the saved correction; this call sends only references,
 * never the marked text. A 403 plan refusal becomes PlanRequiredError, which
 * the dialog renders as the upgrade card rather than a generic error.
 */
export async function explainMark(
  auditRef: string,
  questionIndex: number,
  pointIndex: number,
): Promise<ExplainMarkResult> {
  const { data, error } = await supabase.functions.invoke("ai-explain", {
    body: { auditRef, questionIndex, pointIndex },
    ...aiRequest,
  });
  if (error || !data) {
    const planMessage = await planRequiredFrom(error);
    if (planMessage) throw new PlanRequiredError(planMessage);
    const workerMessage = await workerErrorMessage(error);
    throw new Error(
      workerMessage ??
        `Mark explanations are unavailable right now (ai-explain): ${error?.message ?? "no data"}`,
    );
  }
  return {
    explanation: data.explanation as MarkExplanation,
    cached: Boolean(data.cached),
    model: data.model,
  };
}

// Shape for a single question (used by the client to build the array)
export interface CorrectedPaperInput {
  question?: string;
  answer?: string;
  text?: string;
  idx?: number;
}

/**
 * Insert a persisted AI correction row into `ai_correction` (the student
 * who triggered the call is the owner, per the RLS policy).
 */
export async function persistCorrection(
  paperText: string,
  corrected: CorrectedPaper[],
  subjectLevelId: string | undefined,
  model: string,
): Promise<{ id: string }> {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  // A failed auth read must not be reported as "Not signed in" — that blamed the
  // student for a request that never landed.
  if (userError) throw userError;
  const user = userData.user;
  if (!user) throw new Error("Not signed in");

  const { data, error } = await supabase
    .from("ai_correction")
    .insert({
      user_id: user.id,
      subject_level_id: subjectLevelId ?? null,
      paper_text: paperText,
      corrected_papers: corrected as unknown as Json,
      overall_grade: corrected.reduce((s, q) => s + q.marks_earned, 0) /
        Math.max(1, corrected.reduce((s, q) => s + q.total_marks, 0)) * 100,
      total_possible: corrected.reduce((s, q) => s + q.total_marks, 0),
      total_earned: corrected.reduce((s, q) => s + q.marks_earned, 0),
      model,
    })
    .select("id")
    .single();
  if (error) throw error;
  return { id: data.id };
}
