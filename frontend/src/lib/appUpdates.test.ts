import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DOWNLOAD_APPS } from "./downloadsContent";
import { compareVersions, updateFor, type ReleaseManifest } from "./appUpdates";

const manifestPath = path.resolve(__dirname, "../../../public/downloads/releases.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as ReleaseManifest & { site?: string };

describe("app updates", () => {
  it("orders versions numerically, not as strings", () => {
    expect(compareVersions("2.0.10", "2.0.9")).toBe(1);
    expect(compareVersions("2.0.2", "2.0.2")).toBe(0);
    expect(compareVersions("1.9.9", "2.0.0")).toBe(-1);
    expect(compareVersions("v2.1.0", "2.0.9")).toBe(1);
    expect(compareVersions("2.0", "2.0.0")).toBe(0);
  });

  it("offers only a strictly newer build, and never a downgrade", () => {
    const channel = { version: "2.0.3", url: "https://example.com/app.apk" };
    expect(updateFor({ android: channel }, "2.0.2", "android")).toEqual(channel);
    expect(updateFor({ android: channel }, "2.0.3", "android")).toBeNull();
    expect(updateFor({ android: channel }, "2.0.4", "android")).toBeNull();
    expect(updateFor({ android: channel }, "2.0.2", "windows")).toBeNull();
    expect(updateFor(null, "2.0.2", "android")).toBeNull();
  });

  it("refuses a channel that is not an https download", () => {
    expect(updateFor({ android: { version: "9.9.9", url: "http://example.com/a.apk" } }, "2.0.2", "android")).toBeNull();
    expect(updateFor({ android: { version: "9.9.9", url: "" } }, "2.0.2", "android")).toBeNull();
  });

  it("publishes a manifest the apps can trust", () => {
    for (const platform of ["android", "windows"] as const) {
      const channel = manifest[platform];
      expect(channel, `${platform} is missing from public/downloads/releases.json`).toBeDefined();
      expect(channel!.version).toMatch(/^\d+\.\d+\.\d+$/);
      expect(channel!.url).toMatch(/^https:\/\/github\.com\/Nochills21\/Clutch-Marks-Releases\/releases\/download\//);
      expect(channel!.sha256 === null || /^[a-f0-9]{64}$/.test(String(channel!.sha256))).toBe(true);
      expect(channel!.size).toBeGreaterThan(0);
    }
  });

  it("keeps the manifest and the Downloads page pointing at the same assets", () => {
    // Two surfaces, one release: a version bump that updates the download card
    // and forgets the manifest would leave installed apps on the old build
    // forever, silently.
    for (const app of DOWNLOAD_APPS) {
      const platform = app.platform.toLowerCase() as "android" | "windows";
      expect(manifest[platform]?.url, `${app.platform} url drifted from the Downloads page`).toBe(app.file);
      expect(manifest[platform]?.version, `${app.platform} version drifted`).toBe(app.version);
    }
  });
});
