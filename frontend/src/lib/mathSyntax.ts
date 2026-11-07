// Math delimiters without the renderer.
//
// The note reader needs to answer "does this body contain maths?" without
// importing KaTeX: the question is a regex, and importing the answer would pull
// the 260 kB renderer onto text-only pages. `mathText.tsx` re-exports this so
// existing callers keep their import path.

/** `\(inline\)` or `\[display\]`; non-greedy so two maths on one line split. */
export const MATH_RE = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;

export function hasMath(text: string | null | undefined): boolean {
  return !!text && /\\\(|\\\[/.test(text);
}
