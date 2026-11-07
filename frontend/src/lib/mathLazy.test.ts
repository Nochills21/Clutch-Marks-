import { describe, expect, it } from "vitest";
import { applyMathHtmlLazy, hasMath } from "./mathLazy";

describe("applyMathHtmlLazy", () => {
  it("leaves a text-only body byte-for-byte unchanged", async () => {
    const html = "<p>Plain revision notes with 23/10 in prose.</p>";
    expect(hasMath(html)).toBe(false);
    expect(await applyMathHtmlLazy(html)).toBe(html);
  });

  it("loads the renderer and typesets a body that contains maths", async () => {
    const html = await applyMathHtmlLazy("<p>Find \\(\\frac{3}{5}\\) of 240.</p>");
    expect(html).toContain("katex");
    expect(html).not.toContain("\\(\\frac{3}{5}\\)");
  });
});
