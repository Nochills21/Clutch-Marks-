import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { applyAccent, getStoredAccent, type AccentId } from "@/lib/accent";

/**
 * The accent axis, hoisted into context.
 *
 * It used to be `useState(() => getStoredAccent())` inside AppearancePanel, so
 * the only reader and the only writer were the same component: nothing else
 * could see the choice, and `AppearanceSync` (which pushes it to the account)
 * could not exist. This provider mirrors SkinProvider — one source for every
 * consumer, mirrored to `html[data-accent]` and to this device's storage.
 *
 * The storage write stays: it is what `public/theme-boot.js` reads before first
 * paint, so a signed-out reload still paints the chosen colour. Syncing to the
 * account is layered on top, never instead.
 */
interface AccentContextValue {
  accent: AccentId;
  setAccent: (id: AccentId) => void;
}

const AccentContext = createContext<AccentContextValue>({
  accent: "gold",
  setAccent: () => {},
});

export function AccentProvider({ children }: { children: ReactNode }) {
  const [accent, setAccentState] = useState<AccentId>(() => getStoredAccent());

  // applyAccent is idempotent and also persists to localStorage, so a choice
  // made here survives a reload on this device even before the profile round
  // trip lands.
  useEffect(() => {
    applyAccent(accent);
  }, [accent]);

  const setAccent = useCallback((id: AccentId) => setAccentState(id), []);
  const value = useMemo(() => ({ accent, setAccent }), [accent, setAccent]);

  return <AccentContext.Provider value={value}>{children}</AccentContext.Provider>;
}

export function useAccent() {
  return useContext(AccentContext);
}
