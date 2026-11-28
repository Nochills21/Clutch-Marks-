import { describe, expect, it } from "vitest";
import { canonicalLevelSlug, levelAliasCodes, levelNeedsRedirect, pickLevelRow } from "./levelSlug";

describe("canonicalLevelSlug", () => {
  it("maps each code to its URL segment", () => {
    expect(canonicalLevelSlug("OL")).toBe("ol");
    expect(canonicalLevelSlug("IGCSE")).toBe("igcse");
    expect(canonicalLevelSlug("AS")).toBe("as");
    expect(canonicalLevelSlug("a2")).toBe("a2");
    expect(canonicalLevelSlug("GCSE")).toBe("gcse");
    expect(canonicalLevelSlug("A_LEVEL")).toBe("a-level");
  });

  it("keeps an unknown level as itself rather than inventing a segment", () => {
    expect(canonicalLevelSlug("Foundation")).toBe("foundation");
  });
});

describe("levelAliasCodes", () => {
  it("treats ol and igcse as the same qualification", () => {
    expect(levelAliasCodes("igcse")).toEqual(["OL", "IGCSE"]);
    expect(levelAliasCodes("OL")).toEqual(["OL", "IGCSE"]);
  });

  it("accepts the written-out spellings", () => {
    expect(levelAliasCodes("o-level")).toEqual(["OL", "IGCSE"]);
    expect(levelAliasCodes("as-level")).toEqual(["AS"]);
    // `/a-level/` now serves two codes: the linear UK A-level first, then A2, so
    // both the new qualification and every pre-existing A2 link still resolve.
    expect(levelAliasCodes("a-level")).toEqual(["A_LEVEL", "A2"]);
  });

  it("does not resolve AS to A2 or vice versa", () => {
    expect(levelAliasCodes("as")).not.toContain("A2");
    expect(levelAliasCodes("a2")).not.toContain("AS");
  });

  it("keeps an unknown slug queryable so the page can say it is missing", () => {
    expect(levelAliasCodes("foundation")).toEqual(["FOUNDATION"]);
  });
});

describe("levelNeedsRedirect", () => {
  it("sends /igcse on a Cambridge (OL) subject to /ol", () => {
    expect(levelNeedsRedirect("OL", "igcse")).toBe(true);
  });

  it("sends /ol on an English (IGCSE) subject to /igcse", () => {
    expect(levelNeedsRedirect("IGCSE", "ol")).toBe(true);
  });

  it("leaves the canonical address alone", () => {
    expect(levelNeedsRedirect("OL", "ol")).toBe(false);
    expect(levelNeedsRedirect("IGCSE", "igcse")).toBe(false);
    expect(levelNeedsRedirect("AS", "as")).toBe(false);
    expect(levelNeedsRedirect("A2", "a2")).toBe(false);
  });

  it("redirects the written-out spellings to the short segment", () => {
    expect(levelNeedsRedirect("OL", "o-level")).toBe(true);
    expect(levelNeedsRedirect("A2", "a-level")).toBe(true);
  });

  it("is case-insensitive, so an upper-case address does not bounce", () => {
    expect(levelNeedsRedirect("OL", "OL")).toBe(false);
  });
});

describe("pickLevelRow", () => {
  const chemistryRows = [
    { id: "igcse", level: "IGCSE" },
    { id: "ol", level: "OL" },
  ];

  it("picks the row whose own segment is in the address", () => {
    // Chemistry owns a Cambridge OL level beside an Edexcel IGCSE one; asking
    // for both with limit(1) returned whichever row the table stored first and
    // sent /study/chemistry/ol/... to /igcse/..., where the topic does not exist.
    expect(pickLevelRow(chemistryRows, "ol")?.id).toBe("ol");
    expect(pickLevelRow(chemistryRows, "igcse")?.id).toBe("igcse");
    expect(pickLevelRow(chemistryRows, "o-level")?.id).toBe("ol");
  });

  it("is case-insensitive and decodes the segment", () => {
    expect(pickLevelRow(chemistryRows, "OL")?.id).toBe("ol");
    expect(pickLevelRow(chemistryRows, "%69gcse")?.id).toBe("igcse");
  });

  it("returns the only row when there is one", () => {
    expect(pickLevelRow([{ id: "as", level: "AS" }], "as")?.id).toBe("as");
  });

  it("falls back to the first row when no spelling matches", () => {
    expect(pickLevelRow(chemistryRows, "foundation")?.id).toBe("igcse");
  });

  it("returns null for no rows", () => {
    expect(pickLevelRow([], "ol")).toBeNull();
    expect(pickLevelRow(null, "ol")).toBeNull();
  });
});
