// Every HTML injection must go through DOMPurify.
//
// This exists because two surfaces did not: the note reader injected a stored
// note body raw, and the flashcard renderer injected a card face raw. Both are
// admin-authored content, but both are exactly the values that get pasted from
// a PDF, a model or a web page, and they render on a student's page — so the
// risk is stored XSS in someone else's session, not a theoretical one. The
// other twelve surfaces already sanitised, which is what made the two gaps easy
// to miss.
//
// The check follows the pattern the domain guard uses: scan the source, fail on
// an offender, and keep a short, reasoned exemption list so the rule cannot be
// quietly opted out of.
import { readFileSync, readdirSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

/** Directories that render React (the app entry is /src, the rest is frontend/src). */
const ROOTS = ["src", "frontend/src"];

/**
 * Files allowed to inject HTML they build themselves. Both values are generated
 * from escaped input inside the same module, never read from a row.
 */
const EXEMPTIONS: Record<string, string> = {
  "frontend/src/lib/mathText.tsx":
    "p.html is KaTeX output built from text KaTeX escapes; it never carries stored markup",
  "frontend/src/components/ui/chart.tsx":
    "the injected string is the file's own theme CSS map, not data",
};

function tsxFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) out.push(...tsxFiles(rel));
    else if (entry.name.endsWith(".tsx")) out.push(rel);
  }
  return out;
}

describe("HTML injection", () => {
  it("sanitises every dangerouslySetInnerHTML value", () => {
    const offenders: string[] = [];
    for (const file of ROOTS.flatMap(tsxFiles)) {
      if (EXEMPTIONS[file]) continue;
      const lines = readFileSync(join(ROOT, file), "utf8").split(/\r?\n/);
      lines.forEach((line, index) => {
        if (!line.includes("__html:")) return;
        // The value can run onto the following lines (`__html: DOMPurify.sanitize(`
        // then the expression), so look at a small window rather than one line.
        const window = lines.slice(index, index + 5).join(" ");
        if (!window.includes("DOMPurify.sanitize")) {
          offenders.push(`${file}:${index + 1}`);
        }
      });
    }
    expect(offenders, "these inject HTML without DOMPurify.sanitize").toEqual([]);
  });

  it("keeps every exemption pointing at a real file", () => {
    // A renamed or deleted file must not leave an exemption that silently
    // disables the check for whatever takes its path next.
    for (const file of Object.keys(EXEMPTIONS)) {
      expect(readFileSync(join(ROOT, file), "utf8").length, `${file} is exempt but missing`).toBeGreaterThan(0);
    }
  });
});
