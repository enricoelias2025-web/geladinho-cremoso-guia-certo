import { describe, expect, it } from "vitest";
import { CONFIG, CAROUSEL_INTERVAL_MS, promotionActive, brasiliaDate, nextBrasiliaMidnight } from "@/lib/sales-offer";
describe("offer rules", () => {
  it("charges R$ 10.00 for Basic", () => expect(CONFIG.basic.price).toBe(10));
  it("charges R$ 19.90 for Complete", () => expect(CONFIG.complete.price).toBe(19.9));
  it("has no unconfirmed crossed prices", () => { expect(CONFIG.basic.crossedPrice).toBe(""); expect(CONFIG.complete.crossedPrice).toBe(""); });
  it("guarantees seven days", () => expect(CONFIG.guaranteeDays).toBe(7));
  it("keeps promotion through December 31 at 23:59 Brasília", () => expect(promotionActive(Date.parse("2027-01-01T02:59:59Z"))).toBe(true));
  it("hides promotion at Brasília New Year", () => expect(promotionActive(Date.parse("2027-01-01T03:00:00Z"))).toBe(false));
  it("uses Brasília dates before midnight", () => expect(brasiliaDate(Date.parse("2026-12-03T02:59:59Z"))).toBe("02/12/2026"));
  it("changes date exactly at Brasília midnight", () => expect(brasiliaDate(Date.parse("2026-12-03T03:00:00Z"))).toBe("03/12/2026"));
  it("schedules the next Brasília midnight", () => expect(nextBrasiliaMidnight(Date.parse("2026-12-03T02:59:59Z"))).toBe(Date.parse("2026-12-03T03:00:00Z")));
  it("keeps the official calculator", () => expect(CONFIG.calculator).toBe("https://calculadorageladinhos.lovable.app/"));
  it("keeps carousel interval", () => expect(CAROUSEL_INTERVAL_MS).toBe(3500));
});
