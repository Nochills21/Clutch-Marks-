// "In this note": a contents card built from the rendered note's own section
// headings, so a long note can be navigated by its syllabus sections.
//
// The note is injected as one HTML string, so the headings are read from the
// DOM after render and given stable ids here; nothing has to be written into
// the stored note for the contents to work.
import { useEffect, useState } from "react";
import { collectNoteSections, NOTE_CONTENTS_MIN_SECTIONS, type NoteSection } from "@/lib/noteSections";

export function NoteContents({ selector, contentKey }: { selector: string; contentKey: string }) {
  const [sections, setSections] = useState<NoteSection[]>([]);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(selector);
    setSections(root ? collectNoteSections(root) : []);
  }, [selector, contentKey]);

  if (sections.length < NOTE_CONTENTS_MIN_SECTIONS) return null;

  return (
    <nav aria-label="In this note" className="cm-note-contents">
      <p className="cm-note-contents-title">In this note</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                const target = document.getElementById(section.id);
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                target.setAttribute("tabindex", "-1");
                target.focus({ preventScroll: true });
              }}
            >
              {section.reference ? <span className="cm-ref">{section.reference}</span> : null}
              <span>{section.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default NoteContents;
