import { describe, expect, it } from "vitest";
import { MAX_SHARED_SOURCE, decodeProgram, encodeProgram } from "./share";

const program = {
  level: "igcse" as const,
  source: 'DECLARE total : INTEGER\ntotal ← 0\nOUTPUT "Total: ", total',
  inputs: ["82", "64"],
};

describe("shareable programs", () => {
  it("round-trips the program, its level and its inputs", () => {
    const encoded = encodeProgram(program);
    expect(encoded).toBeTruthy();
    // URI-safe: this string goes straight into a query parameter.
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(decodeProgram(encoded)).toEqual({ version: 1, ...program });
  });

  it("survives the arrow character and non-ASCII text", () => {
    const decoded = decodeProgram(encodeProgram({ ...program, source: 'OUTPUT "café ← done"' }));
    expect(decoded?.source).toBe('OUTPUT "café ← done"');
  });

  it("refuses an empty program rather than producing a link with nothing in it", () => {
    expect(encodeProgram({ ...program, source: "   " })).toBeNull();
  });

  it("refuses a program too long to belong in a URL", () => {
    expect(encodeProgram({ ...program, source: "x".repeat(MAX_SHARED_SOURCE + 1) })).toBeNull();
  });

  it("returns null for anything it did not write", () => {
    expect(decodeProgram(null)).toBeNull();
    expect(decodeProgram("")).toBeNull();
    expect(decodeProgram("not-base64!!")).toBeNull();
    expect(decodeProgram(btoa('{"version":2,"level":"igcse","source":"OUTPUT 1"}'))).toBeNull();
    expect(decodeProgram(btoa('{"version":1,"level":"gcse","source":"OUTPUT 1"}'))).toBeNull();
    expect(decodeProgram(btoa('{"version":1,"level":"igcse","source":"  "}'))).toBeNull();
  });

  it("drops non-string inputs instead of trusting the payload", () => {
    const encoded = btoa(JSON.stringify({ version: 1, level: "as", source: "OUTPUT 1", inputs: ["a", 2, null] }));
    expect(decodeProgram(encoded)?.inputs).toEqual(["a"]);
  });
});
