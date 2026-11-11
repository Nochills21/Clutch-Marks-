import type { ReactNode } from "react";

/**
 * A section of a legal document: a heading and the JSX the page renders under it.
 *
 * The documents live in their own modules (`privacySections`, `termsSections`,
 * `refundSections`) because the build-time prerenderer renders them to static
 * HTML, and a page module cannot be imported there — it reads `@/` aliases and
 * `import.meta.env`, neither of which exist in the Vite config bundle.
 */
export interface LegalSection {
  heading: string;
  body: ReactNode;
}
