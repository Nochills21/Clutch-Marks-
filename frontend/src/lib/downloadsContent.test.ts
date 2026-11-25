import { existsSync, readdirSync } from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { DOWNLOAD_APPS } from "./downloadsContent";
import { downloadsBodyHtml } from "./downloadsStaticBody";

describe("download cards", () => {
  it("prints each app's own build, and the filename carries that same build", () => {
    for (const app of DOWNLOAD_APPS) {
      // The card's label is `v{version}`; the asset it links must end in the
      // same version. Before this, the section badge printed the site version
      // for both cards, so the Windows button fetched 2.0.1 under a 2.0.2 label.
      expect(app.downloadName).toContain(app.version);
      expect(app.file.endsWith(`/${app.downloadName}`)).toBe(true);
      expect(app.version).toMatch(/^\d+\.\d+\.\d+$/);
    }
  });

  it("shows both versions in the crawlable body, not one shared number", () => {
    const html = downloadsBodyHtml();
    for (const app of DOWNLOAD_APPS) {
      expect(html).toContain(`v${app.version}`);
    }
  });

  it("ships the APK's QR for the build it links, and no stale one", () => {
    const android = DOWNLOAD_APPS.find((app) => app.platform === "Android");
    expect(android).toBeDefined();
    if (!android) return;

    expect(android.qr).toBe(`/downloads/qr-android-${android.version}.svg`);

    const dir = path.join(process.cwd(), "public/downloads");
    const codes = readdirSync(dir).filter((file) => /^qr-android-.*\.svg$/.test(file));
    // One code, for the current build: a version bump without regenerating
    // fails here rather than shipping a code that scans to the old APK.
    expect(codes).toEqual([`qr-android-${android.version}.svg`]);
    expect(existsSync(path.join(dir, `qr-android-${android.version}.svg`))).toBe(true);
  });

  it("gives the Windows card no QR, because it has no mobile install path", () => {
    const windows = DOWNLOAD_APPS.find((app) => app.platform === "Windows");
    expect(windows?.qr).toBeNull();
  });
});
