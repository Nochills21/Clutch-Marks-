// The appearance provider: one value, applied to <html> and persisted.
//
// It deliberately does NOT touch next-themes. Light/dark stays that library's
// job (`html.class`); this owns only `html[data-skin]`. Two independent systems
// with one responsibility each is why neither has to know the other exists.
//
// The value is read from localStorage in a useState initialiser, so the first
// React render already matches what public/theme-boot.js painted. That matters:
// if the provider started on DEFAULT_SKIN and corrected in an effect, a studio
// student would see one committed frame of gold on every navigation.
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
  DEFAULT_SKIN,
  applySkin,
  readStoredSkin,
  writeStoredSkin,
  type Skin,
} from "@/lib/skin";

interface SkinContextValue {
  skin: Skin;
  setSkin: (skin: Skin) => void;
}

const SkinContext = createContext<SkinContextValue>({
  skin: DEFAULT_SKIN,
  setSkin: () => {},
});

export function SkinProvider({ children }: { children: ReactNode }) {
  const [skin, setSkinState] = useState<Skin>(() => readStoredSkin());

  // Persist after paint, never during render: a thrown write in Safari private
  // mode must not abort the commit that is already showing the new skin.
  useEffect(() => {
    applySkin(skin);
    writeStoredSkin(skin);
  }, [skin]);

  const setSkin = useCallback((next: Skin) => setSkinState(next), []);
  const value = useMemo(() => ({ skin, setSkin }), [skin, setSkin]);

  return <SkinContext.Provider value={value}>{children}</SkinContext.Provider>;
}

export function useSkin(): SkinContextValue {
  return useContext(SkinContext);
}
