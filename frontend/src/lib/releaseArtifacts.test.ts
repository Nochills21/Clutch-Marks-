import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DOWNLOAD_APPS, RELEASE_BASE, releaseBase } from "./downloadsContent";

// The Downloads page links to release assets that a workflow creates in a
// *different* repository. Nothing type-checks across that boundary, and it has
// already broken once: the page pointed at a `v2.0.0-downloads` release nobody
// had created, so every button 404'd, and the signed installer publishes to a
// different tag (`v2.0.0`) with a space in its name that GitHub rewrites to a
// dot. These checks pin the four things that have to agree — the version, the
// tag, the asset names, and the platform floor the copy advertises.

const root = process.cwd();
const readJson = (file: string) => JSON.parse(readFileSync(`${root}/${file}`, "utf8")) as { version: string };
const version = readJson("package.json").version;
const workflowPath = `${root}/.github/workflows/release-artifacts.yml`;
const hasWorkflow = existsSync(workflowPath);
const buildPath = `${root}/mobile/scripts/build-apk.cjs`;

const byPlatform = (platform: "Android" | "Windows") => {
  const app = DOWNLOAD_APPS.find((entry) => entry.platform === platform);
  if (!app) throw new Error(`no ${platform} entry in DOWNLOAD_APPS`);
  return app;
};

/** API level → the Android version the page promises. */
const ANDROID_LABELS: Record<number, string> = { 23: "6.0", 24: "7.0", 26: "8.0", 28: "9", 29: "10", 30: "11" };

describe("release artifacts contract", () => {
  it("pins the downloads release to this version", () => {
    expect(RELEASE_BASE).toBe(
      `https://github.com/Nochills21/Clutch-Marks-Releases/releases/download/v${version}-downloads`,
    );
  });

  it("names every asset for the version it downloads, under that version's release", () => {
    // An app's version can trail the site's — 2.0.2 rebuilt Android only — but
    // its tag and its filename still have to agree with each other, or the
    // button points at a release nobody created.
    for (const app of DOWNLOAD_APPS) {
      expect(app.downloadName, `${app.platform} asset name`).toContain(app.version);
      // A space becomes a dot in the asset URL, which breaks the link.
      expect(app.downloadName, `${app.platform} asset name`).not.toMatch(/\s/);
      expect(app.file).toBe(`${releaseBase(app.version)}/${app.downloadName}`);
    }
    expect(byPlatform("Android").version).toBe(version);
    expect(byPlatform("Android").downloadName).toBe(`clutchmarks-${version}-release.apk`);
    expect(byPlatform("Windows").downloadName).toBe(
      `Clutch-Marks-Setup-${byPlatform("Windows").version}.exe`,
    );
  });

  it("keeps the desktop and mobile packages on the same version", () => {
    expect(readJson("desktop/package.json").version).toBe(version);
    expect(readJson("mobile/package.json").version).toBe(version);
  });

  it("advertises the Android version the app actually supports", () => {
    const gradle = readFileSync(`${root}/mobile/android/variables.gradle`, "utf8");
    const match = /minSdkVersion\s*=\s*(\d+)/.exec(gradle);
    expect(match, "minSdkVersion in variables.gradle").toBeTruthy();
    const label = ANDROID_LABELS[Number(match![1])];
    if (!label) return; // an unlabelled API level cannot be described in copy
    expect(byPlatform("Android").meta, "Downloads page Android floor").toContain(`Android ${label}+`);
  });

  it("names the APK the way the Android build script does", () => {
    const build = readFileSync(buildPath, "utf8");
    // build-apk.cjs copies Gradle's output to clutchmarks-<version>-<variant>.<ext>.
    expect(build).toMatch(/clutchmarks-\$\{versionName\}-\$\{variant\}/);
  });

  const describeWithWorkflow = hasWorkflow ? describe : describe.skip;

  describeWithWorkflow("release workflow", () => {
    const workflow = () => readFileSync(workflowPath, "utf8");

    it("derives the downloads tag from the version", () => {
      // A tag that can differ from package.json is how the page came to point at
      // builds nobody had made.
      expect(workflow()).toContain('TAG="v${VERSION}-downloads"');
      expect(workflow()).not.toContain("inputs.tag");
    });

    it("renames the installer to the name the page links to", () => {
      const windows = byPlatform("Windows");
      const installer = windows.downloadName.replace(windows.version, "${VERSION}");
      expect(workflow()).toContain(`upload/${installer}`);
    });

    it("publishes the signed build to a different tag than the downloads page", () => {
      // The updater must read the signed `v<version>` release, not the downloads
      // tag; swapping them points auto-update at a release with no latest.yml.
      const signed = readFileSync(`${root}/.github/workflows/desktop-release.yml`, "utf8");
      expect(signed).toContain('gh release create "v${VERSION}"');
      expect(signed).toContain("--latest");
      expect(workflow()).toContain("--latest=false");
    });

    it("keeps downloads releases ineligible to be latest", () => {
      // --latest=false alone does not hold: with no other release marked,
      // GitHub resolves /releases/latest by date, so the updater would read a
      // prerelease-free Downloads build that ships no latest.yml. Prereleases
      // are excluded from that resolution, so the flag is the guarantee.
      const yml = workflow();
      expect(yml).toMatch(/gh release create "\$TAG"[\s\S]*?--prerelease/);
      expect(yml).toMatch(/gh release edit "\$TAG"[^\n]*--prerelease/);
    });

    it("lets the signed publish run twice", () => {
      // A retry must not fail on an existing release, and must survive a tag an
      // earlier run left marked as a prerelease.
      const signed = readFileSync(`${root}/.github/workflows/desktop-release.yml`, "utf8");
      expect(signed).toContain('gh release view "v${VERSION}"');
      expect(signed).toContain("--clobber");
      expect(signed).toContain("--prerelease=false");
    });
  });
});
