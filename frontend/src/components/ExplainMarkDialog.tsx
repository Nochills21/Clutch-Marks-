// "Explain this mark" — one lost mark, explained from the marking that produced
// it. Deliberately not a chat: the worker re-reads the saved correction and no
// free text from the browser reaches the model.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Lock, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { explainMark, isPlanRequiredError, type MarkExplanation } from "@/lib/ai";
import { sanitizeErrorMessage } from "@/lib/net";

type State =
  | { status: "loading" }
  | { status: "ready"; explanation: MarkExplanation; cached: boolean }
  | { status: "plan"; message: string }
  | { status: "error"; message: string };

export interface ExplainMarkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  auditRef: string;
  questionIndex: number;
  pointIndex: number;
  point: string;
  band: boolean;
}

const SECTIONS = [
  ["What the examiner saw", "what_went_wrong"],
  ["What the scheme wanted", "what_the_examiner_wanted"],
  ["Next time", "do_this_next_time"],
] as const;

export function ExplainMarkDialog({
  open,
  onOpenChange,
  auditRef,
  questionIndex,
  pointIndex,
  point,
  band,
}: ExplainMarkDialogProps) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    setState({ status: "loading" });
    explainMark(auditRef, questionIndex, pointIndex)
      .then((result) => {
        if (alive) {
          setState({ status: "ready", explanation: result.explanation, cached: result.cached });
        }
      })
      .catch((error: unknown) => {
        if (!alive) return;
        if (isPlanRequiredError(error)) {
          setState({ status: "plan", message: error.message });
          return;
        }
        setState({
          status: "error",
          message: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
        });
      });
    return () => {
      alive = false;
    };
  }, [open, auditRef, questionIndex, pointIndex, attempt]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
            How this mark was decided
          </DialogTitle>
          <DialogDescription>
            {band ? "Assessment criterion" : "Mark scheme point"}: {point}
          </DialogDescription>
        </DialogHeader>

        <div aria-live="polite">
          {state.status === "loading" && (
            <div className="space-y-3">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Reading the mark scheme…
              </p>
              <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
              <div className="h-3 w-full animate-pulse rounded bg-muted" />
              <div className="h-3 w-3/5 animate-pulse rounded bg-muted" />
            </div>
          )}

          {state.status === "ready" && (
            <div className="space-y-4">
              {SECTIONS.map(([label, key]) => (
                <section key={key}>
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {label}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed">{state.explanation[key]}</p>
                </section>
              ))}
              <p className="text-xs text-muted-foreground">
                This explains the mark you were given. If your answer genuinely meets the scheme,
                you can still claim the mark from the checklist.
                {state.cached ? " · Saved from your last look." : null}
              </p>
            </div>
          )}

          {state.status === "plan" && (
            <div className="space-y-3">
              <p className="flex items-start gap-2 text-sm">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span>{state.message}</span>
              </p>
              <Button asChild className="w-full">
                <Link to="/pricing">See the full plan</Link>
              </Button>
            </div>
          )}

          {state.status === "error" && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">{state.message}</p>
              <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
                Try again
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ExplainMarkDialog;
