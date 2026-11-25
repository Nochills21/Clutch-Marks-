import { describe, expect, it } from "vitest";
import { FORMULA_SHEET_SOURCE, normalizeLeadEmail } from "./downloadLeads";

describe("normalizeLeadEmail", () => {
  it("trims and lower-cases, so the unique index sees one address", () => {
    expect(normalizeLeadEmail("  Reader@Example.COM ")).toBe("reader@example.com");
  });

  it("rejects what the page must not store", () => {
    for (const bad of ["", "   ", "not-an-email", "a@b", "two words@example.com", "@example.com", "reader@"]) {
      expect(normalizeLeadEmail(bad)).toBeNull();
    }
    expect(normalizeLeadEmail(`${"x".repeat(250)}@example.com`)).toBeNull();
  });

  it("names one source, which is half the dedupe key", () => {
    expect(FORMULA_SHEET_SOURCE).toBe("formula-sheets");
  });
});
