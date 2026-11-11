import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  theme: "dark" as string | undefined,
  resolvedTheme: "dark" as string | undefined,
  setTheme: vi.fn(),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: mocks.theme,
    resolvedTheme: mocks.resolvedTheme,
    setTheme: mocks.setTheme,
  }),
}));

import { ThemeToggle } from "@/components/ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    mocks.theme = "dark";
    mocks.resolvedTheme = "dark";
    mocks.setTheme.mockClear();
  });

  afterEach(cleanup);

  it("shows both modes and marks the active one", () => {
    render(<ThemeToggle />);

    const light = screen.getByRole("button", { name: "Light theme" });
    const dark = screen.getByRole("button", { name: "Dark theme" });

    expect(light.getAttribute("aria-pressed")).toBe("false");
    expect(dark.getAttribute("aria-pressed")).toBe("true");
  });

  it("selects a mode directly rather than cycling to the next one", () => {
    render(<ThemeToggle />);

    fireEvent.click(screen.getByRole("button", { name: "Light theme" }));

    expect(mocks.setTheme).toHaveBeenCalledWith("light");
    expect(mocks.setTheme).toHaveBeenCalledTimes(1);
  });

  it("marks light when a stored system preference resolves to light", () => {
    // `system` was a real choice in an older build and is still in the stored
    // vocabulary; the control has to mark what is actually on screen.
    mocks.theme = "system";
    mocks.resolvedTheme = "light";

    render(<ThemeToggle />);

    expect(screen.getByRole("button", { name: "Light theme" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Dark theme" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("marks dark for a mode the app no longer offers", () => {
    // `vibrant` survives in old profiles and storage. It is coerced to dark at
    // boot and on sync; the control must not mark neither mode.
    mocks.theme = "vibrant";
    mocks.resolvedTheme = "vibrant";

    render(<ThemeToggle />);

    expect(screen.getByRole("button", { name: "Dark theme" }).getAttribute("aria-pressed")).toBe("true");
  });
});
