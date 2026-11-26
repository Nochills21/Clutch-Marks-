// Math-free markdown → HTML conversion.
//
// `objectiveTeach.ts` converts the small markdown grammar used by objective
// teach blocks and exam-technique notes. That module imports the KaTeX renderer,
// which meant every note page pulled 260 kB even when the body had no maths.
// This is the same converter without the renderer: callers that know the text
// has no maths use it directly, and callers that do use it as the base before a
// lazy maths pass.
//
// The safety contract is unchanged: every line is escaped before any tag is
// emitted, so the only tags in the output are the ones written here.

const escapeHtml = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** `**bold**` — the only inline markup the teach grammar uses. */
export const inline = (text: string): string =>
  escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

type ListKind = "ul" | "ol";

/**
 * The authored markdown, as HTML, with each line's text passed through
 * `format`. `format` is where the KaTeX-aware caller masks and typesets maths;
 * the plain caller just uses `inline`.
 */
export function buildTeachHtml(markdown: string, format: (text: string) => string): string {
  const html: string[] = [];
  let list: ListKind | null = null;

  const closeList = () => {
    if (list) {
      html.push(`</${list}>`);
      list = null;
    }
  };
  const openList = (kind: ListKind) => {
    if (list !== kind) {
      closeList();
      html.push(`<${kind}>`);
      list = kind;
    }
  };

  // A heading marker glued to the end of the previous sentence (`…finish.###
  // Worked example`, in 11 live exam-technique materials) is a lost line break
  // from an earlier repair pass, not prose: without this it prints the hashes.
  const normalised = String(markdown ?? "").replace(/([.!?])(#{2,6})\s+/g, "$1\n$2 ");

  for (const line of normalised.split("\n")) {
    const trimmed = line.trim();

    if (trimmed === "") {
      closeList();
      continue;
    }

    // `##` through `######`. The original grammar only knew `###`, so a body
    // written with `#### Question 1:` (the AI quiz feedback does exactly that)
    // printed the hashes as text. Depth 1–2 becomes h2, 3 is h3, deeper is h4.
    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const depth = heading[1].length;
      const tag = depth <= 2 ? "h2" : depth === 3 ? "h3" : "h4";
      html.push(`<${tag}>${format(heading[2])}</${tag}>`);
      continue;
    }
    // A line of three or more `-`, `*` or `_` is a rule, not prose. Checked
    // before the bullet forms so `---` is never read as an empty list item.
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      closeList();
      html.push("<hr />");
      continue;
    }
    if (/^[-*] /.test(trimmed)) {
      openList("ul");
      html.push(`<li>${format(trimmed.slice(2))}</li>`);
      continue;
    }
    if (/^\d+\. /.test(trimmed)) {
      openList("ol");
      html.push(`<li>${format(trimmed.replace(/^\d+\.\s*/, ""))}</li>`);
      continue;
    }
    closeList();
    // One <p> per source line, the shape the lesson pipeline produces: the teach
    // blocks put each step of a worked example on its own line on purpose.
    html.push(`<p>${format(line)}</p>`);
  }
  closeList();

  return html.join("\n");
}

/** The same converter, with no maths rendering at all. */
export function teachToHtmlPlain(markdown: string): string {
  return buildTeachHtml(markdown, inline);
}

/**
 * HTML-shaped material content with markdown headings appended to it.
 *
 * The content pipeline wrote notes/summary bodies as HTML, then a later pass
 * appended `### Worked example` sections to 23 of them. Converting those lines
 * only — and leaving every other line, real HTML, alone — keeps the tags
 * rendering as markup instead of literal text.
 */
export function htmlBodyToHtml(html: string): string {
  return String(html ?? "")
    .split("\n")
    .map((line) => {
      const match = line.match(/^\s*(#{1,6})\s+(.+?)\s*$/);
      if (!match) return line;
      const depth = match[1].length;
      const tag = depth <= 2 ? "h2" : depth === 3 ? "h3" : "h4";
      return `<${tag}>${inline(match[2])}</${tag}>`;
    })
    .join("\n");
}

/** Does this material body look like stored HTML rather than the small markdown? */
export function isHtmlContent(content: string): boolean {
  return /^\s*<(h[1-6]|p|ul|ol|div|table|pre|blockquote|hr|img)\b/i.test(String(content ?? ""));
}

/**
 * Material content to HTML with no maths rendering: HTML rows bypass the
 * converter, markdown rows go through the plain grammar. Text containing maths
 * must not use this variant — its TeX would be escaped or left untypeset.
 */
export function materialContentToHtmlPlain(content: string): string {
  const text = String(content ?? "");
  return isHtmlContent(text) ? htmlBodyToHtml(text) : teachToHtmlPlain(text);
}
