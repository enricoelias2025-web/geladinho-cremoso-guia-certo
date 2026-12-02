import { describe, expect, it } from "vitest";
import { buildCheckoutUrl } from "@/components/Checkout";
describe("checkout links", () => {
  it("uses only the Basic checkout for Basic", () => expect(buildCheckoutUrl("", "basic")).toBe("https://pay.cakto.com.br/xqv2pcq_1402158"));
  it("uses only the Complete checkout for Complete", () => expect(buildCheckoutUrl("", "complete")).toBe("https://pay.cakto.com.br/pw9s9ad_1364862"));
  it("forwards campaign and click identifiers for both plans", () => {
    for (const plan of ["basic", "complete"] as const) {
      const url = new URL(buildCheckoutUrl("?utm_source=fb&utm_medium=paid&utm_campaign=summer&utm_content=video&utm_term=gourmet&fbclid=abc&private=omit", plan));
      expect(url.searchParams.get("utm_source")).toBe("fb"); expect(url.searchParams.get("utm_medium")).toBe("paid"); expect(url.searchParams.get("utm_campaign")).toBe("summer"); expect(url.searchParams.get("utm_content")).toBe("video"); expect(url.searchParams.get("utm_term")).toBe("gourmet"); expect(url.searchParams.get("fbclid")).toBe("abc"); expect(url.searchParams.has("private")).toBe(false);
    }
  });
  it("preserves the checkout's existing query", () => expect(buildCheckoutUrl("?fbclid=click", "basic", "https://pay.cakto.com.br/xqv2pcq_1402158?existing=1")).toBe("https://pay.cakto.com.br/xqv2pcq_1402158?existing=1&fbclid=click"));
});
