/**
 * The product's public social channels, in one place.
 *
 * `href: null` means "not published yet": the sidebar renders only live
 * entries, so a channel nobody has claimed never ships as a dead link. When a
 * handle goes live, set its href here — no other file changes.
 *
 * Kept free of React and icon imports on purpose, so the unit test stays a pure
 * data test.
 */
export type SocialId = "instagram" | "whatsapp" | "tiktok";

export interface SocialLink {
  id: SocialId;
  /** Spoken and hovered name; the footer link is icon-only. */
  label: string;
  /** Absolute https URL, or null while the channel does not exist. */
  href: string | null;
}

export const SOCIALS: readonly SocialLink[] = [
  {
    id: "instagram",
    label: "Clutch Marks on Instagram",
    // The profile URL only. Instagram's share links carry `?psln=…`, which is a
    // per-share token that expires and is not part of the profile.
    href: "https://www.instagram.com/clutchmarks.business",
  },
  {
    id: "whatsapp",
    label: "Clutch Marks WhatsApp channel",
    href: "https://whatsapp.com/channel/0029VbEJkcvCBtxGN3ZJas45",
  },
  {
    id: "tiktok",
    label: "Clutch Marks on TikTok",
    // Waiting on the handle. Set it and the footer picks it up on the next build.
    href: null,
  },
];

/** Only the channels that actually exist. */
export function liveSocials(
  socials: readonly SocialLink[] = SOCIALS,
): (SocialLink & { href: string })[] {
  return socials.filter(
    (social): social is SocialLink & { href: string } =>
      typeof social.href === "string" && social.href.length > 0,
  );
}
