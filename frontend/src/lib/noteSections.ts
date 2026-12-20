// Section list for a rendered note, read from its own h3 headings. The note is
// injected as one HTML string, so ids are assigned here after render; nothing
// has to be written into the stored note for the contents card to work.
export interface NoteSection {
  id: string;
  /** Spec reference shown as a chip in the heading, e.g. "1.1.3". */
  reference: string | null;
  title: string;
}

/** Fewer sections than this and the contents card is noise. */
export const NOTE_CONTENTS_MIN_SECTIONS = 3;

export function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "section"
  );
}

/**
 * Give each top-level section heading (h3) a unique id and return the list.
 * Exported for tests.
 */
export function collectNoteSections(root: ParentNode): NoteSection[] {
  const used = new Set<string>();
  const sections: NoteSection[] = [];
  for (const heading of root.querySelectorAll<HTMLElement>("h3")) {
    const refEl = heading.querySelector(".cm-ref");
    const reference = refEl?.textContent?.trim() || null;
    const full = heading.textContent?.replace(/\s+/g, " ").trim() ?? "";
    const title = reference && full.startsWith(reference) ? full.slice(reference.length).trim() : full;
    if (!title) continue;
    let id = heading.id || `sec-${slugifyHeading(title)}`;
    let n = 2;
    while (used.has(id)) id = `${heading.id || `sec-${slugifyHeading(title)}`}-${n++}`;
    used.add(id);
    heading.id = id;
    sections.push({ id, reference, title });
  }
  return sections;
}
