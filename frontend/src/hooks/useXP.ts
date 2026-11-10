// XP + weekly-goal state for the signed-in student. Reads the server-side
// summary (my_xp_summary RPC) so caps/dedupe/week maths stay authoritative in
// the DB. `streak` is now "days studied this week" — it can never reset to zero
// and miss a day, which is why nothing here is phrased as a loss.
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import {
  DEFAULT_PREFS,
  fetchPersonalWins,
  type FocusSessionState,
  type PersonalWins,
} from "@/lib/gamification";

export type XpSummary = {
  xp_all_time: number;
  xp_today: number;
  xp_30d: number;
  caps_used: Record<string, number> | null;
  /** Days studied this ISO week. */
  streak: number;
  /** Best number of days studied in a single week, ever. */
  longest_streak: number;
  days_this_week: number;
  /** ISO weekday numbers (1 = Mon … 7 = Sun) studied this week. */
  week_days: number[];
  weekly_goal_days: number;
  weekly_goal_met: boolean;
  session_minutes: number;
  leaderboard_visible: boolean;
  reminders_enabled: boolean;
  animations_enabled: boolean;
  encouragement_enabled: boolean;
  today_goal_met: boolean;
  today_active_session: FocusSessionState | null;
  paused_session: FocusSessionState | null;
  sessions_this_week: number;
};

export function useXP() {
  const { user, role } = useAuth();
  const [summary, setSummary] = useState<XpSummary | null>(null);
  const [loading, setLoading] = useState(true);

  // The timer and preference saves only need the focus/summary payload. Keep
  // that one-call path named separately from the decorative personal-wins read.
  const refreshFocus = useCallback(async () => {
    if (!user || role === "admin") {
      setSummary(null);
      setLoading(false);
      return;
    }
    const { data, error } = await supabase.rpc("my_xp_summary");
    if (!error && data) setSummary(data as unknown as XpSummary);
    setLoading(false);
  }, [user, role]);

  useEffect(() => {
    setLoading(true);
    refreshFocus();
  }, [refreshFocus]);

  return { summary, loading, refresh: refreshFocus, refreshFocus };
}

/**
 * Recent personal wins, used only for the occasional specific line of
 * encouragement on the dashboard. Loaded when encouragement is enabled; it is
 * deliberately not refreshed by focus-timer or preference updates. A failure is
 * silent because it is decoration, not data the page depends on.
 */
export function usePersonalWins(enabled: boolean, days = 7) {
  const { user, role } = useAuth();
  const [wins, setWins] = useState<PersonalWins | null>(null);

  const refresh = useCallback(async () => {
    if (!enabled || !user || role === "admin") {
      setWins(null);
      return;
    }
    setWins(await fetchPersonalWins(days));
  }, [enabled, user, role, days]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { wins, refresh };
}

export { DEFAULT_PREFS };
