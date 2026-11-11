// Interface provider: one value for every page, mirrored to `html[data-ui]`.
//
// The first render reads localStorage in a useState initialiser, so React
// starts on exactly what public/theme-boot.js painted before paint. If it
// started on the default and corrected in an effect, a classic visitor would
// see one committed frame of Exam Desk on every navigation.
//
// `setVersion` applies the attribute immediately rather than waiting for the
// effect. The CSS cascade and the home-route choice are the two things the
// switch must change together; waiting a frame made them disagree.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_UI,
  applyUI,
  readStoredUI,
  writeStoredUI,
  type UIVersion,
} from "@/lib/uiVersion";

interface UIContextValue {
  version: UIVersion;
  setVersion: (version: UIVersion) => void;
}

const UIContext = createContext<UIContextValue>({
  version: DEFAULT_UI,
  setVersion: () => {},
});

export function UIProvider({ children }: { children: ReactNode }) {
  const [version, setVersionState] = useState<UIVersion>(() => readStoredUI());

  // The boot script normally did this already; this keeps the provider honest
  // when it is mounted outside that page (tests, the desktop shell).
  //
  // Deliberately no write on mount: `?ui=classic` is a per-load escape hatch,
  // and persisting the value the provider just read from the query would turn
  // that link into a permanent preference change. Only an explicit choice in
  // Appearance writes.
  useEffect(() => {
    applyUI(version);
  }, [version]);

  const setVersion = useCallback((next: UIVersion) => {
    applyUI(next);
    writeStoredUI(next);
    setVersionState(next);
  }, []);

  const value = useMemo(() => ({ version, setVersion }), [version, setVersion]);

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  return useContext(UIContext);
}
