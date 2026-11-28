export const OFFER = {
  price: 9.9,
  regularPrice: 79.9,
  promotionEnd: "2026-12-31",
  guaranteeDays: 7,
} as const;

export const CAROUSEL_INTERVAL_MS = 3500;

export function unitProfit(cost: number, salePrice: number): number {
  return Math.round((salePrice - cost) * 100) / 100;
}

export const EXAMPLE_COST = 1.82;
export const EXAMPLE_SALE_PRICE = 6;
export const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);