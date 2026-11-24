import { describe, expect, it } from "vitest";
import { buildCheckoutUrl, CHECKOUT_URL } from "@/components/Checkout";

describe("checkout url", () => {
  it("keeps the plain link with no tracking params", () => {
    expect(buildCheckoutUrl("?foo=1")).toBe(CHECKOUT_URL);
  });
  it("forwards utm and fbclid params", () => {
    expect(buildCheckoutUrl("?utm_source=fb&fbclid=abc&x=1")).toBe(
      "https://pay.cakto.com.br/pw9s9ad_1364862?utm_source=fb&fbclid=abc",
    );
  });
});
