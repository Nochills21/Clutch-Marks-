// Appearance sync: the account's mode, skin and accent, pulled on sign-in and
// written when they change.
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
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useAuth } from "@/lib/auth";
import { useSkin } from "@/components/SkinProvider";
import { coerceThemePreference, isThemePreference, type ThemePreference } from "@/lib/appearance";
import { isSkin, type Skin } from "@/lib/skin";
import { isAccentId, type AccentId } from "@/lib/accent";
import { useAccent } from "@/components/AccentProvider";

type AppearancePatch = { theme?: ThemePreference; skin?: Skin; accent?: AccentId };

export function AppearanceSync() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const { skin, setSkin } = useSkin();
  const { accent, setAccent } = useAccent();

  // False while the account's copy is still unknown: a write in that window
  // would overwrite the other browser's choice with this one's leftover.
  //
  // This is state, not a ref, and that is load-bearing: resolving the read has
  // to re-run the write effect below. As a ref it only did so when something
  // had been applied, so a student whose profile was empty — every first
  // sign-in — never uploaded the choice already on their device, and the next
  // browser showed the default instead.
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    const userId = user?.id;
    setSynced(false);
    if (!userId) return;

    let cancelled = false;
    void (async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase
        .from("profiles")
        .select("theme, skin, accent")
        .eq("user_id", userId)
        .maybeSingle();
      if (cancelled) return;

      if (error) {
        // Leave the account's saved choice alone rather than replacing it with
        // this device's fallback; local appearance still works for the session.
        console.warn("appearance: could not read the saved preference", error.message);
        return;
      }

      if (data) {
        // Coerced, not merely validated: a profile stored while the app offered
        // a mode that has since been removed comes back as the nearest mode it
        // still renders, and the write effect below settles the row.
        const saved = coerceThemePreference(data.theme);
        if (saved) setTheme(saved);
      }
      if (data && isSkin(data.skin)) setSkin(data.skin);
      if (data && isAccentId(data.accent)) setAccent(data.accent);
      // Unblocks the write effect below, even when nothing was applied: the
      // values now in effect are written back, which is how an empty profile
      // adopts the device's existing choice. The update is idempotent.
      setSynced(true);
    })();

    return () => {
      cancelled = true;
      setSynced(false);
    };
    // Only the identity should re-run the read; `setTheme`/`setSkin` are stable
    // state setters but eslint cannot know that for the next-themes one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  useEffect(() => {
    if (!user || !synced) return;
    const patch: AppearancePatch = {};
    if (isThemePreference(theme)) patch.theme = theme;
    if (isSkin(skin)) patch.skin = skin;
    // Always present: the provider resolves an unset device value to gold, so
    // the account gets a concrete colour rather than staying NULL forever.
    if (isAccentId(accent)) patch.accent = accent;
    if (!patch.theme && !patch.skin && !patch.accent) return;

    void (async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.from("profiles").update(patch).eq("user_id", user.id);
      if (error) console.warn("appearance: could not save the preference", error.message);
    })();
  }, [user, theme, skin, accent, synced]);

  return null;
}
