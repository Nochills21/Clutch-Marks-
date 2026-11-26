/**
 * Crawlable bodies for the legal pages and the data-rights page.
 *
 * Why they exist: measured 2026-11-10, `/privacy`, `/terms`, `/refunds` and
 * `/data-rights` were indexable and shipped an empty `<div id="root">` — the one
 * class of page a reader reaches from a search before they trust the site, with
 * nothing on it for a crawler to read. Writing a second summary of a privacy
 * notice would be worse than the empty div (two documents that disagree, one of
 * them legally binding), so the body here is the page's own text: the section
 * arrays the components render, run through `renderToStaticMarkup` so the static
 * document and the React page carry the same words, headings and links.
 *
 * Rendering needs a router only because the documents link to other routes with
 * `<Link>`; `MemoryRouter` supplies the context, and nothing navigates.
 *
 * This module is build-time only — it imports `react-dom/server`, so no page
 * may import it.
 */
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { DATA_RIGHTS } from "./dataRightsCopy";
import {
  DATA_REQUEST_KINDS,
  DATA_REQUEST_RESPONSE_DAYS,
  LEGAL_LAST_UPDATED,
  PRIVACY_CONTACT_EMAIL,
  PRIVACY_CONTACT_HREF,
  PRIVACY_POLICY_VERSION,
  REFUND_LAST_UPDATED,
  REFUND_POLICY_VERSION,
  TERMS_LAST_UPDATED,
  TERMS_VERSION,
} from "./legal";
import type { LegalSection } from "./legalDocument";
import { PRIVACY_INTRO, PRIVACY_SECTIONS } from "./privacySections";
import { protectPublishedEmails } from "./publishedEmailHtml";
import { REFUND_INTRO, REFUND_SECTIONS } from "./refundSections";
import { getRouteMeta } from "./seoRoutes";
import { TERMS_INTRO, TERMS_SECTIONS } from "./termsSections";

export interface LegalPageContent {
  h1: string;
  /** "Last updated … Version …" — empty for a page that carries no version. */
  meta: string;
  intro: string;
  /** The document's sections, already rendered to HTML. */
  html: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Render a document section to static HTML.
 *
 * `MemoryRouter` is here only to give `<Link>` a router to build its href from —
 * nothing navigates, and the output is markup that is never hydrated. Its hooks
 * make React's development server renderer print a "useLayoutEffect does nothing
 * on the server" warning per section, which is true, harmless here, and would
 * bury every test run in hundreds of lines, so it is filtered around the render.
 */
function renderBody(body: ReactNode): string {
  const original = console.error;
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("useLayoutEffect does nothing on the server")) return;
    original(...args);
  };
  try {
    return renderToStaticMarkup(createElement(MemoryRouter, null, body));
  } finally {
    console.error = original;
  }
}

/** One section: its heading, then the rendered body (which keeps its own links). */
function sectionHtml(section: LegalSection): string {
  return `    <h2 style="font-size:1.15rem;margin:1.75rem 0 .5rem">${escapeHtml(section.heading)}</h2>
    <div style="margin:0 0 1rem">${renderBody(section.body)}</div>`;
}

const documentHtml = (sections: LegalSection[]) => sections.map(sectionHtml).join("\n");

/**
 * The rights page as text. It has no rendered document to reuse — its content is
 * six cards, the request kinds and the answer window — but every sentence here is
 * the page's own vocabulary from `legal.ts` and `dataRightsCopy.ts`, so the two
 * cannot describe different rights or a different deadline.
 */
function dataRightsHtml(): string {
  return `    <h2 style="font-size:1.15rem;margin:1.75rem 0 .5rem">The rights you can use here</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${DATA_RIGHTS.map(
  (right) =>
    `      <li style="margin:0 0 .4rem"><strong>${escapeHtml(right.title)}</strong> — ${escapeHtml(right.blurb)}</li>`,
).join("\n")}
    </ul>
    <h2 style="font-size:1.15rem;margin:1.75rem 0 .5rem">Ways to ask</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${DATA_REQUEST_KINDS.map(
  (kind) => `      <li style="margin:0 0 .25rem">${escapeHtml(kind.label)}</li>`,
).join("\n")}
    </ul>
    <p style="margin:0 0 1rem">We answer within ${DATA_REQUEST_RESPONSE_DAYS} days. Send a request from this page, or email <a href="${PRIVACY_CONTACT_HREF}" style="color:inherit">${escapeHtml(PRIVACY_CONTACT_EMAIL)}</a>; the <a href="/privacy" style="color:inherit">Privacy Policy</a> says what we hold, why, who else handles it and how long we keep it, and the <a href="/privacy" style="color:inherit">notice's rights section</a> explains what happens if you are not satisfied with our answer. Downloading everything we hold about you and asking us to correct, export or delete it are both done from here, and neither costs anything.</p>`;
}

const DOCUMENTS: Record<string, LegalPageContent> = {
  "/privacy": {
    h1: "Privacy Policy",
    meta: `Last updated: ${LEGAL_LAST_UPDATED} · Version ${PRIVACY_POLICY_VERSION}`,
    intro: PRIVACY_INTRO,
    html: protectPublishedEmails(documentHtml(PRIVACY_SECTIONS)),
  },
  "/terms": {
    h1: "Terms of Service",
    meta: `Last updated: ${TERMS_LAST_UPDATED} · Version ${TERMS_VERSION}`,
    intro: TERMS_INTRO,
    html: protectPublishedEmails(documentHtml(TERMS_SECTIONS)),
  },
  "/refunds": {
    h1: "Refund Policy",
    meta: `Last updated: ${REFUND_LAST_UPDATED} · Version ${REFUND_POLICY_VERSION}`,
    intro: REFUND_INTRO,
    html: protectPublishedEmails(documentHtml(REFUND_SECTIONS)),
  },
  "/data-rights": {
    h1: "Your data rights",
    meta: "",
    // The route's own description, so the page and the snippet that leads to it
    // promise the same thing.
    intro: getRouteMeta("/data-rights")?.description ?? "",
    html: protectPublishedEmails(dataRightsHtml()),
  },
};

/** The paths this module writes a body for. */
export const LEGAL_PAGE_PATHS: string[] = Object.keys(DOCUMENTS);

/** A legal page's crawlable body, or null for any other path. */
export function legalPageContent(path: string): LegalPageContent | null {
  return DOCUMENTS[path] ?? null;
}
