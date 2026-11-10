// A short, kind note for the tab that a newer sign-in replaced.
//
// The sign-out itself is correct — one live session per account — but it used to
// arrive with no explanation, which reads as being kicked out for no reason.
// This says what happened, that nothing was lost, and offers the one useful
// action. It renders globally so it is visible whether the student landed on
// /auth or stayed on a public page.
import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  clearSessionReplaced,
  readSessionNotice,
  subscribeSessionReplaced,
} from "@/lib/sessionNotice";

export function SessionReplacedNotice() {
  const notice = useSyncExternalStore(
    subscribeSessionReplaced,
    readSessionNotice,
    // Prerendering has no sessionStorage and no ended session.
    () => null,
  );

  if (!notice) return null;
  const expired = notice === "expired";

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 top-20 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl border border-primary/30 bg-card p-4 shadow-[var(--shadow-card)]"
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-sm font-semibold">
            {expired ? "Session ended" : "Signed out on this tab"}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {expired
              ? "Your session reached its inactivity or absolute time limit, so it was ended. Nothing you worked on is lost. Sign in again here to carry on where you left off."
              : "Your account was signed in somewhere else, so this tab was signed out. Nothing you worked on is lost. Sign in again here to carry on where you left off."}
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button asChild size="sm">
              <Link to="/auth" onClick={() => clearSessionReplaced()}>
                Sign in again
              </Link>
            </Button>
            <Button size="sm" variant="ghost" onClick={() => clearSessionReplaced()}>
              Not now
            </Button>
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="h-7 w-7 shrink-0"
          aria-label="Dismiss"
          onClick={() => clearSessionReplaced()}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
