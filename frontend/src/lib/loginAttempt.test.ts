import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createLoginAttemptGate } from "./loginAttempt";

describe("the login attempt gate", () => {
  it("admits one submit at a time", () => {
    const gate = createLoginAttemptGate();
    expect(gate.enter()).toBe(true);
    expect(gate.enter()).toBe(false);
  });

  it("admits the retry as soon as the first attempt settles", () => {
    // The regression this pins: a second submit used to be discarded silently
    // for a full second after the first one started, so a student who retried
    // after an error saw a form that did nothing.
    const gate = createLoginAttemptGate();
    gate.enter();
    gate.exit();
    expect(gate.enter()).toBe(true);
  });

  it("admits again after a throw, because exit runs in a finally", () => {
    const gate = createLoginAttemptGate();
    gate.enter();
    try {
      throw new Error("network");
    } catch {
      // swallowed, as handleLogin does
    } finally {
      gate.exit();
    }
    expect(gate.enter()).toBe(true);
  });
});

describe("the form keeps no silent throttle", () => {
  const auth = readFileSync("src/pages/Auth.tsx", "utf8");

  it("does not drop a submit on a timestamp window", () => {
    expect(auth).not.toContain("lastAttemptRef");
    // The old guard was `if (now - lastAttemptRef.current < 1000) return;`.
    expect(auth).not.toMatch(/<\s*1000\)\s*return/);
  });

  it("guards with the gate and always releases it", () => {
    expect(auth).toContain("createLoginAttemptGate");
    expect(auth).toContain("attempt.enter()");
    expect(auth).toContain("attempt.exit()");
  });
});
