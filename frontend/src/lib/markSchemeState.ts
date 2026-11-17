// What the interface may claim about a paper's mark scheme.
//
// Most of the archive has no stored scheme (955 of 2,003 on 2026-11-16), and every
// one of them used to say "marked against this paper's mark scheme" anyway. The
// marker answered `mark_scheme.status = "missing"` after the student had already
// uploaded a script, which reads as a bug rather than as a fact about the paper.
//
// The wording lives here so the four surfaces that offer marking cannot drift
// apart, and so a paper whose availability has not loaded yet claims nothing:
// `unknown` renders no badge and keeps the neutral title.

export type SchemePresence = "present" | "absent" | "unknown";

export function schemePresence(has: boolean | null | undefined): SchemePresence {
  if (has === true) return "present";
  if (has === false) return "absent";
  return "unknown";
}

/** The line under a paper's date and number. */
export const SCHEME_ABSENT_BADGE = "No mark scheme on file";

export const SCHEME_ABSENT_NOTE =
  "The board does not publish a free mark scheme for this paper, so none is on file. " +
  "The AI marker still marks your answers, using the syllabus and general marking " +
  "principles, and labels the result indicative.";

export const SCHEME_PRESENT_NOTE =
  "A mark scheme for this paper is on file, so the AI marker awards marks against it.";

/** Tooltip on the button that opens the marker. */
export const SCHEME_ABSENT_BUTTON_TITLE =
  "No mark scheme is on file for this paper — the marker will mark from the syllabus and label the result indicative";

export const SCHEME_PRESENT_BUTTON_TITLE =
  "Submit your solved script — marked against this paper's mark scheme";

export const SCHEME_UNKNOWN_BUTTON_TITLE = "Submit your solved script for AI marking";

/**
 * The action that opens the stored scheme.
 *
 * Free to every signed-in reader — the scheme is the board's document and is
 * not what the plan sells — so this label never mentions an upgrade.
 */
export const SCHEME_OPEN_LABEL = "Mark scheme";

export const SCHEME_OPEN_TITLE = "Open this paper's mark scheme — free";

export function schemeButtonTitle(has: boolean | null | undefined): string {
  const presence = schemePresence(has);
  if (presence === "absent") return SCHEME_ABSENT_BUTTON_TITLE;
  if (presence === "present") return SCHEME_PRESENT_BUTTON_TITLE;
  return SCHEME_UNKNOWN_BUTTON_TITLE;
}
