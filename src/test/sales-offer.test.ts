import { describe, expect, it } from "vitest";
import { CAROUSEL_INTERVAL_MS, EXAMPLE_COST, EXAMPLE_SALE_PRICE, OFFER, unitProfit } from "@/lib/sales-offer";

describe("sales offer rules", () => {
  it("uses the promotional price of R$ 9.90", () => expect(OFFER.price).toBe(9.9));
  it("uses the regular price of R$ 79.90", () => expect(OFFER.regularPrice).toBe(79.9));
  it("ends the announced promotion on December 31, 2026", () => expect(OFFER.promotionEnd).toBe("2026-12-31"));
  it("keeps the seven-day guarantee", () => expect(OFFER.guaranteeDays).toBe(7));
  it("advances the carousel every 3.5 seconds", () => expect(CAROUSEL_INTERVAL_MS).toBe(3500));
  it("calculates R$ 4.18 profit from the existing cost and sale price", () => {
    expect(EXAMPLE_COST).toBe(1.82);
    expect(EXAMPLE_SALE_PRICE).toBe(6);
    expect(unitProfit(EXAMPLE_COST, EXAMPLE_SALE_PRICE)).toBe(4.18);
  });
});