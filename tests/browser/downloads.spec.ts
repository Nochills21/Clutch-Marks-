import { expect, test, type Page } from "@playwright/test";

const RELEASE =
  "https://github.com/Nochills21/Clutch-Marks-Releases/releases/download/v1.5.0-downloads";
const APK = `${RELEASE}/clutchmarks-1.5.0-release.apk`;
const EXE = `${RELEASE}/Clutch-Marks-Setup-1.5.0.exe`;

async function openDownloads(page: Page) {
  await page.goto("/downloads", { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toHaveText("Downloads");
}

test.describe("downloads at 390px", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("shows both installers and unlocks exactly nine sheets", async ({ page }) => {
    await openDownloads(page);

    await expect(page.locator(`a[href="${APK}"]`)).toHaveCount(1);
    await expect(page.locator(`a[href="${EXE}"]`)).toHaveCount(1);
    await expect(page.locator('a[href*="releases/download"]')).toHaveCount(2);

    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
    await page.locator("#dl-email").fill("not-an-email");
    await page.getByRole("button", { name: "Show all 9 sheets" }).click();
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);

    await page.locator("#dl-email").fill("reader@example.com");
    await page.getByRole("button", { name: "Show all 9 sheets" }).click();
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(9);

    await expect(page.getByRole("link", { name: "topic notes" })).toHaveAttribute(
      "href",
      "/notes",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1,
      ),
    ).toBe(true);
  });
});

test.describe("downloads at 1440px", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("shows both installers and unlocks exactly nine sheets", async ({ page }) => {
    await openDownloads(page);

    await expect(page.locator(`a[href="${APK}"]`)).toHaveCount(1);
    await expect(page.locator(`a[href="${EXE}"]`)).toHaveCount(1);
    await expect(page.locator('a[href*="releases/download"]')).toHaveCount(2);

    await page.locator("#dl-email").fill("reader@example.com");
    await page.getByRole("button", { name: "Show all 9 sheets" }).click();
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(9);
  });
});

test("unknown route returns a 404", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist-9f3c");
  expect(response?.status()).toBe(404);
});
