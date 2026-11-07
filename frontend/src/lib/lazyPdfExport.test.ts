// The branded PDF exporter must stay off the first paint.
//
// jsPDF is ~123 kB encoded and the exporter also pulls the maths typesetter,
// so a static `import { … } from "@/lib/pdfExport"` puts a PDF engine into that
// route's initial download — measured on /quizzes at 483 kB before this rule.
// The supported shape is `const { exportX } = await import("@/lib/pdfExport")`
// inside the click handler, which Vite turns into its own chunk. This scans the
// app source so a future page cannot quietly undo that with one ordinary import.
import { readFileSync, readdirSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

/** Both source roots: pages live in /src, shared components in /frontend. */
const ROOTS = ["src", "frontend/src"];

/** The exporter itself and this guard legitimately name the module. */
const SELF = new Set([
  "frontend/src/lib/pdfExport.ts",
  "frontend/src/lib/lazyPdfExport.test.ts",
]);

function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) out.push(...sourceFiles(rel));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(rel);
  }
  return out;
}

describe("PDF exports", () => {
  it("are imported on demand, never at module scope", () => {
    const offenders: string[] = [];
    for (const file of ROOTS.flatMap(sourceFiles)) {
      if (SELF.has(file)) continue;
      readFileSync(join(ROOT, file), "utf8")
        .split(/\r?\n/)
        .forEach((line, index) => {
          // A static import always reads `… from "@/lib/pdfExport"`; a dynamic
          // one is `await import("@/lib/pdfExport")` and has no `from`.
          if (/from\s+["']@\/lib\/pdfExport["']/.test(line)) {
            offenders.push(`${file}:${index + 1}`);
          }
        });
    }
    expect(
      offenders,
      'import the exporter with await import("@/lib/pdfExport") inside the click handler',
    ).toEqual([]);
  });
});
