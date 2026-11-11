import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Read the sources rather than importing the module: `termsSections.tsx` pulls
// in the site identity (which builds strings from the subject catalogue) and
// react-router, and this guard is about the words being present, not about
// rendering them. The page-level render is covered by the route sweep.
const read = (relative: string) =>
  readFileSync(path.resolve(process.cwd(), relative), "utf8");

const sections = read("frontend/src/lib/termsSections.tsx");
const page = read("src/pages/Legal.tsx");

describe("terms of service", () => {
  const required = [
    "Who we are, and what these terms cover",
    "Your account",
    "Your licence to use Clutch Marks",
    "Our materials belong to Clutch Marks",
    "Past papers and other boards' material",
    "What you send us",
    "Acceptable use",
    "Payments, renewals and refunds",
    "Availability, changes and support",
    "No affiliation with exam boards",
    "Disclaimers",
    "Limitation of liability",
    "Indemnity",
    "Suspension and termination",
    "Copyright complaints and takedown",
    "Governing law and disputes",
    "Changes to these terms",
    "General",
    "Contact us",
  ];

  it("keeps every required section heading", () => {
    const missing = required.filter((heading) => !sections.includes(`heading: "${heading}"`));
    expect(missing).toEqual([]);
  });

  it("is the text the terms page actually renders", () => {
    expect(page).toMatch(/import \{[^}]*TERMS_SECTIONS[^}]*\} from "@\/lib\/termsSections";/);
    expect(page).toContain("const termsSections: Section[] = TERMS_SECTIONS;");
    expect(page).toMatch(/path="\/terms"[\s\S]{0,200}version=\{TERMS_VERSION\}/);
  });

  it("names the owner from the one legal-name constant, not a second literal", () => {
    expect(sections).toContain("SITE_LEGAL_NAME");
    expect(sections).not.toMatch(/Clutch Marks LLC/);
  });

  it("carries the clauses that protect the owner and the reader", () => {
    // ownership + watermark + no redistribution
    expect(sections).toMatch(/watermark/i);
    expect(sections).toMatch(/bulk-download/i);
    // past papers: board-owned, official links, inadvertent hosting, removal on request
    expect(sections).toMatch(/inadvertent/i);
    expect(sections).toMatch(/remove it promptly/i);
    // takedown route + support address come from the shared modules
    expect(sections).toContain("PRIVACY_CONTACT_HREF");
    expect(sections).toContain("PRIVACY_CONTACT_EMAIL");
    // liability cap and the rights that survive it
    expect(sections).toMatch(/twelve months before/i);
    expect(sections).toMatch(/cannot lawfully be excluded|mandatory consumer law/i);
    // indemnity and governing law
    expect(sections).toMatch(/indemnify and hold/i);
    expect(sections).toMatch(/conflict-of-laws/i);
  });
});
