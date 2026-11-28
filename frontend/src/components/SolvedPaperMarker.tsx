// AI Marker: upload a solved past paper (photos or PDFs of your handwriting)
// and have it marked against the mark scheme, question by question.
//
// Paid feature. The gate is enforced server-side by the `ai-correction` worker
// (403 `plan_required`); this component mirrors it so a free student sees an
// upgrade card instead of a button that can only fail. A stale client — one
// that thinks it has a plan after it lapsed — is caught too: a
// `PlanRequiredError` from the worker swaps the form for the same upgrade card.
//
// Nothing about the student's script is stored anywhere but the private
// `homework-uploads` bucket, under their own uid, and the marked script is
// rendered through the branded PDF frame so the result carries our watermark.

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { usePlanAccess } from "@/hooks/useSubscription";
import { sanitizeErrorMessage } from "@/lib/net";
import { useToast } from "@/hooks/useToast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  MAX_SCRIPT_FILES,
  formatScriptSize,
  removeAnswerScripts,
  uploadAnswerScript,
  validateScriptFile,
  type UploadedScript,
} from "@/lib/answerScripts";
import {
  callPaperCorrector,
  isPlanRequiredError,
  type AiCorrectionOutput,
  type CorrectedPaper,
  type PaperRef,
} from "@/lib/ai";
import { markScriptToItems } from "@/lib/markingScript";
import { SITE } from "@/lib/site";
import { supportMailto } from "@/lib/support";
import DOMPurify from "dompurify";
import { inlineMarkdownToHtml } from "@/lib/objectiveTeach";
import { indicativeGradeLabel } from "@/lib/gradeBoundaries";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  FileText,
  Loader2,
  Lock,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
  X,
} from "lucide-react";

/** One disputed point, as the panel tracks it while the claim is being made. */
interface OverrideEntry {
  open: boolean;
  reason: string;
  saving: boolean;
  awarded: boolean;
}

export interface SolvedPaperMarkerProps {
  subjectLevelId?: string | null;
  paperRef?: PaperRef | null;
  title?: string;
  subject?: string | null;
  level?: string | null;
  /** Fired when a marking completes, so the host can refresh its history tab. */
  onMarked?: () => void;
  /**
   * One strip instead of the full upsell card when the account is locked.
   * Used where this component sits above content that must stay visible (the
   * past-paper archive), because the full card is tall enough to push a grid
   * below the fold.
   */
  compact?: boolean;
}

type Stage = "idle" | "uploading" | "marking" | "done";

interface QueuedScript {
  id: string;
  file: File;
  uploaded?: UploadedScript;
}

const SOURCE_LABEL: Record<string, string> = {
  paste: "Typed answers",
  upload: "Uploaded script",
  mixed: "Uploaded script + typed answers",
};

/** Tone for a per-question mark: full, nil, or partial. */
function markTone(paper: CorrectedPaper): string {
  if (paper.total_marks > 0 && paper.marks_earned >= paper.total_marks) return "bg-emerald-500";
  if (paper.total_marks > 0 && paper.marks_earned <= 0) return "bg-red-500";
  return "bg-amber-500";
}

/** Weight of one checklist point; rows written before `marks` existed count as 1. */
function pointMarks(point: { marks?: number }): number {
  const n = Number(point.marks);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

function checklistEarned(points: { verdict: string; marks?: number }[]): number {
  return points.reduce(
    (sum, point) => sum + (point.verdict === "PASS" ? pointMarks(point) : 0),
    0,
  );
}

function checklistAvailable(points: { marks?: number }[]): number {
  return points.reduce((sum, point) => sum + pointMarks(point), 0);
}

/**
 * The gate card. Shown to free users and to anyone the worker has just refused,
 * so it never advertises a feature the account cannot use.
 */
function UpgradeCard({ lapsed = false, compact = false }: { lapsed?: boolean; compact?: boolean }) {
  if (compact) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
              <Lock className="h-4 w-4 text-primary" />
            </div>
            <div className="text-sm">
              <p className="font-medium">
                {lapsed ? "Your plan has ended — AI marking is paused" : "AI marking is part of the full plan"}
              </p>
              <p className="text-muted-foreground">
                Mark a solved paper question by question, against its mark scheme.
              </p>
            </div>
          </div>
          <Button asChild size="sm" className="gap-2 shrink-0">
            <Link to="/pricing">
              <Sparkles className="h-4 w-4" /> View plans
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="neon-border border-dashed">
      <CardContent className="flex flex-col items-center px-6 py-12 text-center">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
          <Lock className="h-7 w-7 text-primary" />
        </div>
        <h2 className="text-xl font-semibold">
          {lapsed ? "Your plan has ended — AI marking is paused" : "AI marking is part of the full plan"}
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Solve any past paper on paper, upload it, and our examiner marks each answer
          question by question before you would have finished checking it yourself.
        </p>
        <ul className="mt-6 max-w-md space-y-2 text-left text-sm text-muted-foreground">
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Every question marked question by question, with method marks and follow-through, and a note on which source was used.
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Works from photographs or PDFs of your handwriting — no typing up first.
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Keeps a branded, watermarked marked script you can download and revise from.
          </li>
        </ul>
        <Button
          asChild
          size="lg"
          className="mt-7 gap-2 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] text-primary-foreground"
        >
          <Link to="/pricing">
            <Sparkles className="h-4 w-4" /> View plans
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export function SolvedPaperMarker({
  subjectLevelId,
  paperRef,
  title = "AI Marker",
  subject,
  level,
  onMarked,
  compact = false,
}: SolvedPaperMarkerProps) {
  const { user } = useAuth();
  const { loading: planLoading, isPreview } = usePlanAccess();
  const { toast } = useToast();

  const [queued, setQueued] = useState<QueuedScript[]>([]);
  const [notes, setNotes] = useState("");
  const [stage, setStage] = useState<Stage>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiCorrectionOutput | null>(null);
  const [markedFileNames, setMarkedFileNames] = useState<string[]>([]);
  const [planBlocked, setPlanBlocked] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [downloading, setDownloading] = useState(false);
  // Phase 3.2 — a withheld point the student believes they earned. "Award and
  // flag": the mark moves in this panel straight away, and the same click writes
  // a row an admin reviews. The marker's own record is never rewritten.
  const [overrides, setOverrides] = useState<Record<string, OverrideEntry>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  if (planLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  // Marking a named paper is free for any signed-in account (2026-11-28): the
  // worker exempts anything carrying a `paperRef`, because a paper and its mark
  // scheme are the product there. Only the general "mark my work" form — no
  // paper behind it — is the plan's. `planBlocked` still wins, because a stale
  // client talking to an older worker should see the honest card.
  if (planBlocked || (!paperRef && isPreview)) return <UpgradeCard lapsed={planBlocked} compact={compact} />;

  const busy = stage === "uploading" || stage === "marking";
  // A paper-scoped marking grounds each answer against the scheme row for the
  // question it answers. Text the parser cannot turn into a question and an
  // answer ("3(a) x = 4") gets matched to whatever row the marker picks: measured
  // on the IAL maths paper, an unrelated quotient-rule question and every mark
  // lost. So for a paper-scoped marking with nothing uploaded the question is
  // required, not merely advised, and the hint says why while they type.
  // A submission with an uploaded script, or text it can read, is untouched.
  const notesNeedQuestion =
    Boolean(paperRef) && queued.length === 0 && notes.trim().length > 0 && !markScriptToItems(notes);
  const canMark =
    !busy &&
    (queued.length > 0 || (notes.trim().length > 0 && !notesNeedQuestion));

  const overrideKey = (qIndex: number, pIndex: number) => `${qIndex}:${pIndex}`;
  const awardedFor = (qIndex: number) =>
    Object.entries(overrides).filter(([k, v]) => k.startsWith(`${qIndex}:`) && v.awarded).length;
  const totalAwarded = Object.values(overrides).filter((o) => o.awarded).length;
  const markedEarned = result?.total_earned ?? 0;
  const markedTotal = result?.total_possible ?? 0;
  // Never above the paper's own total: a student cannot award more marks than
  // the questions are worth, even by claiming every point.
  const provisionalEarned = Math.min(markedTotal, markedEarned + totalAwarded);
  const provisionalGrade = markedTotal > 0
    ? Math.round((provisionalEarned / markedTotal) * 100)
    : result?.overall_grade ?? 0;

  const setOverride = (key: string, patch: Partial<OverrideEntry>) =>
    setOverrides((current) => ({
      ...current,
      [key]: { open: false, reason: "", saving: false, awarded: false, ...current[key], ...patch },
    }));

  /**
   * Award a missed point and flag it. The database is the record: `mark_disputes`
   * is insert-only for a student, so the award cannot later be re-written by the
   * browser — only an admin can resolve the claim.
   */
  const awardPoint = async (qIndex: number, pIndex: number, point: string) => {
    if (!user || !result) return;
    const key = overrideKey(qIndex, pIndex);
    const reason = (overrides[key]?.reason ?? "").trim();
    if (reason.length < 10) {
      toast({
        title: "Say a little more",
        description: "One sentence on why your wording earns the mark (at least 10 characters).",
        variant: "destructive",
      });
      return;
    }
    const question = result.corrected_papers[qIndex];
    setOverride(key, { saving: true });
    const { error: insertError } = await supabase.from("mark_disputes").insert({
      user_id: user.id,
      audit_ref: question?.audit_ref || result.audit_ref || "",
      question: question?.question ?? "",
      point,
      verdict: "MISS",
      reason,
      marks: 1,
    });
    if (insertError) {
      const duplicate = insertError.code === "23505";
      toast({
        title: duplicate ? "Already flagged" : "Could not flag that mark",
        description: duplicate
          ? "You've already claimed this point on this paper."
          : insertError.message,
        variant: "destructive",
      });
      setOverride(key, { saving: false });
      return;
    }
    setOverride(key, { saving: false, awarded: true, open: false });
    toast({
      title: "Mark awarded — flagged for review",
      description: "It now counts in your marked total, and your teacher can see the claim.",
    });
  };

  const addFiles = (files: FileList | File[] | null) => {
    if (!files) return;
    const incoming = Array.from(files);
    if (incoming.length === 0) return;
    setError(null);

    const room = MAX_SCRIPT_FILES - queued.length;
    if (room <= 0) {
      toast({
        title: `Up to ${MAX_SCRIPT_FILES} pages`,
        description: "Remove one before adding another.",
        variant: "destructive",
      });
      return;
    }

    const accepted: QueuedScript[] = [];
    for (const file of incoming.slice(0, room)) {
      const check = validateScriptFile(file);
      if (check.ok === false) {
        toast({ title: "Can't use that file", description: check.error, variant: "destructive" });
        continue;
      }
      accepted.push({ id: crypto.randomUUID(), file });
    }
    if (incoming.length > room) {
      toast({
        title: `Only ${MAX_SCRIPT_FILES} pages at a time`,
        description: "The first ones are in the list — mark them, then add the rest.",
      });
    }
    if (accepted.length > 0) setQueued((prev) => [...prev, ...accepted]);
  };

  const removeQueued = (id: string) => {
    const target = queued.find((q) => q.id === id);
    setQueued((prev) => prev.filter((q) => q.id !== id));
    // Already in storage: take it out again rather than leaving an orphan.
    if (target?.uploaded) {
      void removeAnswerScripts([target.uploaded]).catch(() => undefined);
    }
  };

  const reset = () => {
    setQueued([]);
    setNotes("");
    setResult(null);
    setMarkedFileNames([]);
    setError(null);
    setStage("idle");
  };

  const markPaper = async () => {
    if (!user) {
      toast({
        title: "Sign in to use the AI marker",
        description: "Your marked scripts are saved to your account.",
        variant: "destructive",
      });
      return;
    }
    setError(null);
    setResult(null);
    // Immediate acknowledgement: marking takes a while, so the student knows
    // the paper is in the queue rather than staring at a spinner wondering.
    toast({
      title: "Paper submitted",
      description: "Your paper will be corrected soon — marking usually takes under a minute.",
    });
    let uploadPhase = true;
    const uploadedNow: UploadedScript[] = [];

    try {
      setStage("uploading");
      for (const item of queued) {
        if (item.uploaded) {
          uploadedNow.push(item.uploaded);
          continue;
        }
        const done = await uploadAnswerScript(item.file, user.id);
        uploadedNow.push(done);
        setQueued((prev) => prev.map((q) => (q.id === item.id ? { ...q, uploaded: done } : q)));
      }

      setStage("marking");
      uploadPhase = false;
      const out = await callPaperCorrector(
        notes,
        "gemini",
        subjectLevelId ?? undefined,
        paperRef ?? undefined,
        uploadedNow,
      );

      setResult(out);
      setMarkedFileNames(queued.map((q) => q.file.name));
      setStage("done");
      toast({
        title: "Your corrected paper is ready",
        description: `Overall grade: ${out.overall_grade}% (${out.total_earned}/${out.total_possible} marks). Find it anytime under “My marked papers”.`,
      });
      onMarked?.();
    } catch (e: unknown) {
      if (isPlanRequiredError(e)) {
        // The plan lapsed while this page was open — the server is the truth.
        setQueued([]);
        setStage("idle");
        setPlanBlocked(true);
        return;
      }
      if (uploadPhase) {
        // A page never reached storage: drop what did, so nothing is orphaned.
        void removeAnswerScripts(uploadedNow).catch(() => undefined);
        setQueued((prev) => prev.map((q) => ({ ...q, uploaded: undefined })));
      }
      const message = sanitizeErrorMessage(e, "Marking failed — please try again.");
      setError(message);
      setStage("idle");
      toast({ title: "Couldn't mark this paper", description: message, variant: "destructive" });
    }
  };

  const downloadMarked = async () => {
    if (!result) return;
    setDownloading(true);
    try {
      const { exportMarkedPaperToPdf } = await import("@/lib/pdfExport");
      await exportMarkedPaperToPdf(result, {
        title: title || "Marked past paper",
        studentName: (user?.user_metadata?.full_name as string | undefined) ?? null,
        subject: subject ?? null,
        level: level ?? null,
        source: result.source ?? null,
        answerFiles: markedFileNames,
        reference: result.audit_ref,
        identity: { owner: user?.email ?? null, ref: result.audit_ref },
      });
    } catch (e: unknown) {
      toast({
        title: "Couldn't build the PDF",
        description: e instanceof Error ? e.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setDownloading(false);
    }
  };

  // ── result ─────────────────────────────────────────────────────────────
  if (result) {
    const watermark = result.corrected_papers[0]?.watermark;
    return (
      <Card className="neon-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" /> {title} result
          </CardTitle>
          <CardDescription>
            {/* The worker's model id stays in the persisted row for debugging
                but is never shown: students saw raw ids like
                `@cf/meta/…-fp8` here. */}
            {SOURCE_LABEL[result.source ?? "upload"] ?? "Uploaded script"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-primary/5 px-5 py-4">
            <div>
              <p className="text-[12px] md:text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                Overall grade
              </p>
              <p className="text-4xl font-bold leading-none text-primary">
                {provisionalGrade}%
                <span className="ml-2 align-middle text-base font-semibold text-muted-foreground">
                  {indicativeGradeLabel(result.overall_grade)}
                </span>
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {provisionalEarned} of {result.total_possible} marks ·{" "}
              {result.corrected_papers.length} question
              {result.corrected_papers.length === 1 ? "" : "s"}
            </p>
          </div>

          {result.grounding?.status === "grounded" && (
            <p className="flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Marked against the official mark scheme
                {result.mark_scheme?.chars
                  ? ` — ${result.mark_scheme.chars.toLocaleString()} characters`
                  : ""}
                {result.mark_scheme?.pages
                  ? ` from ${result.mark_scheme.pages} page${result.mark_scheme.pages === 1 ? "" : "s"}`
                  : ""}
                .
              </span>
            </p>
          )}

          {result.grounding?.status === "ungrounded" && (
            <p className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-400">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {result.grounding.warning ??
                  "No mark scheme was on file for this paper, so these marks are indicative."}
              </span>
            </p>
          )}

          {totalAwarded > 0 && (
            <p className="text-xs text-muted-foreground">
              Includes {totalAwarded} mark{totalAwarded === 1 ? "" : "s"} you awarded yourself —
              flagged for review, and the marker's own mark stays on record.
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <Button className="gap-2" onClick={downloadMarked} disabled={downloading}>
              {downloading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Building PDF…
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" /> Download marked script (PDF)
                </>
              )}
            </Button>
            <Button variant="outline" className="gap-2" onClick={reset}>
              <RotateCcw className="h-4 w-4" /> Mark another paper
            </Button>
          </div>

          <div className="space-y-2">
            {result.corrected_papers.map((paper, index) => (
              <div key={`${paper.question}-${index}`} className="rounded-lg border p-4">
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${markTone(paper)}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium">{paper.question}</p>
                      <Badge variant="outline" className="shrink-0 font-mono text-[12px] md:text-[11px]">
                        {paper.marks_earned + awardedFor(index)}/{paper.total_marks}
                      </Badge>
                    </div>
                    {paper.mark_points && paper.mark_points.length > 0 && (
                      <div className="space-y-1 rounded-md bg-muted/40 px-2.5 py-2">
                        <p className="text-[12px] md:text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          {/* Phase 3.3: an English writing task is marked on band
                              descriptors, not on mark-scheme points, and the
                              criteria do not count one-per-mark. */}
                          {paper.marking_mode === "band"
                            ? `Assessment criteria — ${paper.band || "band placement"}`
                            : (
                              <>
                                Mark scheme points —{" "}
                                {checklistEarned(paper.mark_points)} of{" "}
                                {checklistAvailable(paper.mark_points)} earned
                              </>
                            )}
                        </p>
                        <ul className="space-y-1">
                          {paper.mark_points.map((point, pointIndex) => (
                            <li
                              key={`${point.point}-${pointIndex}`}
                              className="flex items-start gap-1.5 text-xs leading-snug"
                            >
                              {point.verdict === "PASS" ? (
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                              ) : (
                                <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                              )}
                              <span className="min-w-0">
                                <span className="sr-only">
                                  {point.verdict === "PASS" ? "Awarded: " : "Not awarded: "}
                                </span>
                                <span
                                  className={
                                    point.verdict === "PASS" ? "text-foreground" : "text-muted-foreground"
                                  }
                                >
                                  {point.point}
                                </span>
                                {pointMarks(point) > 1 && (
                                  <span className="whitespace-nowrap text-muted-foreground">
                                    {" "}· {pointMarks(point)} marks
                                  </span>
                                )}
                                {point.evidence && (
                                  <span className="text-muted-foreground"> — {point.evidence}</span>
                                )}
                                {point.verdict === "MISS" && (
                                  <div className="mt-1.5">
                                    {overrides[overrideKey(index, pointIndex)]?.awarded ? (
                                      <Badge variant="secondary" className="text-[11px] md:text-[10px]">
                                        Awarded · under review
                                      </Badge>
                                    ) : overrides[overrideKey(index, pointIndex)]?.open ? (
                                      <div className="space-y-1.5">
                                        <Textarea
                                          value={overrides[overrideKey(index, pointIndex)]?.reason ?? ""}
                                          onChange={(e) =>
                                            setOverride(overrideKey(index, pointIndex), { reason: e.target.value })
                                          }
                                          placeholder={paper.marking_mode === "band"
                                            ? "Why does this piece meet the next band? Quote what you wrote."
                                            : "Why does your wording earn this mark? Quote what you wrote."}
                                          className="min-h-[58px] text-xs"
                                          aria-label={`Why your answer earns: ${point.point}`}
                                        />
                                        <div className="flex flex-wrap gap-1.5">
                                          <Button
                                            size="sm"
                                            className="h-7 text-xs"
                                            disabled={overrides[overrideKey(index, pointIndex)]?.saving}
                                            onClick={() => awardPoint(index, pointIndex, point.point)}
                                          >
                                            Award this mark
                                          </Button>
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-7 text-xs"
                                            onClick={() =>
                                              setOverride(overrideKey(index, pointIndex), { open: false })
                                            }
                                          >
                                            Cancel
                                          </Button>
                                        </div>
                                      </div>
                                    ) : (
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-10 px-2 text-[12px] md:text-[11px] text-muted-foreground hover:text-foreground md:h-6 md:px-1"
                                        onClick={() => setOverride(overrideKey(index, pointIndex), { open: true })}
                                      >                                            <Scale className="mr-1 h-3 w-3" aria-hidden="true" />
                                            {paper.marking_mode === "band"
                                              ? "I deserved a higher band"
                                              : "My phrasing is equivalent"}
                                      </Button>
                                    )}
                                  </div>
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                        {paper.marking_mode !== "band" &&
                          (checklistEarned(paper.mark_points) !== paper.marks_earned) && (
                          <p className="text-[12px] md:text-[11px] text-muted-foreground">
                            This checklist and the mark disagree — treat the mark as provisional and your teacher's
                            marking as final.
                          </p>
                        )}
                      </div>
                    )}
                    {paper.original_answer && (
                      <p className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground/70">You wrote: </span>
                        {paper.original_answer}
                      </p>
                    )}
                    {paper.correct_answer && (
                      <p className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground/70">
                          {result.grounding?.status === "grounded" ? "Mark scheme: " : "Examiner's answer: "}
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(inlineMarkdownToHtml(paper.correct_answer)) }} />
                      </p>
                    )}
                    {(paper.feedback || paper.comment) && (
                      <p
                        className="text-xs italic text-muted-foreground"
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(
                            inlineMarkdownToHtml([paper.feedback, paper.comment].filter(Boolean).join(" ")),
                          ),
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {watermark && (
            <>
              <Separator />
              <p className="text-[12px] md:text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {watermark}
              </p>
            </>
          )}
        </CardContent>
      </Card>
    );
  }

  // ── uploader ───────────────────────────────────────────────────────────
  return (
    <Card className="neon-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="h-5 w-5 text-primary" /> {title}
        </CardTitle>
        <CardDescription>
          Photograph or scan your handwritten answers (or attach the paper as a PDF). The
          examiner marks every question and tells you which source it used.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!paperRef && (
          <p className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-400">
            This upload is not tied to a paper, so marks come from the syllabus and are
            indicative. To mark against a paper&apos;s own scheme, open{" "}
            <Link to="/past-papers" className="underline hover:text-foreground">
              Past Papers
            </Link>{" "}
            and choose Submit for marking on that paper.
          </p>
        )}
        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {error && (
          <p className="text-xs text-muted-foreground">
            If it fails again, email{" "}
            <a
              href={supportMailto("AI Marker — marking failed")}
              className="underline hover:text-foreground"
            >
              {SITE.supportEmail}
            </a>{" "}
            with the paper you uploaded and the message above; we can mark it by hand.
          </p>
        )}

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            addFiles(e.dataTransfer?.files ?? null);
          }}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.webp,.gif"
            className="hidden"
            onChange={(e) => {
              addFiles(e.target.files);
              // Allow re-selecting the same file after removing it.
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy || queued.length >= MAX_SCRIPT_FILES}
            className={`flex w-full flex-col items-center gap-2 rounded-xl border border-dashed px-4 py-8 text-center transition-colors ${
              dragging
                ? "border-primary bg-primary/5"
                : "border-border bg-secondary/30 hover:border-primary/40"
            } disabled:cursor-not-allowed disabled:opacity-60`}
          >
            <Upload className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">Drop your pages here, or choose files</span>
            <span className="text-xs text-muted-foreground">
              Up to {MAX_SCRIPT_FILES} pages · PDF or photos · 12 MB each
            </span>
          </button>
        </div>

        {queued.length > 0 && (
          <ul className="space-y-2">
            {queued.map((item, index) => (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-lg border px-3 py-2 text-sm"
              >
                <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate" title={item.file.name}>
                  {index + 1}. {item.file.name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatScriptSize(item.file.size)}
                </span>
                {item.uploaded && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-label="Uploaded" />
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 shrink-0 md:h-7 md:w-7"
                  aria-label={`Remove ${item.file.name}`}
                  disabled={busy}
                  onClick={() => removeQueued(item.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-2">
          <label htmlFor="ai-marker-notes" className="text-sm font-medium">
            Notes for the examiner <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <Textarea
            id="ai-marker-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            disabled={busy}
            aria-describedby={notesNeedQuestion ? "ai-marker-notes-help" : undefined}
            placeholder="e.g. I only attempted questions 1–6. Or paste typed answers here instead of uploading."
          />
          {notesNeedQuestion && (
            <p id="ai-marker-notes-help" className="text-xs text-amber-700 dark:text-amber-400">
              Add the question you answered, or the marker cannot tell what your working belongs
              to. Paste the question with your answer, or upload your script.
            </p>
          )}
        </div>

        {stage === "marking" && (
          <div className="flex items-start gap-2 rounded-md bg-primary/10 px-3 py-2 text-sm text-primary">
            <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" />
            <span>Your paper has been submitted. The examiner is reading your answers now — hang tight.</span>
          </div>
        )}

        <Button className="w-full gap-2" onClick={markPaper} disabled={!canMark}>
          {stage === "uploading" && (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Uploading your pages…
            </>
          )}
          {stage === "marking" && (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Marking your paper…
            </>
          )}
          {stage === "idle" && (
            <>
              <Sparkles className="h-4 w-4" /> {error ? "Try again" : "Mark my paper"}
            </>
          )}
        </Button>

        <p className="text-[12px] md:text-[11px] text-muted-foreground">
          Your script stays private to your account. Marking is a study aid, not an official
          Cambridge result.
        </p>
      </CardContent>
    </Card>
  );
}

export default SolvedPaperMarker;
