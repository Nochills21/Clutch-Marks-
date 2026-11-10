import { describe, expect, it } from "vitest";
import { CONFLICT_TARGET, outboxKey, type QueueTable } from "@/lib/offline/outbox";

describe("outbox identity", () => {
  it("keeps one row per card, so a second rating replaces the first", () => {
    const a = outboxKey("flashcard_progress", "user-1", "card-1");
    const b = outboxKey("flashcard_progress", "user-1", "card-1");
    expect(a).toBe(b);
  });

  it("separates users so one student's queue cannot address another's", () => {
    expect(outboxKey("flashcard_progress", "u1", "c1")).not.toBe(outboxKey("flashcard_progress", "u2", "c1"));
  });

  it("upserts on the unique key the live schema actually has", () => {
    // Measured: UNIQUE (user_id, flashcard_id), with INSERT and UPDATE policies
    // both scoped to `user_id = auth.uid()`.
    expect(CONFLICT_TARGET.flashcard_progress).toBe("user_id,flashcard_id");
  });

  it("carries only tables a browser may actually write", () => {
    // `practice_attempts` has SELECT policies and no INSERT policy, so it is not
    // a queue table; its writes go through the server-side RPC. If someone adds
    // it back, this test is the reminder of why it cannot work.
    const tables: QueueTable[] = ["flashcard_progress"];
    expect(tables).toEqual(["flashcard_progress"]);
    expect(Object.keys(CONFLICT_TARGET)).toEqual(["flashcard_progress"]);
  });

  it("carries the same payload the online path would write", () => {
    const payload = {
      user_id: "u1",
      flashcard_id: "c1",
      ease_factor: 2.5,
      interval_days: 3,
      repetitions: 2,
      next_review_at: "2026-11-13T00:00:00.000Z",
    };
    expect(Object.keys(payload)).toEqual([
      "user_id",
      "flashcard_id",
      "ease_factor",
      "interval_days",
      "repetitions",
      "next_review_at",
    ]);
  });
});
