// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { collectNoteSections, slugifyHeading } from "@/lib/noteSections";

describe("collectNoteSections", () => {
  it("lists h3 sections with their spec reference and gives them unique ids", () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <h2>Title</h2>
      <h3><span class="cm-ref">1.1.1</span> Making slides</h3>
      <h4>Not a section</h4>
      <h3>Common mistakes</h3>
      <h3>Common mistakes</h3>`;
    const sections = collectNoteSections(root);
    expect(sections.map((s) => [s.reference, s.title])).toEqual([
      ["1.1.1", "Making slides"],
      [null, "Common mistakes"],
      [null, "Common mistakes"],
    ]);
    const ids = sections.map((s) => s.id);
    expect(new Set(ids).size).toBe(3);
    expect(root.querySelectorAll("h3")[0].id).toBe(ids[0]);
  });

  it("slugifies accents and symbols", () => {
    expect(slugifyHeading("Résolution & magnification!")).toBe("resolution-magnification");
    expect(slugifyHeading("…")).toBe("section");
  });
});
