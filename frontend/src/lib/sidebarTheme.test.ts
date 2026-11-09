// The sidebar must follow light/dark in *every* skin.
//
// It did not: the studio skin pinned the rail to ink in both modes, on the
// theory that a light page wants one dark anchor. The result was that choosing
// light changed the whole app except the one surface present on every page.
// A browser check found it; this test keeps it found, because the failure is
// invisible in the mode that happens to be default.
//
// It reads the shipped stylesheet (`src/index.css`, imported by src/main.tsx)
// rather than rendering, because the bug lives in token values, not components.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);

interface Block {
  selector: string;
  body: string;
}

/** Every rule that contains declarations (leaf blocks; at-rules only wrap them). */
function leafBlocks(source: string): Block[] {
  const blocks: Block[] = [];
  const pattern = /([^{}]+)\{([^{}]*)\}/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source)) !== null) {
    blocks.push({
      selector: match[1].replace(/\s+/g, " ").trim(),
      body: match[2],
    });
  }
  return blocks;
}

const blocks = leafBlocks(css);

function declaration(block: Block, name: string): string | null {
  const match = new RegExp(`${name}:\\s*([^;]+);`).exec(block.body);
  return match ? match[1].trim() : null;
}

/** Lightness of an `H S% L%` triplet — the part a mode switch has to change. */
function lightness(value: string): number {
  const parts = value.match(/-?[\d.]+/g);
  if (!parts || parts.length < 3) throw new Error(`not an hsl triplet: ${value}`);
  return Number(parts[2]);
}

function sidebarBlock(selectorMatch: (selector: string) => boolean): Block {
  const block = blocks.find(
    (candidate) => selectorMatch(candidate.selector) && declaration(candidate, "--sidebar-background"),
  );
  if (!block) throw new Error("no matching block declares --sidebar-background");
  return block;
}

const isDarkSelector = (selector: string) => /\.dark|\.vibrant/.test(selector);

describe("sidebar palette", () => {
  it("keeps classic as a paper rail in light and an ink rail in dark", () => {
    // The base blocks are `:root` and the grouped `.dark, .vibrant`; the skin
    // blocks are addressed separately below.
    const light = sidebarBlock((s) => /(^|,)\s*:root\s*(,|$)/.test(s) && !isDarkSelector(s));
    const dark = sidebarBlock(
      (s) => !s.includes("[data-skin") && /(^|,)\s*\.dark\s*(,|$)/.test(s),
    );

    expect(lightness(declaration(light, "--sidebar-background")!)).toBeGreaterThan(80);
    expect(lightness(declaration(dark, "--sidebar-background")!)).toBeLessThan(20);
  });

  it("makes the studio rail follow the mode too, not just the page", () => {
    const light = sidebarBlock(
      (s) => s.includes('[data-skin="studio"]') && !isDarkSelector(s),
    );
    const dark = sidebarBlock(
      (s) => s.includes('[data-skin="studio"]') && s.includes(".dark"),
    );

    const lightBg = declaration(light, "--sidebar-background")!;
    const darkBg = declaration(dark, "--sidebar-background")!;

    expect(lightness(lightBg)).toBeGreaterThan(80);
    expect(lightness(darkBg)).toBeLessThan(20);
    expect(lightBg).not.toBe(darkBg);
  });

  it("declares the whole rail palette per mode, so no token falls through", () => {
    // A single left-behind dark token (a foreground, a border) is enough to make
    // paper mode look broken, which is quieter than the surface being wrong.
    const light = sidebarBlock(
      (s) => s.includes('[data-skin="studio"]') && !isDarkSelector(s),
    );
    for (const token of [
      "--sidebar-background",
      "--sidebar-foreground",
      "--sidebar-primary",
      "--sidebar-primary-foreground",
      "--sidebar-accent",
      "--sidebar-accent-foreground",
      "--sidebar-border",
      "--sidebar-ring",
    ]) {
      expect(declaration(light, token), token).not.toBeNull();
    }

    // The foreground has to contrast with the surface it now sits on.
    expect(lightness(declaration(light, "--sidebar-foreground")!)).toBeLessThan(
      lightness(declaration(light, "--sidebar-background")!),
    );
  });
});
