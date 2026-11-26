/**
 * The native half of the Android update card.
 *
 * `ApkUpdatePlugin` (mobile/android/…/ApkUpdatePlugin.java) downloads the APK,
 * checks its SHA-256 against the release manifest and only then hands it to
 * Android's installer. Reaching it needs no npm package: Capacitor's injected
 * bridge exposes every registered native plugin as `Capacitor.Plugins.<name>`,
 * so an installed 2.0.2 APK that predates the plugin simply has nothing there
 * and the card keeps its browser link.
 *
 * Everything here is a thin, typed adapter — the trust decisions (https only,
 * a well-formed published checksum) stay in Java, because the file and the
 * installer are native.
 */

export type ApkInstallResult = {
  /** The installer was opened with the verified file. */
  installing?: boolean;
  /** Android is blocking installs from this app; Settings has been opened. */
  needsPermission?: boolean;
  /** What the downloaded file hashed to (equals the manifest's value). */
  sha256?: string;
};

export type ApkProgress = {
  bytes?: number;
  total?: number | null;
  percent?: number | null;
};

type ApkUpdatePluginLike = {
  downloadAndInstall: (options: {
    url: string;
    sha256: string;
    version: string;
    size?: number | null;
  }) => Promise<ApkInstallResult>;
  canInstall?: (options?: { openSettings?: boolean }) => Promise<{ canInstall?: boolean }>;
  addListener?: (
    event: "progress",
    listener: (data: ApkProgress) => void,
  ) => Promise<{ remove: () => Promise<void> | void }> | { remove: () => Promise<void> | void };
};

/** The registered plugin, or null on the web and in any build without it. */
export function apkUpdatePlugin(): ApkUpdatePluginLike | null {
  const capacitor = (globalThis as { Capacitor?: { Plugins?: Record<string, unknown> } }).Capacitor;
  const plugin = capacitor?.Plugins?.ApkUpdate as ApkUpdatePluginLike | undefined;
  return plugin && typeof plugin.downloadAndInstall === "function" ? plugin : null;
}

/**
 * Whether this build can install an update itself.
 *
 * A channel with no published `sha256` is never installed in-app: the point of
 * the native path is that the bytes are checked, and a build from before the
 * manifest hashed its artifacts has nothing to check against. Those keep the
 * browser download.
 */
export function canInstallInApp(channel: { sha256?: string | null }): boolean {
  return Boolean(channel.sha256) && apkUpdatePlugin() !== null;
}

/**
 * Whether Android will let the app open its installer.
 *
 * With `{ openSettings: true }` a blocked app also gets the "install unknown
 * apps" screen opened, so the card can ask for the grant *before* the download:
 * Android answers the call with `canInstall: false` and drops the student on the
 * Settings page instead of letting them fetch 24 MB that cannot be installed.
 * Safe to call when the permission is already granted (it just reports true).
 */
export async function canRequestPackageInstalls(
  options: { openSettings?: boolean } = {},
): Promise<boolean> {
  const plugin = apkUpdatePlugin();
  if (!plugin?.canInstall) return true;
  try {
    const result = await plugin.canInstall(options.openSettings ? { openSettings: true } : undefined);
    return result?.canInstall !== false;
  } catch {
    // An older shell without the method (or one that rejects the argument): let
    // the download decide, as it did before the check existed.
    return true;
  }
}

/**
 * Subscribes to download progress. Returns an unsubscribe that is safe to call
 * before the native handle resolves (the component unmounts mid-download).
 */
export function onApkProgress(listener: (progress: ApkProgress) => void): () => void {
  const plugin = apkUpdatePlugin();
  let disposed = false;
  let remove: (() => void) | null = null;
  if (plugin?.addListener) {
    try {
      const handle = plugin.addListener("progress", (data) => {
        if (!disposed) listener(data);
      });
      Promise.resolve(handle)
        .then((value) => {
          if (disposed) {
            void value?.remove?.();
          } else if (value?.remove) {
            remove = () => void value.remove();
          }
        })
        .catch(() => {
          // No native listener: the card still shows "Downloading…".
        });
    } catch {
      // Same.
    }
  }
  return () => {
    disposed = true;
    remove?.();
  };
}

/** Human copy for each native failure code the plugin rejects with. */
export function describeApkError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code ?? "")
      : "";
  const message =
    typeof error === "object" && error !== null && "message" in error
      ? String((error as { message?: unknown }).message ?? "")
      : "";
  switch (code) {
    case "checksum_mismatch":
      return "The download did not match the published checksum, so it was deleted and nothing was installed.";
    case "size_mismatch":
      return "The download was not the size the release publishes, so it was deleted and nothing was installed.";
    case "no_checksum":
      return "This release publishes no checksum, so it cannot be installed from inside the app.";
    case "bad_url":
      return "The release link is not an https download.";
    case "busy":
      return "An update is already downloading.";
    case "install_unavailable":
      return "Android would not open its installer for the downloaded file.";
    default:
      return message.trim() || "The download did not finish. Check your connection and try again.";
  }
}
