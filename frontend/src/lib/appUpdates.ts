/**
 * Whether a newer build of the app is published, for the Android shell.
 *
 * An APK installed outside Play cannot replace itself: only the package
 * installer can, and only after the student allows installs from this app. So
 * "auto-update" here means the app knows a new build exists, says so once, and
 * hands the download to the system — a browser download the student confirms —
 * instead of pretending it can swap the binary the way the Windows build does
 * (that one is electron-updater's job, in `desktop/main.cjs`).
 *
 * The manifest is fetched from the Cloudflare Pages hostname, not from
 * `clutchmarks.study`: Capacitor claims that origin for its bundled asset
 * server (`server.hostname`), so a request to it is answered by the copy of the
 * site inside the APK — the same stale document that is asking whether it is
 * stale. `clutchmarks.pages.dev` is the same deployment on a host the WebView
 * does not intercept (measured 2026-11-25: 200 for an asset under
 * `/downloads/`).
 */

export const RELEASE_MANIFEST_URL = "https://clutchmarks.pages.dev/downloads/releases.json";

export type ReleaseChannel = {
  version: string;
  url: string;
  size?: number | null;
  sha256?: string | null;
  notes?: string | null;
};

export type ReleaseManifest = {
  site?: string;
  generatedAt?: string;
  android?: ReleaseChannel;
  windows?: ReleaseChannel;
};

/** True inside the Capacitor shell; false on the web and in the desktop app. */
export function isNativeApp(): boolean {
  const capacitor = (globalThis as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(capacitor?.isNativePlatform?.());
}

/**
 * Compare `x.y.z` versions numerically.
 *
 * Returns 1 when `a` is newer, -1 when `b` is newer, 0 when they are the same.
 * Numeric rather than string order matters: `2.0.10` is newer than `2.0.9`, and
 * a string compare would say the opposite and offer a downgrade.
 */
export function compareVersions(a: string, b: string): number {
  const parse = (value: string) =>
    String(value)
      .trim()
      .replace(/^v/i, "")
      .split(/[.+-]/)
      .slice(0, 3)
      .map((part) => Number.parseInt(part, 10) || 0);
  const left = parse(a);
  const right = parse(b);
  for (let i = 0; i < 3; i += 1) {
    if ((left[i] ?? 0) !== (right[i] ?? 0)) return (left[i] ?? 0) > (right[i] ?? 0) ? 1 : -1;
  }
  return 0;
}

/**
 * The update to offer, or null.
 *
 * A channel is only offered when it is strictly newer: the same version is not
 * an update, and a manifest older than the installed build (a reinstall from an
 * old APK) must not talk the student into a downgrade.
 */
export function updateFor(
  manifest: ReleaseManifest | null | undefined,
  currentVersion: string,
  platform: "android" | "windows",
): ReleaseChannel | null {
  const channel = manifest?.[platform];
  if (!channel || !channel.version || !channel.url) return null;
  if (!/^https:\/\//.test(channel.url)) return null;
  return compareVersions(channel.version, currentVersion) > 0 ? channel : null;
}
