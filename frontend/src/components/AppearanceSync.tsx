// Appearance sync: the account's skin and mode, pulled on sign-in and written
// when they change.
//
// Local storage remains the pre-paint source: public/theme-boot.js has already
// painted the device's last choice before React mounts, so a cold load never
// flashes. This component reconciles that with the account afterwards, which is
// what makes the choice follow a student to another browser.
//
// NULL on the profile means "never chosen on any device" — in that case the
// device's value stands and is adopted into the profile. A failed read is not
// adopted: writing the device default over a preference we could not read would
// silently undo the feature the first time the network hiccuped.
import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useAuth } from "@/lib/auth";
import { useSkin } from "@/components/SkinProvider";
import { isThemePreference, type ThemePreference } from "@/lib/appearance";
import { isSkin, type Skin } from "@/lib/skin";

type AppearancePatch = { theme?: ThemePreference; skin?: Skin };

export function AppearanceSync() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const { skin, setSkin } = useSkin();

  // True while the account's copy is still unknown: a write in that window
  // would overwrite the other browser's choice with this one's leftover.
  const pending = useRef(true);

  useEffect(() => {
    const userId = user?.id;
    pending.current = true;
    if (!userId) return;

    let cancelled = false;
    void (async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase
        .from("profiles")
        .select("theme, skin")
        .eq("user_id", userId)
        .maybeSingle();
      if (cancelled) return;

      if (error) {
        // Leave the account's saved choice alone rather than replacing it with
        // this device's fallback; local appearance still works for the session.
        console.warn("appearance: could not read the saved preference", error.message);
        return;
      }

      if (data && isThemePreference(data.theme)) setTheme(data.theme);
      if (data && isSkin(data.skin)) setSkin(data.skin);
      // Unblocks the write effect below. The values just applied are written
      // back unchanged; the update is idempotent.
      pending.current = false;
    })();

    return () => {
      cancelled = true;
      pending.current = true;
    };
    // Only the identity should re-run the read; `setTheme`/`setSkin` are stable
    // state setters but eslint cannot know that for the next-themes one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    if (!user || pending.current) return;
    const patch: AppearancePatch = {};
    if (isThemePreference(theme)) patch.theme = theme;
    if (isSkin(skin)) patch.skin = skin;
    if (!patch.theme && !patch.skin) return;

    void (async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.from("profiles").update(patch).eq("user_id", user.id);
      if (error) console.warn("appearance: could not save the preference", error.message);
    })();
  }, [user, theme, skin]);

  return null;
}
