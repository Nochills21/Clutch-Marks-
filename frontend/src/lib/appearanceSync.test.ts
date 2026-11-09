// When a preference "does not follow the account", the module that syncs it is
// usually not the broken part. This one was written, reviewed and correct — and
// never mounted, so none of it ever ran. No unit test of AppearanceSync can
// catch that: the module was fine, the wiring was absent.
//
// So these assertions are about the wiring, and about there being exactly one
// owner of each axis. They read source rather than render, because the failure
// mode is a missing mount, and jsdom would happily render the app without it.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const read = (relative: string) => readFileSync(resolve(process.cwd(), relative), "utf8");

describe("appearance follows the account", () => {
  const app = read("src/App.tsx");
  const sync = read("frontend/src/components/AppearanceSync.tsx");
  const provider = read("frontend/src/components/AccentProvider.tsx");
  const panel = read("frontend/src/components/AppearancePanel.tsx");

  it("mounts the sync component inside the signed-in tree", () => {
    expect(app).toContain('import { AppearanceSync } from "@/components/AppearanceSync";');
    expect(app).toContain("<AppearanceSync />");
    // It needs a session to read a profile, so a mount above <AuthProvider>
    // would render an effect that always returns early.
    const authOpen = app.indexOf("<AuthProvider>");
    const syncMount = app.indexOf("<AppearanceSync />");
    const authClose = app.indexOf("</AuthProvider>");
    expect(authOpen).toBeGreaterThan(-1);
    expect(syncMount).toBeGreaterThan(authOpen);
    expect(syncMount).toBeLessThan(authClose);
  });

  it("carries all three axes, not just mode and design", () => {
    expect(sync).toContain('select("theme, skin, accent")');
    expect(sync).toContain("isAccentId");
    expect(sync).toContain("patch.accent = accent");
    // A read-only sync would pull the account's copy and never persist a change.
    expect(sync).toContain("[user, theme, skin, accent, synced]");
  });

  it("owns the accent in one provider, mounted above the router", () => {
    expect(app).toContain('import { AccentProvider } from "@/components/AccentProvider";');
    expect(app).toContain("<AccentProvider>");
    expect(app).toContain("</AccentProvider>");
    expect(provider).toContain("applyAccent(accent)");
    expect(provider).toContain("getStoredAccent()");
  });

  it("leaves the panel with no private accent state to drift from the account", () => {
    expect(panel).toContain("useAccent()");
    expect(panel).not.toContain("useState<AccentId>");
    expect(panel).not.toContain("getStoredAccent");
    expect(panel).not.toContain("applyAccent");
  });
});
