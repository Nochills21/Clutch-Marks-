// The behaviour behind the wiring: pull the account's copy on sign-in, adopt it,
// and write changes back — including the accent, which was device-only, and a
// stored mode the app has since removed.
//
// The Supabase client and the auth session are mocked so this runs in jsdom; the
// providers are real, because the sync's whole job is to drive *their* state and
// the DOM attributes they own.
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  updates: [] as Record<string, unknown>[],
  reads: 0,
  row: null as Record<string, unknown> | null,
  error: null as { message: string } | null,
  theme: "dark" as string,
  setTheme: vi.fn(),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({ theme: mocks.theme, resolvedTheme: mocks.theme, setTheme: mocks.setTheme }),
}));

vi.mock("@/lib/auth", () => ({
  useAuth: () => ({ user: { id: "user-1" } }),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => {
            mocks.reads += 1;
            return { data: mocks.row, error: mocks.error };
          },
        }),
      }),
      update: (patch: Record<string, unknown>) => {
        mocks.updates.push(patch);
        return { eq: async () => ({ error: null }) };
      },
    }),
  },
}));

import { AccentProvider } from "@/components/AccentProvider";
import { AppearanceSync } from "@/components/AppearanceSync";
import { SkinProvider } from "@/components/SkinProvider";

const Harness = () => (
  <SkinProvider>
    <AccentProvider>
      <AppearanceSync />
    </AccentProvider>
  </SkinProvider>
);

describe("AppearanceSync", () => {
  beforeEach(() => {
    mocks.updates.length = 0;
    mocks.reads = 0;
    mocks.row = null;
    mocks.error = null;
    mocks.theme = "dark";
    mocks.setTheme.mockClear();
    localStorage.clear();
    document.documentElement.removeAttribute("data-skin");
    document.documentElement.removeAttribute("data-accent");
  });

  afterEach(cleanup);

  it("adopts the account's mode, design and accent", async () => {
    mocks.row = { theme: "light", skin: "studio", accent: "royal" };

    render(<Harness />);

    await waitFor(() => expect(mocks.setTheme).toHaveBeenCalledWith("light"));
    await waitFor(() =>
      expect(document.documentElement.getAttribute("data-accent")).toBe("royal"),
    );
    expect(document.documentElement.getAttribute("data-skin")).toBe("studio");
  });

  it("never writes back a mode the app has removed", async () => {
    // `vibrant` was a mode and is not one now. A device still holding it must not
    // push it to the account (the database CHECK would accept it and the value
    // would outlive the mode), while the other axes still sync.
    mocks.theme = "vibrant";

    render(<Harness />);

    await waitFor(() => expect(mocks.updates.length).toBeGreaterThan(0));
    expect(mocks.updates.at(-1)).not.toHaveProperty("theme");
    expect(mocks.updates.at(-1)).toMatchObject({ accent: "gold" });
  });

  it("settles an account still holding vibrant onto dark", async () => {
    mocks.row = { theme: "vibrant", skin: "classic", accent: "gold" };

    render(<Harness />);

    await waitFor(() => expect(mocks.setTheme).toHaveBeenCalledWith("dark"));
  });

  it("writes the accent even when it is the default", async () => {
    // Gold is the default and is removed from storage rather than stored, so a
    // naive "only write non-defaults" rule would leave the account at NULL
    // forever and the second device would have nothing to restore.
    mocks.theme = "light";

    render(<Harness />);

    await waitFor(() => expect(mocks.updates.length).toBeGreaterThan(0));
    expect(mocks.updates.at(-1)).toMatchObject({ theme: "light", accent: "gold" });
  });

  it("does not overwrite the account when the read fails", async () => {
    // A network blip must not replace the other browser's saved look with this
    // device's fallback; the feature would undo itself the first time it hiccuped.
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    mocks.error = { message: "network" };

    render(<Harness />);

    await waitFor(() => expect(mocks.reads).toBe(1));
    expect(mocks.updates).toEqual([]);
    warn.mockRestore();
  });
});
