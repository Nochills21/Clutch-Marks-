// The dashboard's load is one request, and it stays that way.
//
// The "Your week" card used to read the XP summary and then, whenever
// encouragement was on (the default), a second `my_wins` RPC — two round trips to
// paint one card. The wins now ride along inside `my_xp_summary`, so the thing
// worth pinning is the count: the focus-timer refresh and the preference save both
// cost exactly one summary request, and nothing on the dashboard calls `my_wins`.
//
// The Supabase client is mocked so these assertions run against the real call
// sites (`fetchXpSummary`, `saveStudyPrefs`) rather than a transcription of them.
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { rpc: (...args: unknown[]) => rpc(...args) },
}));

import { fetchXpSummary, saveStudyPrefs } from "./gamification";

/** RPC names in the order they were sent. */
const sent = () => rpc.mock.calls.map((call) => String(call[0]));

beforeEach(() => {
  rpc.mockReset();
  rpc.mockResolvedValue({ data: { weekly_goal_days: 3 }, error: null });
});

describe("the dashboard refresh", () => {
  it("costs one request after a focus-timer change", async () => {
    // FocusSession.onChanged → useXP.refreshFocus → fetchXpSummary.
    await fetchXpSummary();

    expect(rpc).toHaveBeenCalledTimes(1);
    expect(sent()).toEqual(["my_xp_summary"]);
  });

  it("costs one summary request after a preference save", async () => {
    // YourWeekCard.patch → saveStudyPrefs, then refreshFocus.
    await saveStudyPrefs({ weekly_goal_days: 4 });
    expect(sent()).toEqual(["set_study_prefs"]);

    await fetchXpSummary();
    expect(sent()).toEqual(["set_study_prefs", "my_xp_summary"]);
    expect(sent().filter((name) => name === "my_xp_summary")).toHaveLength(1);
  });

  it("never reaches for my_wins", async () => {
    // The wins are in the summary payload now. A second RPC here would be the
    // regression this test exists to catch.
    await fetchXpSummary();
    await saveStudyPrefs({ encouragement_enabled: true });
    await fetchXpSummary();

    expect(sent()).not.toContain("my_wins");
    expect(sent()).toContain("my_xp_summary");
  });
});

describe("the source keeps the single call site", () => {
  const read = (path: string) => readFileSync(path, "utf8");
  const hook = read("frontend/src/hooks/useXP.ts");
  const card = read("frontend/src/components/YourWeekCard.tsx");
  const data = read("frontend/src/lib/gamification.ts");

  it("has exactly one call site for the RPC", () => {
    // Count call sites, not mentions: the hook's header comment names the RPC and
    // that is documentation, not a second request.
    const callSites = [hook, card, data].join("\n").match(/rpc\(\s*"my_xp_summary"/g) ?? [];
    expect(callSites).toHaveLength(1);
    expect(data).toContain('supabase.rpc("my_xp_summary")');
  });

  it("leaves no client path to my_wins", () => {
    expect(hook).not.toContain("my_wins");
    expect(card).not.toContain("my_wins");
    expect(card).not.toContain("usePersonalWins");
  });

  it("routes both refreshes through the one wrapper", () => {
    expect(hook).toContain("fetchXpSummary<XpSummary>()");
    // A stray direct RPC in the hook would be a second call site.
    expect(hook).not.toContain('rpc("');
    // The timer path: FocusSession's onChanged handler refreshes through the hook.
    expect(card).toContain("onChanged");
    expect(card).toContain("await refreshFocus()");
  });
});
