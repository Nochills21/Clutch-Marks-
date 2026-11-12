// The dock: what is happening now, without leaving the page.
//
// It renders state and calls the same helpers the dashboard uses; it owns no
// timer of its own. `useXP` reads `my_xp_summary`, which already carries the
// active and paused session, so the dock and the dashboard cannot disagree.
//
// The due-card count is published by the flashcards screen after it has paid for
// the progress read and cached card→set map; the dock only subscribes, so it
// never repeats that estate-wide download.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useXP } from "@/hooks/useXP";
import { useDueCards } from "@/hooks/useDueCards";
import { useOnline } from "@/lib/offline/useOnline";
import { clearDueCards } from "@/lib/dueCards";
import { sanitizeErrorMessage } from "@/lib/net";
import {
  SESSION_CHOICES,
  finishFocusSession,
  resumeFocusSession,
  startFocusSession,
  type SessionMinutes,
} from "@/lib/gamification";
import { activeMinutes, pausedSessionIsCurrent } from "@/lib/focusSession";
import { cn } from "@/lib/utils";

export function DesktopDock() {
  const { user } = useAuth();
  const { summary, loading, refresh } = useXP();
  const { online, pending, refresh: refreshQueue } = useOnline(user?.id);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dueCards = useDueCards(user?.id ?? null);

  useEffect(() => {
    if (!user) clearDueCards();
  }, [user]);

  const active = summary?.today_active_session ?? null;
  const pausedSession = summary?.paused_session ?? null;
  const paused = pausedSession && pausedSessionIsCurrent(pausedSession) ? pausedSession : null;
  const planned = active?.planned_minutes ?? SESSION_CHOICES[1];
  const elapsed = active ? activeMinutes(active) : 0;
  const percent = active ? Math.min(100, Math.round((elapsed / planned) * 100)) : 0;

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      await refresh();
      await refreshQueue();
    } catch (e) {
      setError(sanitizeErrorMessage(e, "Could not save that — nothing was lost."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      data-desktop-dock
      aria-label="Now studying"
      role="region"
      className="fixed inset-x-0 bottom-0 z-40 flex h-[var(--desk-dock-height)] items-center gap-4 border-t border-[hsl(var(--desk-bar-edge))] bg-[hsl(var(--desk-glass))] px-3 backdrop-blur-xl"
    >
      {!user ? (
        <div className="flex min-w-0 items-center gap-3">
          <p className="truncate text-[13px] text-muted-foreground">
            Sign in to keep your progress, streak and saved cards.
          </p>
          {!online && (
            <span className="shrink-0 text-[12px] text-muted-foreground">No connection</span>
          )}
          <Button asChild size="sm" className="shrink-0">
            <Link to="/auth">Sign in</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {active ? (
              <>
                <div className="relative grid h-9 w-9 shrink-0 place-items-center">
                  <svg viewBox="0 0 36 36" className="absolute inset-0 h-9 w-9 -rotate-90" aria-hidden="true">
                    <circle cx="18" cy="18" r="15" fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="3"
                      strokeDasharray={`${(percent / 100) * 94.2} 94.2`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <Play className="relative h-3 w-3 text-primary" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium leading-tight text-foreground">
                    {elapsed >= planned
                      ? `You have done your ${planned} minutes`
                      : `Focus session · ${elapsed} of ${planned} min`}
                  </p>
                  <p className="truncate text-[12px] leading-tight text-muted-foreground">
                    {elapsed >= planned
                      ? "Finish whenever you are ready."
                      : `${Math.max(planned - elapsed, 0)} min to go`}
                  </p>
                </div>
                <div className="ml-2 flex shrink-0 items-center gap-1.5">
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={busy}
                    onClick={() => void run(() => finishFocusSession(active.id, false))}
                    className="gap-1.5 text-muted-foreground"
                  >
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause
                  </Button>
                  <Button size="sm" disabled={busy} onClick={() => void run(() => finishFocusSession(active.id, true))} className="gap-1.5">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Finish
                  </Button>
                </div>
              </>
            ) : paused ? (
              <>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium leading-tight text-foreground">
                    Session set aside · {paused.planned_minutes} min
                  </p>
                  <p className="truncate text-[12px] leading-tight text-muted-foreground">
                    Your progress is kept.
                  </p>
                </div>
                <Button
                  size="sm"
                  disabled={busy}
                  onClick={() => void run(() => resumeFocusSession(paused.id))}
                  className="ml-2 shrink-0 gap-1.5"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </Button>
              </>
            ) : (
              <>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium leading-tight text-foreground">
                    No session running
                  </p>
                  <p className="truncate text-[12px] leading-tight text-muted-foreground">
                    A short session counts the same as a long one.
                  </p>
                </div>
                <Button
                  size="sm"
                  disabled={busy}
                  onClick={() => void run(() => startFocusSession(20 as SessionMinutes))}
                  className="ml-2 shrink-0 gap-1.5"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Start 20 min
                </Button>
              </>
            )}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <DockFigure label="XP today" value={summary?.xp_today} loading={loading} />
            <DockFigure label="Streak" value={summary?.streak} loading={loading} suffix="days" />
            <DockFigure
              label="Due cards"
              value={dueCards ?? undefined}
              loading={false}
              title={dueCards === null ? "Open Flashcards to load your due cards" : undefined}
            />
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {pending > 0 && (
              <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[12px] text-primary">
                {pending} waiting
              </span>
            )}
            {!online && (
              <span className="text-[12px] text-muted-foreground">Offline · saved on this PC</span>
            )}
            {error && <span className="max-w-[22ch] truncate text-[12px] text-muted-foreground">{error}</span>}
          </div>
        </>
      )}
    </div>
  );
}

function DockFigure({
  label,
  value,
  loading,
  suffix,
  title,
}: {
  label: string;
  value: number | undefined;
  loading: boolean;
  suffix?: string;
  title?: string;
}) {
  return (
    <div className="min-w-[68px]" title={title}>
      <p className="text-[12px] leading-tight text-muted-foreground">{label}</p>
      {loading ? (
        <span
          aria-hidden="true"
          className={cn("mt-1 block h-4 w-10 animate-pulse rounded bg-muted")}
        />
      ) : (
        <p className="num text-[13px] leading-tight text-foreground">
          {typeof value === "number" ? value.toLocaleString() : "—"}
          {typeof value === "number" && suffix ? <span className="ml-1 text-muted-foreground">{" "}{suffix}</span> : null}
        </p>
      )}
      {loading && <span className="sr-only">Loading {label.toLowerCase()}</span>}
    </div>
  );
}
