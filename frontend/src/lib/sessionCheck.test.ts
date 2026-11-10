import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SESSION_CHECK_MS, SESSION_CHECK_SECONDS, sessionLockFor } from "./sessionCheck";

describe("sessionLockFor", () => {
  it("ends the tab when the policy's own limits are reached", () => {
    expect(sessionLockFor({ live: false, reason: "inactivity_timeout" })).toEqual({
      lock: true,
      notice: "expired",
    });
    expect(sessionLockFor({ live: false, reason: "session_timebox" })).toEqual({
      lock: true,
      notice: "expired",
    });
  });

  it("reads the claim shape too, which reports ok/reason rather than live", () => {
    // claim_live_session answers { ok, reason } — no `live` field at all. If this
    // stopped being handled, a displaced tab would keep its token.
    expect(sessionLockFor({ ok: false, reason: "displaced" })).toEqual({
      lock: true,
      notice: "replaced",
    });
    expect(sessionLockFor({ ok: false, reason: "session_timebox" })).toEqual({
      lock: true,
      notice: "expired",
    });
  });

  it("keeps a live tab open", () => {
    expect(sessionLockFor({ ok: true, live: true })).toEqual({ lock: false });
    expect(sessionLockFor({ ok: true })).toEqual({ lock: false });
  });

  it("fails closed on a state it does not understand", () => {
    // A dead session with a reason this build has never seen must still sign out,
    // and must not be reported as a policy expiry it cannot explain.
    expect(sessionLockFor({ live: false, reason: "some_future_reason" })).toEqual({
      lock: true,
      notice: "replaced",
    });
    expect(sessionLockFor({ live: false })).toEqual({ lock: true, notice: "replaced" });
  });

  it("treats a missing answer as nothing to do", () => {
    expect(sessionLockFor(null)).toEqual({ lock: false });
    expect(sessionLockFor({})).toEqual({ lock: false });
  });
});

describe("the periodic check", () => {
  it("checks often enough to call it a deadline, rarely enough to be cheap", () => {
    expect(SESSION_CHECK_SECONDS).toBeGreaterThan(0);
    expect(SESSION_CHECK_MS).toBe(SESSION_CHECK_SECONDS * 1000);
    // A minute late at most; anything above five would not really be "at the
    // deadline", and anything under ten seconds is a poll nobody needs.
    expect(SESSION_CHECK_SECONDS).toBeLessThanOrEqual(300);
    expect(SESSION_CHECK_SECONDS).toBeGreaterThanOrEqual(10);
  });

  it("is actually installed and cleaned up by the auth provider", () => {
    // The wiring is the part that silently disappears in a refactor, and it is
    // the whole feature: without the interval, an idle tab never checks again.
    const auth = readFileSync("frontend/src/lib/auth.tsx", "utf8");
    expect(auth).toContain("SESSION_CHECK_MS");
    expect(auth).toMatch(/window\.setInterval\(/);
    expect(auth).toMatch(/window\.clearInterval\(/);
    // The poll must not claim: claiming would renew an untouched session forever.
    // Scope this to the function body — `check` has a `void claim();` before the
    // poll and the effect has one after it, so a looser slice proves nothing.
    const pollStart = auth.indexOf("const poll = async");
    expect(pollStart).toBeGreaterThan(-1);
    const poll = auth.slice(pollStart, auth.indexOf("\n    };", pollStart));
    expect(poll).toContain("my_session_state");
    expect(poll).toContain("visibilityState");
    expect(poll).not.toContain("claim_live_session");
    expect(poll).not.toContain("void claim()");
  });
});
