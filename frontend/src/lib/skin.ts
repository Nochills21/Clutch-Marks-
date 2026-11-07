// The appearance skin — a second axis, orthogonal to light/dark.
//
// `next-themes` owns `html.class` (light vs dark). This module owns
// `html[data-skin]`, which decides *which design* renders in either mode:
//
//   classic — black and gold. Fraunces headings, sentence case. The original.
//   studio  — ink and paper. Oversized uppercase headings, cobalt accent and a
//             signal red, after the northscale reference.
//
// Why a separate axis instead of more themes: a theme is (skin x mode), and
// folding them into one enum gives `studio-dark`, `classic-light`, … whose
// cross-product has to be enumerated in every `:root` block, in the boot
// script, in the toggle and in tests. Two independent values cannot drift.
//
// Both the boot script (public/theme-boot.js, plain JS, runs before paint) and
// this module read the same localStorage key. The string is duplicated there on
// purpose — a blocking same-origin <script> cannot import a module — and
// `skin.test.ts` pins the key so a rename fails a test instead of silently
// resetting every student's appearance.

export type Skin = "classic" | "studio";

export const SKINS = ["classic", "studio"] as const;

/** Must equal `KEY` in public/theme-boot.js. Pinned by skin.test.ts. */
export const SKIN_STORAGE_KEY = "cm.skin";

/**
 * Classic is the default: it is the shipped brand, and a student who never opens
 * Appearance should not have their product change underneath them.
 */
export const DEFAULT_SKIN: Skin = "classic";

export interface SkinInfo {
  id: Skin;
  name: string;
  /** One sentence, in the product's own nouns — no design jargon. */
  blurb: string;
}

export const SKIN_INFO: Record<Skin, SkinInfo> = {
  classic: {
    id: "classic",
    name: "Classic",
    blurb: "Black and gold. The edition Clutch Marks has always been.",
  },
  studio: {
    id: "studio",
    name: "Studio",
    blurb: "Ink and paper. Larger headings, cobalt highlights, more white space.",
  },
};

export function isSkin(value: unknown): value is Skin {
  return value === "classic" || value === "studio";
}

/** The two methods this module needs; narrower than Storage so tests are trivial. */
export interface SkinStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function defaultStorage(): SkinStorage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    // Safari private mode and hardened browsers throw on access, not on write.
    return null;
  }
}

/**
 * An absent, unreadable or unrecognised value resolves to `DEFAULT_SKIN` rather
 * than throwing — a corrupt preference must never be able to white-screen the
 * app on boot, which is exactly when it is read.
 */
export function readStoredSkin(storage: SkinStorage | null = defaultStorage()): Skin {
  if (!storage) return DEFAULT_SKIN;
  try {
    const value = storage.getItem(SKIN_STORAGE_KEY);
    return isSkin(value) ? value : DEFAULT_SKIN;
  } catch {
    return DEFAULT_SKIN;
  }
}

export function writeStoredSkin(
  skin: Skin,
  storage: SkinStorage | null = defaultStorage(),
): void {
  if (!storage || !isSkin(skin)) return;
  try {
    storage.setItem(SKIN_STORAGE_KEY, skin);
  } catch {
    // A refused write costs persistence, not the session: the attribute is
    // already applied by the caller.
  }
}

/** Apply to `<html>`; kept separate from storage so it is testable without a DOM. */
export function applySkin(
  skin: Skin,
  root: Pick<HTMLElement, "setAttribute"> | null = typeof document === "undefined"
    ? null
    : document.documentElement,
): void {
  if (!root) return;
  root.setAttribute("data-skin", skin);
}

/** The skin an element currently resolves to, used by the chart palette. */
export function skinFromElement(element: Element | null): Skin {
  const value = element?.closest?.("[data-skin]")?.getAttribute("data-skin") ?? null;
  return isSkin(value) ? value : DEFAULT_SKIN;
}
