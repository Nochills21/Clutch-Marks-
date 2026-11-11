import { describe, expect, it } from "vitest";
import {
  PROMOTION,
  activePromotion,
  promotionEndLabel,
  promotionOffer,
} from "./promotion";

const promotion = {
  code: "TEST50",
  percentOff: 50,
  endsAt: "2026-11-25T23:59:59Z",
};

describe("activePromotion", () => {
  it("is active before the deadline", () => {
    expect(activePromotion(new Date("2026-11-11T08:00:00Z"), promotion)).toEqual(promotion);
  });

  it("is active on the final second", () => {
    expect(activePromotion(new Date("2026-11-25T23:59:58Z"), promotion)).not.toBeNull();
  });

  it("is gone at the deadline", () => {
    expect(activePromotion(new Date("2026-11-25T23:59:59Z"), promotion)).toBeNull();
  });

  it("is gone after the deadline", () => {
    expect(activePromotion(new Date("2026-12-01T00:00:00Z"), promotion)).toBeNull();
  });

  it("refuses an unparseable deadline rather than advertising forever", () => {
    expect(activePromotion(new Date("2026-11-11T08:00:00Z"), { ...promotion, endsAt: "soon" })).toBeNull();
  });

  it("ships a code and a future deadline", () => {
    expect(PROMOTION.code).toMatch(/^[A-Z0-9]+$/);
    expect(Number.isFinite(Date.parse(PROMOTION.endsAt))).toBe(true);
  });
});

describe("promotion copy", () => {
  it("states the percentage and that it is the first payment", () => {
    expect(promotionOffer(promotion)).toBe("50% off your first payment");
  });

  it("renders the deadline in UTC so the copy cannot drift by timezone", () => {
    expect(promotionEndLabel(promotion)).toBe("25 November 2026");
  });
});
