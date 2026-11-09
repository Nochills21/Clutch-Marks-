import { describe, expect, it } from "vitest";
import { SOCIALS, liveSocials } from "./socials";

describe("social channels", () => {
  // The footer renders whatever is live, so this is the gate that stops a
  // placeholder handle shipping as a broken link.
  it("publishes only the channels that exist", () => {
    expect(liveSocials().map((social) => social.id)).toEqual(["instagram", "whatsapp"]);
  });

  it("keeps TikTok listed but unpublished until its handle arrives", () => {
    const tiktok = SOCIALS.find((social) => social.id === "tiktok");
    expect(tiktok).toBeDefined();
    expect(tiktok?.href).toBeNull();
    expect(liveSocials().map((social) => social.id)).not.toContain("tiktok");
  });

  it("links over https and drops share-tracking parameters", () => {
    for (const social of liveSocials()) {
      expect(social.href.startsWith("https://")).toBe(true);
      expect(social.href).not.toMatch(/[?&](psln|igsh|utm_[a-z]+|fbclid)=/i);
    }
  });

  it("uses one id per channel and a label a screen reader can read", () => {
    const ids = SOCIALS.map((social) => social.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const social of SOCIALS) {
      expect(social.label.trim().length).toBeGreaterThan(0);
    }
  });
});
