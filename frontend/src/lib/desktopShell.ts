// The Windows desktop shell's contract with the renderer.
//
// The preload exposes exactly the methods below through `window.clutchDesktop`;
// nothing else crosses the context bridge. Detection is the presence of that
// object, not a user agent or a query string: the browser build has no preload,
// so the same bundle renders the web shell there.
//
// The bridge is deliberately tiny. Window controls and "open this link in the
// real browser" are all the chrome needs; anything else (files, shell commands,
// node APIs) would be a hole in the sandbox.

import type { CSSProperties } from "react";
import { ACCENT_STORAGE_KEY, applyAccent } from "@/lib/accent";

export interface DesktopBridge {
  minimize(): Promise<boolean>;
  maximize(): Promise<boolean>;
  close(): Promise<boolean>;
  isMaximized(): Promise<boolean>;
  /** Returns an unsubscribe function. */
  onWindowState(listener: (maximized: boolean) => void): () => void;
  /** Opens an allow-listed https URL in the system browser. False when refused. */
  openExternal(url: string): Promise<boolean>;
  version(): Promise<string>;
}

declare global {
  interface Window {
    clutchDesktop?: DesktopBridge;
  }
}

export function isDesktopShell(): boolean {
  return typeof window !== "undefined" && !!window.clutchDesktop;
}

/** Marks the document so desktop-only CSS applies, and removes it on unmount. */
export function applyDesktopAttribute(): () => void {
  const root = document.documentElement;
  root.setAttribute("data-shell", "desktop");
  return () => root.removeAttribute("data-shell");
}

/**
 * The desktop app's first-run accent.
 *
 * The marker key is separate from the accent key on purpose: `applyAccent`
 * removes the accent entry when gold is chosen, so using "no accent stored" as
 * the trigger would repaint iris on every launch and quietly undo a student who
 * picked gold. Written once, then the student owns the choice.
 */
const DESKTOP_ACCENT_MARKER = "cm.desktop-accent-init";

export function ensureDesktopAccent(): void {
  try {
    if (window.localStorage.getItem(DESKTOP_ACCENT_MARKER) === "1") return;
    if (window.localStorage.getItem(ACCENT_STORAGE_KEY) === null) applyAccent("iris");
    window.localStorage.setItem(DESKTOP_ACCENT_MARKER, "1");
  } catch {
    // Storage blocked: gold stays, and nothing breaks.
  }
}

/** `WebkitAppRegion` is not in React's CSSProperties but is how Electron drags. */
export const dragRegion = { WebkitAppRegion: "drag" } as unknown as CSSProperties;
export const noDragRegion = { WebkitAppRegion: "no-drag" } as unknown as CSSProperties;
