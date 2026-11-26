// "A newer build exists" notice for the Android shell.
//
// Only the native app runs this check. On the web the page is always the newest
// deploy, and the desktop app owns its own updater (`desktop/main.cjs`), so a
// banner there would be noise about something the browser cannot act on.
//
// An APK cannot install itself silently, but it can do almost all of it: the
// native `ApkUpdate` plugin downloads the release, checks its SHA-256 against
// the manifest and hands the verified file to Android's installer, so the
// student sees one "update this app?" confirmation instead of a Chrome download
// and a second, separate install. Android still asks once for "install unknown
// apps"; the plugin opens that Settings page and keeps the verified file, so
// returning to the card installs without downloading again.
//
// If the build has no `sha256` to check (a release from before the manifest
// hashed its artifacts) or the shell predates the plugin, the button stays a
// plain link: the native bridge sends outside URLs to Chrome, which downloads
// and offers the install the old way.
import { useCallback, useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { APP_VERSION } from "@/lib/changelog";
import {
  canInstallInApp,
  canRequestPackageInstalls,
  describeApkError,
  onApkProgress,
  apkUpdatePlugin,
  type ApkInstallResult,
} from "@/lib/apkUpdate";
import { RELEASE_MANIFEST_URL, isNativeApp, updateFor, type ReleaseChannel } from "@/lib/appUpdates";

const LAST_CHECK_KEY = "cm-update-checked-at";
const DISMISSED_KEY = "cm-update-dismissed";
/** Six hours: often enough to hear about a build the same day, rare enough to
 *  keep the request off every launch on a metered phone connection. */
const CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;

type Phase = "idle" | "downloading" | "permission" | "error";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private mode, or storage disabled: the check simply runs every launch.
  }
}

export function AppUpdateNotice() {
  const [update, setUpdate] = useState<ReleaseChannel | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [percent, setPercent] = useState<number | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  useEffect(() => {
    if (!isNativeApp()) return;
    const last = Number(read(LAST_CHECK_KEY) ?? 0);
    if (Number.isFinite(last) && Date.now() - last < CHECK_INTERVAL_MS) return;

    let cancelled = false;
    const controller = new AbortController();
    // `no-store` plus a cache-buster: the WebView caches aggressively, and a
    // cached manifest is the one way this check can stay silent for a release.
    fetch(`${RELEASE_MANIFEST_URL}?t=${Date.now()}`, { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((manifest) => {
        if (cancelled) return;
        write(LAST_CHECK_KEY, String(Date.now()));
        const next = updateFor(manifest, APP_VERSION, "android");
        if (next && read(DISMISSED_KEY) !== next.version) setUpdate(next);
      })
      .catch(() => {
        // Offline, or the host is unreachable. A failed check must never block
        // the app; the next launch tries again.
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  // Progress events belong to the download, not to the component's lifetime.
  useEffect(() => {
    if (phase !== "downloading") return;
    return onApkProgress((data) => {
      setPercent(typeof data.percent === "number" ? data.percent : null);
    });
  }, [phase]);

  const install = useCallback(async () => {
    if (!update) return;
    const plugin = apkUpdatePlugin();
    if (!plugin) {
      // No native path in this shell: leave the browser link to do its job.
      window.location.assign(update.url);
      return;
    }
    setProblem(null);
    // Ask for the unknown-sources grant first: Android only blocks at the
    // installer, so checking afterwards makes the student download 24 MB and
    // then find out it cannot be installed. When the grant is missing the
    // plugin opens the Settings screen and this returns false; "Try again"
    // then downloads and installs in one step.
    if (!(await canRequestPackageInstalls({ openSettings: true }))) {
      setPhase("permission");
      return;
    }
    setPhase("downloading");
    setPercent(null);
    try {
      const result: ApkInstallResult = await plugin.downloadAndInstall({
        url: update.url,
        sha256: String(update.sha256),
        version: update.version,
        size: update.size ?? null,
      });
      if (result?.needsPermission) {
        setPhase("permission");
        return;
      }
      // The installer is on screen now; the card has done its job. Nothing is
      // stored as dismissed: cancelling the install must not hide the update
      // until the next release, so the six-hour check offers it again.
      setUpdate(null);
      setPhase("idle");
    } catch (error) {
      setPhase("error");
      setProblem(describeApkError(error));
    }
  }, [update]);

  if (!update) return null;

  const dismiss = () => {
    write(DISMISSED_KEY, update.version);
    setUpdate(null);
  };

  const inApp = canInstallInApp(update);
  const busy = phase === "downloading";
  const label = busy
    ? percent === null
      ? "Downloading the update…"
      : `Downloading the update… ${percent}%`
    : phase === "permission"
      ? "Try again"
      : "Download and install";

  return (
    <div
      data-app-update={update.version}
      data-app-update-phase={phase}
      role="status"
      className="fixed inset-x-3 bottom-3 z-[80] rounded-lg border border-border bg-card p-4 shadow-lg sm:left-auto sm:right-4 sm:w-80"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-semibold">Version {update.version} is available</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {update.notes?.trim() || "Bug fixes and content updates."} You have {APP_VERSION}. Android asks you to
            confirm the install after the download finishes.
          </p>
          {phase === "permission" ? (
            <p className="text-xs leading-relaxed text-muted-foreground" data-update-hint="unknown-sources">
              Android needs permission to install updates from Clutch Marks. Turn on “Allow from this source” in
              Settings, then come back and tap Try again to install it.
            </p>
          ) : null}
          {problem ? (
            <p className="text-xs leading-relaxed text-destructive" role="alert">
              {problem}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss the update notice"
          className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {inApp ? (
        <button
          type="button"
          onClick={install}
          disabled={busy}
          className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-70"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          {label}
        </button>
      ) : (
        <a
          href={update.url}
          className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download the update
        </a>
      )}

      {inApp && phase !== "idle" && phase !== "downloading" ? (
        <a
          href={update.url}
          className="mt-2 block text-xs text-muted-foreground underline underline-offset-2"
          data-update-fallback="browser"
        >
          Or download it in the browser
        </a>
      ) : null}
    </div>
  );
}
