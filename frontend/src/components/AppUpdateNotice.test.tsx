import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppUpdateNotice } from "./AppUpdateNotice";
import { APP_VERSION } from "@/lib/changelog";

const native = (on: boolean) => {
  (globalThis as { Capacitor?: unknown }).Capacitor = on ? { isNativePlatform: () => true } : undefined;
};

/** The shell with the native updater registered (2.0.3 and later). */
const nativeWithUpdater = (
  downloadAndInstall: ReturnType<typeof vi.fn>,
  canInstall: ReturnType<typeof vi.fn> = vi.fn().mockResolvedValue({ canInstall: true }),
) => {
  (globalThis as { Capacitor?: unknown }).Capacitor = {
    isNativePlatform: () => true,
    Plugins: {
      ApkUpdate: {
        downloadAndInstall,
        canInstall,
        addListener: vi.fn().mockResolvedValue({ remove: vi.fn() }),
      },
    },
  };
};

const manifest = (androidVersion: string, sha256: string | null = "a".repeat(64)) => ({
  site: androidVersion,
  android: {
    version: androidVersion,
    url: `https://github.com/Nochills21/Clutch-Marks-Releases/releases/download/v${androidVersion}-downloads/clutchmarks-${androidVersion}-release.apk`,
    size: 24_150_002,
    sha256,
    notes: "Fixes the AI marker's retry.",
  },
});

const offerBuild = (body = manifest("9.9.9")) => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } }),
  );
};

afterEach(() => {
  cleanup();
  native(false);
  localStorage.clear();
  vi.restoreAllMocks();
});

describe("the app update notice", () => {
  it("stays out of the way on the web", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<AppUpdateNotice />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.queryByText(/is available/i)).toBeNull();
  });

  it("offers a newer build inside the shell and links the APK when the shell has no updater", async () => {
    native(true);
    offerBuild();
    render(<AppUpdateNotice />);

    await waitFor(() => expect(screen.getByText("Version 9.9.9 is available")).toBeTruthy());
    expect(screen.getByText(/You have/i).textContent).toContain(APP_VERSION);
    expect(screen.getByText(/AI marker/)).toBeTruthy();
    const link = screen.getByRole("link", { name: /Download the update/i });
    expect(link.getAttribute("href")).toContain("clutchmarks-9.9.9-release.apk");
    // Recorded so the manifest is not fetched again for six hours.
    expect(localStorage.getItem("cm-update-checked-at")).toBeTruthy();
  });

  it("downloads and installs in-app, passing the published checksum", async () => {
    const downloadAndInstall = vi.fn().mockResolvedValue({ installing: true, sha256: "a".repeat(64) });
    nativeWithUpdater(downloadAndInstall);
    offerBuild();
    render(<AppUpdateNotice />);

    const button = await screen.findByRole("button", { name: /Download and install/i });
    fireEvent.click(button);

    await waitFor(() => expect(downloadAndInstall).toHaveBeenCalledTimes(1));
    expect(downloadAndInstall.mock.calls[0][0]).toMatchObject({
      url: expect.stringContaining("clutchmarks-9.9.9-release.apk"),
      sha256: "a".repeat(64),
      version: "9.9.9",
      size: 24_150_002,
    });
    // The installer is on screen: the card goes away. It is not marked as
    // dismissed, so cancelling the install still offers it again later.
    await waitFor(() => expect(screen.queryByText("Version 9.9.9 is available")).toBeNull());
    expect(localStorage.getItem("cm-update-dismissed")).toBeNull();
  });

  it("says the download was deleted when the checksum does not match", async () => {
    const downloadAndInstall = vi
      .fn()
      .mockRejectedValue({ code: "checksum_mismatch", message: "Downloaded SHA-256 … does not match" });
    nativeWithUpdater(downloadAndInstall);
    offerBuild();
    render(<AppUpdateNotice />);

    fireEvent.click(await screen.findByRole("button", { name: /Download and install/i }));

    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toMatch(/did not match the published checksum/i);
    expect(alert.textContent).toMatch(/nothing was installed/i);
    // Still dismissible, and still a route to the release by hand.
    expect(screen.getByRole("link", { name: /in the browser/i }).getAttribute("href")).toContain(".apk");
    expect(screen.getByRole("button", { name: /Dismiss the update notice/i })).toBeTruthy();
  });

  it("asks for the unknown-sources grant before it downloads anything", async () => {
    const downloadAndInstall = vi.fn().mockResolvedValue({ installing: true });
    const canInstall = vi
      .fn()
      .mockResolvedValueOnce({ canInstall: false })
      .mockResolvedValue({ canInstall: true });
    nativeWithUpdater(downloadAndInstall, canInstall);
    offerBuild();
    render(<AppUpdateNotice />);

    fireEvent.click(await screen.findByRole("button", { name: /Download and install/i }));

    // Blocked: Settings was asked for, and no byte of the 24 MB was fetched.
    const hint = await screen.findByText(/Allow from this source/i);
    expect(hint.textContent).toMatch(/tap Try again/i);
    expect(hint.textContent).not.toMatch(/already downloaded/i);
    expect(canInstall).toHaveBeenCalledWith({ openSettings: true });
    expect(downloadAndInstall).not.toHaveBeenCalled();

    // Grant given: one tap downloads and installs.
    fireEvent.click(screen.getByRole("button", { name: /Try again/i }));
    await waitFor(() => expect(downloadAndInstall).toHaveBeenCalledTimes(1));
  });

  it("still explains a block that Android reports after the download", async () => {
    const downloadAndInstall = vi.fn().mockResolvedValue({ needsPermission: true });
    nativeWithUpdater(downloadAndInstall);
    offerBuild();
    render(<AppUpdateNotice />);

    fireEvent.click(await screen.findByRole("button", { name: /Download and install/i }));

    const hint = await screen.findByText(/Allow from this source/i);
    expect(hint.textContent).toMatch(/tap Try again/i);
    const retry = screen.getByRole("button", { name: /Try again/i });
    fireEvent.click(retry);
    await waitFor(() => expect(downloadAndInstall).toHaveBeenCalledTimes(2));
  });

  it("keeps the browser link for a release that publishes no checksum", async () => {
    const downloadAndInstall = vi.fn();
    nativeWithUpdater(downloadAndInstall);
    offerBuild(manifest("9.9.9", null));
    render(<AppUpdateNotice />);

    const link = await screen.findByRole("link", { name: /Download the update/i });
    expect(link.getAttribute("href")).toContain("clutchmarks-9.9.9-release.apk");
    expect(screen.queryByRole("button", { name: /Download and install/i })).toBeNull();
    expect(downloadAndInstall).not.toHaveBeenCalled();
  });

  it("says nothing when the published build is the installed one", async () => {
    native(true);
    offerBuild(manifest(APP_VERSION));
    render(<AppUpdateNotice />);
    await waitFor(() => expect(localStorage.getItem("cm-update-checked-at")).toBeTruthy());
    expect(screen.queryByText(/is available/i)).toBeNull();
  });

  it("stays hidden for a version the student already dismissed", async () => {
    native(true);
    localStorage.setItem("cm-update-dismissed", "9.9.9");
    offerBuild(manifest("9.9.9"));
    render(<AppUpdateNotice />);

    // The check still runs (the dismissal is only about this version)…
    await waitFor(() => expect(localStorage.getItem("cm-update-checked-at")).toBeTruthy());
    // …but the banner for that version does not come back.
    expect(screen.queryByText(/is available/i)).toBeNull();
  });

  it("announces a build newer than the dismissed one", async () => {
    native(true);
    localStorage.setItem("cm-update-dismissed", "9.9.9");
    offerBuild(manifest("9.9.10"));
    render(<AppUpdateNotice />);

    // A dismissal must not silence the next release.
    await waitFor(() => expect(screen.getByText("Version 9.9.10 is available")).toBeTruthy());
  });

  it("keeps checking after the dismissed version is the installed one", async () => {
    native(true);
    // Student dismissed 9.9.9, then updated to it: the stored dismissal now
    // names the installed build and must not switch the check off for good.
    localStorage.setItem("cm-update-dismissed", APP_VERSION);
    offerBuild(manifest("9.9.9"));
    render(<AppUpdateNotice />);

    await waitFor(() => expect(screen.getByText("Version 9.9.9 is available")).toBeTruthy());
  });

  it("survives a manifest that cannot be fetched", async () => {
    native(true);
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
    render(<AppUpdateNotice />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(screen.queryByText(/is available/i)).toBeNull();
  });
});
