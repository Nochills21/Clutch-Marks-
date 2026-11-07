// Load the math renderer only when a body actually carries maths.
//
// `mathText.tsx` statically imports KaTeX, so importing it is what downloads the
// renderer. This module is the small, KaTeX-free door: `hasMath` answers from a
// regex, and `applyMathHtmlLazy` imports the real module only when the body has
// a `\(...\)` or `\[...\]` span.

import { hasMath } from "./mathSyntax";

export { hasMath };

export async function applyMathHtmlLazy(html: string): Promise<string> {
  if (!hasMath(html)) return html;
  const { applyMathHtml } = await import("./mathText");
  return applyMathHtml(html);
}
