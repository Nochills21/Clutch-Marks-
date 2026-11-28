/**
 * The level vocabulary, with no React (or icon) imports.
 *
 * Split out of subjects.ts because the build-time prerender plugin imports this
 * module through topicSeo.ts: subjects.ts pulls in lucide-react for the subject
 * icons, and dragging an icon library into the Vite config bundle is both slow
 * and pointless — the plugin only needs the words.
 */
export type SubjectLevelCode = "OL" | "AS" | "A2" | "IGCSE" | "GCSE" | "A_LEVEL";

export const LEVELS: SubjectLevelCode[] = ["OL", "IGCSE", "GCSE", "AS", "A2", "A_LEVEL"];

/**
 * The levels a newly created subject gets rows for. IGCSE is opt-in: only
 * subjects that actually teach it (English) should carry an IGCSE row.
 */
export const DEFAULT_SUBJECT_LEVELS: SubjectLevelCode[] = ["OL", "AS", "A2"];

/**
 * What a student sees. "OL" stays as a code (it is in every URL, in the DB
 * enum and in the topic manifest) and is labelled "IGCSE", because that is what
 * the syllabi behind it actually are — 0580/0610/0620/0625/0478 are Cambridge
 * IGCSE papers, and students search "IGCSE Biology", not "O Level Biology".
 * The IGCSE *code* (used by the English subjects) carries the same label; two
 * codes, one qualification name, and the URLs stay distinct. Change the label,
 * not the code — topicUrl/topicSeo/topicSeo tests all key off it.
 */
export const LEVEL_LABELS: Record<SubjectLevelCode, string> = {
  OL: "IGCSE",
  IGCSE: "IGCSE",
  GCSE: "GCSE",
  AS: "AS Level",
  A2: "A2 Level",
  // A UK A-level is examined as one linear qualification, so it is neither the
  // AS nor the A2 half of Cambridge's/Edexcel's split.
  A_LEVEL: "A Level",
};

/**
 * The options a level picker should offer: one per *label*, not per code.
 *
 * Two codes carry the same label — "OL" (every subject that predates the IGCSE
 * code: 0580, 0610, 0620, 0625, 0478) and "IGCSE" (English) are both shown as
 * "IGCSE" — so listing LEVELS directly put two identical "IGCSE" rows in a
 * dropdown, one of which matched nothing the other did not. A picker built from
 * this list must compare `levelLabel(row)` with the chosen value, so one
 * selection matches both codes.
 */
export const LEVEL_FILTER_LABELS: string[] = LEVELS.filter(
  (l, i) => LEVELS.findIndex((o) => LEVEL_LABELS[o] === LEVEL_LABELS[l]) === i,
).map((l) => LEVEL_LABELS[l]);

export const LEVEL_DESCRIPTIONS: Record<SubjectLevelCode, string> = {
  OL: "IGCSE foundations",
  IGCSE: "IGCSE foundations",
  GCSE: "UK GCSE (9-1)",
  AS: "First year of A Level",
  A2: "Second year of A Level",
  A_LEVEL: "UK A Level (linear)",
};

/**
 * Display label for a level coming from a URL or a DB row, where the value is
 * only typed as `string`. Falls back to the raw value so an unexpected level
 * shows as itself instead of "undefined".
 */
export function levelLabel(level: string): string {
  return LEVEL_LABELS[level.toUpperCase() as SubjectLevelCode] ?? level;
}
