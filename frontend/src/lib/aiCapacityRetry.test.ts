// A capacity refusal is a burst, not a broken script: three back-to-back
// markings of the same answer returned 200, 503, 200. The client now retries a
// 503 `ai_busy` once after a short pause, and must not retry anything else.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { functions: { invoke: (...args: unknown[]) => invoke(...args) } },
}));

import { callPaperCorrector } from "./ai";

/** The shape get-js gives a non-2xx FunctionsHttpError: an unread Response. */
const failed = (status: number, code: string, error: string) => ({
  message: "Edge Function returned a non-2xx status code",
  context: {
    status,
    clone: () => ({ json: async () => ({ error, code }) }),
  },
});

const busy = () =>
  failed(
    503,
    "ai_busy",
    "The AI marker is briefly rate-limited. Nothing was lost — wait a few seconds, then try again.",
  );

const marked = {
  corrected_papers: [],
  overall_grade: 75,
  total_possible: 4,
  total_earned: 3,
  audit_ref: "audit-1",
};

beforeEach(() => {
  invoke.mockReset();
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("AI marker capacity retry", () => {
  it("retries a 503 ai_busy once and returns the next mark", async () => {
    invoke
      .mockResolvedValueOnce({ data: null, error: busy() })
      .mockResolvedValueOnce({ data: marked, error: null });

    const result = callPaperCorrector("Solve 2x + 3 = 11", "gemini");
    const assertion = expect(result).resolves.toMatchObject({
      total_possible: 4,
      total_earned: 3,
      audit_ref: "audit-1",
    });

    // Let the first invoke settle and schedule its retry, then run the pause.
    await vi.advanceTimersByTimeAsync(0);
    await vi.advanceTimersByTimeAsync(1_500);

    await assertion;
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("gives up after one retry rather than waiting on a genuinely full marker", async () => {
    invoke.mockResolvedValue({ data: null, error: busy() });

    const result = callPaperCorrector("Solve 2x + 3 = 11", "gemini");
    const assertion = expect(result).rejects.toThrow(/rate-limited/);

    await vi.advanceTimersByTimeAsync(0);
    await vi.advanceTimersByTimeAsync(1_500);

    await assertion;
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("does not retry a marking failure that is not capacity", async () => {
    invoke.mockResolvedValueOnce({
      data: null,
      error: failed(502, "ai_failed", "The AI marker could not finish marking that script."),
    });

    await expect(callPaperCorrector("Solve 2x + 3 = 11", "gemini")).rejects.toThrow(
      /could not finish marking/,
    );
    expect(invoke).toHaveBeenCalledTimes(1);
  });
});
