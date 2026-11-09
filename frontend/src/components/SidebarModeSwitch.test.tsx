import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  theme: "dark" as string | undefined,
  setTheme: vi.fn(),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({ theme: mocks.theme, resolvedTheme: mocks.theme, setTheme: mocks.setTheme }),
}));

import { SidebarModeSwitch } from "@/components/SidebarModeSwitch";

describe("SidebarModeSwitch", () => {
  beforeEach(() => {
    mocks.theme = "dark";
    mocks.setTheme.mockClear();
  });

  afterEach(cleanup);

  it("offers every mode as a labelled radio, with the current one checked", () => {
    render(<SidebarModeSwitch />);

    const group = screen.getByRole("radiogroup", { name: /colour mode/i });
    expect(group).toBeTruthy();
    for (const label of ["Light", "Dark", "Vibrant"]) {
      const radio = screen.getByRole("radio", { name: label });
      expect(radio.getAttribute("aria-checked")).toBe(label === "Dark" ? "true" : "false");
    }
  });

  it("sets the chosen mode", () => {
    render(<SidebarModeSwitch />);

    fireEvent.click(screen.getByRole("radio", { name: "Vibrant" }));
    expect(mocks.setTheme).toHaveBeenCalledWith("vibrant");

    fireEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(mocks.setTheme).toHaveBeenCalledWith("light");
  });

  it("does not mark a stale `system` value as any of the three", () => {
    // An older build could store `system`; it must not highlight a mode that is
    // not actually in effect, and the default is dark.
    mocks.theme = "system";
    render(<SidebarModeSwitch />);

    expect(screen.getByRole("radio", { name: "Dark" }).getAttribute("aria-checked")).toBe("true");
  });

  it("is mounted in the sidebar", () => {
    // The #7 lesson: a component that exists but is never rendered passes every
    // test of itself. This one asserts the mount, not the component.
    const sidebar = readFileSync(
      resolve(process.cwd(), "frontend/src/components/AppSidebar.tsx"),
      "utf8",
    );
    expect(sidebar).toContain('from "@/components/SidebarModeSwitch"');
    expect(sidebar).toContain("<SidebarModeSwitch />");
  });
});
