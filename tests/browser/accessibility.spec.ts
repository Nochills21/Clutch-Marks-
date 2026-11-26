import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/downloads", heading: "Downloads" },
  { path: "/auth", heading: null },
] as const;

const VIEWPORTS = [
  { name: "small", width: 390, height: 844 },
  { name: "large", width: 1440, height: 900 },
] as const;

for (const pageDef of PAGES) {
  for (const viewport of VIEWPORTS) {
    test(`${pageDef.path} has no serious axe violation at ${viewport.name} width`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      // The Google sign-in script keeps a request open, so networkidle never
      // settles on /auth. Wait for the rendered page instead.
      await page.goto(pageDef.path, { waitUntil: "domcontentloaded" });

      if (pageDef.heading) {
        await expect(page.getByRole("heading", { name: pageDef.heading })).toBeVisible();
      } else {
        await expect(page.getByRole("heading").first()).toBeVisible();
      }

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const blocking = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      );

      expect(
        blocking.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          targets: violation.nodes.flatMap((node) => node.target),
        })),
      ).toEqual([]);
    });
  }
}
