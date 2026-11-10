import { describe, expect, it } from "vitest";
import {
  ADMIN_REAUTH_HOURS,
  ADMIN_REAUTH_MS,
  adminReauthDeadline,
  adminReauthRequired,
} from "./adminSession";

const NOW = Date.parse("2026-11-09T12:00:00.000Z");
const hoursAgo = (hours: number) => new Date(NOW - hours * 60 * 60 * 1000).toISOString();

describe("admin session freshness", () => {
  it("keeps a recent sign-in valid", () => {
    expect(adminReauthRequired(hoursAgo(23), NOW)).toBe(false);
  });

  it("expires exactly at the 24-hour boundary", () => {
    expect(ADMIN_REAUTH_HOURS).toBe(24);
    expect(ADMIN_REAUTH_MS).toBe(24 * 60 * 60 * 1000);
    expect(adminReauthRequired(hoursAgo(24), NOW)).toBe(true);
  });

  it("expires an old sign-in", () => {
    expect(adminReauthRequired(hoursAgo(25), NOW)).toBe(true);
    expect(adminReauthDeadline(hoursAgo(23))).toBe(NOW + 60 * 60 * 1000);
  });

  it("fails closed when the sign-in time is missing or malformed", () => {
    expect(adminReauthRequired(null, NOW)).toBe(true);
    expect(adminReauthRequired(undefined, NOW)).toBe(true);
    expect(adminReauthRequired("not-a-date", NOW)).toBe(true);
    expect(adminReauthDeadline("not-a-date")).toBe(null);
  });
});
