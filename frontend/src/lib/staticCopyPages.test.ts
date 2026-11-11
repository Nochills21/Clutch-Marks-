/**
 * Crawlable bodies for the pages a reader reaches before they trust the site:
 * pricing, the legal documents and the data-rights page.
 *
 * The defect these cover, measured 2026-11-10: `/pricing`, `/privacy`, `/terms`,
 * `/refunds` and `/data-rights` were indexable and shipped an empty
 * `<div id="root">` — a correct head over 0 characters of body. The bodies are
 * not new copy: pricing is built from the plan snapshot and the page's own FAQ,
 * and each legal page is its own sections rendered to HTML. These assertions
 * therefore check the wiring — every section, every price, every right — because
 * a summary that drifts from the document it summarises is worse than no body.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DATA_RIGHTS } from "./dataRightsCopy";
import { DATA_REQUEST_KINDS, TRIAL_DAYS } from "./legal";
import { LEGAL_PAGE_PATHS } from "./legalPageBodies";
import { money, perMonthOf, PLAN_ROWS } from "./plans";
import { FAQ_ITEMS } from "./seoRoutes";
import { PLAN_FEATURES, pricingBodyHtml } from "./pricingCopy";
import { PRIVACY_SECTIONS } from "./privacySections";
import { REFUND_SECTIONS } from "./refundSections";
import { STATIC_BODY_PATHS, staticBodyHtml } from "./staticPageBodies";
import { TERMS_SECTIONS } from "./termsSections";

const read = (relative: string) => readFileSync(path.resolve(process.cwd(), relative), "utf8");

/** Text with entities decoded, so a heading can be compared as written. */
const textOf = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

const linksOf = (html: string) => [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => m[1]);

const NEW_PAGES = ["/pricing", ...LEGAL_PAGE_PATHS];

describe("pricing and legal page bodies", () => {
  it("is written for every page this module claims", () => {
    expect(LEGAL_PAGE_PATHS.sort()).toEqual(["/data-rights", "/privacy", "/refunds", "/terms"]);
    expect(STATIC_BODY_PATHS).toEqual(expect.arrayContaining(NEW_PAGES));
    for (const page of NEW_PAGES) {
      const html = staticBodyHtml(page);
      expect(html, `${page} has no body`).toContain('data-prerender-body="static"');
      expect(textOf(html).length, `${page} body is ${textOf(html).length} characters`).toBeGreaterThan(800);
    }
  });

  it("carries every section of every legal document, not a summary of it", () => {
    const documents: [string, { heading: string }[]][] = [
      ["/privacy", PRIVACY_SECTIONS],
      ["/terms", TERMS_SECTIONS],
      ["/refunds", REFUND_SECTIONS],
    ];
    for (const [path, sections] of documents) {
      const text = textOf(staticBodyHtml(path));
      const missing = sections.map((section) => section.heading).filter((heading) => !text.includes(heading));
      expect(missing, `${path} omits ${missing.join(" | ")}`).toEqual([]);
      const renderedHeadings = (staticBodyHtml(path).match(/<h2/g) ?? []).length;
      // +1 for the trailing "More" heading the shared shell adds.
      expect(renderedHeadings, `${path} rendered ${renderedHeadings} headings`).toBe(sections.length + 1);
    }
  });

  it("keeps the documents' own cross-links", () => {
    // These anchors are the reason the documents are rendered rather than
    // transcribed: <Link> becomes a real href, so a crawler can follow a legal
    // page into the right to have your data deleted.
    expect(linksOf(staticBodyHtml("/privacy"))).toContain("/data-rights");
    expect(linksOf(staticBodyHtml("/terms"))).toEqual(expect.arrayContaining(["/privacy", "/refunds"]));
    expect(linksOf(staticBodyHtml("/refunds"))).toEqual(expect.arrayContaining(["/pricing", "/terms"]));
    expect(linksOf(staticBodyHtml("/privacy"))).toContain("/data-rights");
  });

  it("lists the rights and the ways to ask that the data-rights page lists", () => {
    const text = textOf(staticBodyHtml("/data-rights"));
    for (const right of DATA_RIGHTS) {
      expect(text, `data-rights body omits "${right.title}"`).toContain(right.title);
      expect(text, `data-rights body omits the blurb for "${right.title}"`).toContain(right.blurb);
    }
    expect(text).toContain("30 days");
    for (const kind of DATA_REQUEST_KINDS) {
      expect(text, `data-rights body omits the request "${kind.label}"`).toContain(kind.label);
    }
  });

  it("quotes the plan snapshot rather than a second copy of the prices", () => {
    const text = textOf(pricingBodyHtml());
    for (const plan of PLAN_ROWS) {
      expect(text, `pricing body omits the ${plan.id} plan`).toContain(plan.name);
      if (plan.priceTotal > 0) {
        expect(text, `pricing body omits ${money(plan.priceTotal)}`).toContain(money(plan.priceTotal));
        expect(text, `pricing body omits ${perMonthOf(plan)}/month`).toContain(`${perMonthOf(plan)}/month`);
      }
    }
    for (const feature of PLAN_FEATURES) {
      expect(text, `pricing body omits the feature "${feature}"`).toContain(feature);
    }
    for (const item of FAQ_ITEMS) {
      expect(text, `pricing body omits the FAQ "${item.q}"`).toContain(item.q);
      expect(text, `pricing body omits the answer to "${item.q}"`).toContain(item.a);
    }
    expect(text).toContain(`${TRIAL_DAYS}-day free trial`);
  });

  it("is rendered by the pages, from the same modules", () => {
    // The point of the extraction: one copy, two renderers. A page that grew its
    // own copy back would leave the prerendered document and the browser showing
    // two different contracts.
    const legalPage = read("src/pages/Legal.tsx");
    expect(legalPage).toContain('from "@/lib/privacySections"');
    expect(legalPage).toContain("sections={PRIVACY_SECTIONS}");
    expect(legalPage).toContain("intro={PRIVACY_INTRO}");
    expect(legalPage).toContain("intro={TERMS_INTRO}");

    expect(read("src/pages/RefundPolicy.tsx")).toContain("sections={REFUND_SECTIONS}");
    expect(read("src/pages/DataRights.tsx")).toContain("DATA_RIGHTS.map");
    expect(read("src/pages/Pricing.tsx")).toContain("PLAN_FEATURES");
  });

  it("returns no body for a path it has no copy for", () => {
    expect(staticBodyHtml("/privacy/sub")).toBe("");
    expect(staticBodyHtml("/checkout/success")).toBe("");
  });
});
