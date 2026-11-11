// The interface version — a third appearance axis, orthogonal to mode, skin
// and accent.
//
//   exam    — Exam Desk: paper surfaces, Fraunces prompts, cobalt for actions,
//             vermilion for marking. The new default.
//   classic — the interface exactly as it shipped before the overhaul.
//
// It is deliberately separate from `data-skin`. A skin changes the palette and
// display face inside one layout; this changes the layout and the page family
// itself (the home route, the subjects index, the cards), so folding it into
// `skin` would make every future skin have to describe both interfaces.
//
// Both public/theme-boot.js (plain JS, before first paint) and this module read
// the same localStorage key, and a `?ui=classic` query is an explicit escape
// hatch that survives a shared link. `uiVersion.test.ts` pins the key, the
// query and the boot script together so a rename cannot silently reset every
// student into the wrong interface.

export type UIVersion = "classic" | "exam";

export const UI_VERSIONS = ["classic", "exam"] as const;

/** Must equal `UI_KEY` in public/theme-boot.js. Pinned by uiVersion.test.ts. */
export const UI_STORAGE_KEY = "clutch-marks-ui";

/**
 * Exam Desk is the designed default. The previous interface remains one click
 * away in Appearance, and one query parameter away on any URL.
 */
export const DEFAULT_UI: UIVersion = "exam";

export interface UIInfo {
  id: UIVersion;
  name: string;
  /** One sentence in the product's own nouns — no design jargon. */
  blurb: string;
}

export const UI_INFO: Record<UIVersion, UIInfo> = {
  exam: {
    id: "exam",
    name: "Exam Desk",
    blurb: "Paper-led layout, serif prompts and an examiner's red pen.",
  },
  classic: {
    id: "classic",
    name: "Classic",
    blurb: "The previous interface, unchanged — everything in its old place.",
  },
};

export function isUIVersion(value: unknown): value is UIVersion {
  return value === "classic" || value === "exam";
}

/** The two methods this module needs; narrower than Storage so tests are trivial. */
export interface UIStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function defaultStorage(): UIStorage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    // Safari private mode and hardened browsers throw on access, not on write.
    return null;
  }
}

function queryVersion(search: string): UIVersion | null {
  try {
    const value = new URLSearchParams(search).get("ui");
    return isUIVersion(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * The query wins over storage: it is how a reader gets the old interface back
 * even if a preference was already saved, and how a review link can point at
 * one version without changing the recipient's default.
 */
export function readStoredUI(
  storage: UIStorage | null = defaultStorage(),
  search: string = typeof window === "undefined" ? "" : window.location.search,
): UIVersion {
  const requested = queryVersion(search);
  if (requested) return requested;
  if (!storage) return DEFAULT_UI;
  try {
    const value = storage.getItem(UI_STORAGE_KEY);
    return isUIVersion(value) ? value : DEFAULT_UI;
  } catch {
    return DEFAULT_UI;
  }
}

export function writeStoredUI(
  version: UIVersion,
  storage: UIStorage | null = defaultStorage(),
): void {
  if (!storage || !isUIVersion(version)) return;
  try {
    storage.setItem(UI_STORAGE_KEY, version);
  } catch {
    // A refused write costs persistence, not this session: the attribute is
    // already applied by the caller.
  }
}

/** Apply to `<html>`; separate from storage so it is testable without a DOM. */
export function applyUI(
  version: UIVersion,
  root: Pick<HTMLElement, "setAttribute"> | null = typeof document === "undefined"
    ? null
    : document.documentElement,
): void {
  if (!root) return;
  root.setAttribute("data-ui", version);
}
