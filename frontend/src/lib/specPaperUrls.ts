/**
 * URLs for the per-specification-paper pages.
 *
 * A paper note carries `paper_id` and a null `topic_id`, and every topic surface
 * filters those rows out on purpose: the hub and the notes library ask for
 * `paper_id is null`, because a paper note already covers every topic it spans
 * and would otherwise appear beside the topic's own note. The result was that
 * the paper notes were readable only by someone who already had the row's id —
 * nothing in the app listed a paper.
 *
 * This is that address: one page per `public.spec_papers` row, linked from the
 * subject hub. The slug comes from the board's own code (`Unit 1` -> `unit-1`,
 * `Paper 2 (Option A)` -> `paper-2-option-a`), not the name, so renaming a paper
 * changes its heading rather than its URL — and the table's own
 * `unique (subject_level_id, code)` makes the slug unique on the level that the
 * URL already names.
 */

/** Build a URL-safe slug from a paper code. */
export function specPaperSlug(code: string): string {
  return code
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The address of one paper's page. `level` is the row's own (`AS`, `A2`, `OL`). */
export function specPaperPath(subjectSlug: string, level: string, code: string): string {
  return `/study/${subjectSlug}/${level.toLowerCase()}/paper/${specPaperSlug(code)}`;
}
