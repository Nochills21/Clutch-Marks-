/**
 * The support page as static HTML, for crawlers and for a Microsoft Store
 * reviewer who opens the URL without running the app.
 *
 * Same source as the React page (`supportPage.ts`), so the two cannot describe
 * different contact details, response times or refund terms. The paragraphs and
 * the FAQ are plain text there, so this is a mapping — not a second document.
 */
import { MAILTO_ENTITY, emailEntity } from "./publishedEmailHtml";
import { SUPPORT_EMAIL } from "./support";
import { SUPPORT_FAQ, SUPPORT_SECTIONS, fillSupportCopy } from "./supportPage";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** The address and the `mailto:` scheme, written so Scrape Shield leaves them
 *  alone — see `publishedEmailHtml.ts` for the measurement and the reason. */
const EMAIL_HTML = emailEntity(SUPPORT_EMAIL);
const MAILTO_HTML = MAILTO_ENTITY;

/** Marker filled after escaping, so the entity is not escaped twice. */
const EMAIL_SLOT = "\u0000support-email\u0000";

const copy = (text: string) =>
  escapeHtml(fillSupportCopy(text, EMAIL_SLOT)).split(escapeHtml(EMAIL_SLOT)).join(EMAIL_HTML);

/** Section links: app routes stay relative, `mailto:` keeps the address. */
const linkHtml = ({ label, to }: { label: string; to: string }) => {
  const href = to.replace("{email}", EMAIL_SLOT);
  const hrefHtml = escapeHtml(href)
    .split(escapeHtml(EMAIL_SLOT))
    .join(EMAIL_HTML)
    .replace(/^mailto:/, MAILTO_HTML);
  return `      <li style="margin:0 0 .25rem"><a href="${hrefHtml}" style="color:inherit">${copy(label)}</a></li>`;
};

export function supportBodyHtml(): string {
  const sections = SUPPORT_SECTIONS.map(
    (section) => `    <h2 style="font-size:1.15rem;margin:1.75rem 0 .5rem">${escapeHtml(section.heading)}</h2>
${section.paragraphs.map((paragraph) => `    <p style="margin:0 0 .85rem">${copy(paragraph)}</p>`).join("\n")}
${section.links?.length ? `    <ul style="margin:0 0 1rem;padding:0 0 0 1.1rem">\n${section.links.map(linkHtml).join("\n")}\n    </ul>` : ""}`,
  ).join("\n");

  const faq = SUPPORT_FAQ.map(
    (item) => `    <p style="margin:0 0 .35rem"><strong>${escapeHtml(item.q)}</strong></p>
    <p style="margin:0 0 1rem">${copy(item.a)}</p>`,
  ).join("\n");

  return `${sections}
    <h2 style="font-size:1.15rem;margin:1.75rem 0 .5rem">Frequently asked</h2>
${faq}
    <p style="margin:0 0 1rem">Write to <a href="${MAILTO_HTML}${EMAIL_HTML}" style="color:inherit">${EMAIL_HTML}</a> with the account email and the page you were on. The <a href="/refunds" style="color:inherit">refund policy</a>, <a href="/terms" style="color:inherit">terms of service</a> and <a href="/privacy" style="color:inherit">privacy policy</a> are the documents this page answers questions about.</p>`;
}
