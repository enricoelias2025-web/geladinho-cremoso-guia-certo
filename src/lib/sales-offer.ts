/** Single editable source for business values, public links and offer rules. */
export const CONFIG = {
  brand: "Geladinhos Gourmet",
  basic: { price: 10, crossedPrice: "", checkout: "https://pay.cakto.com.br/xqv2pcq_1402158" },
  complete: { price: 19.9, crossedPrice: "", checkout: "https://pay.cakto.com.br/pw9s9ad_1364862" },
  calculator: "https://calculadorageladinhos.lovable.app/",
  guaranteeDays: 7,
  promotionDeadline: "2026-12-31 23:59",
  timeZone: "America/Sao_Paulo",
  pixelId: "1471026337794981",
  contact: "liviagourmet40@gmail.com",
  bio: "Geladinhos Gourmet reúne receitas e guias pensados pra você acertar o ponto do geladinho cremoso em casa, com medida, passo a passo e o caminho para vender.",
  neutralAlternativeConfirmed: false,
} as const;
export type Plan = "basic" | "complete";
export const CAROUSEL_INTERVAL_MS = 3500;
export const formatBRL = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
export function promotionEndsAt(): number {
  // Brasília is UTC−03 throughout the configured promotion. Include the final minute.
  return Date.parse(CONFIG.promotionDeadline.replace(" ", "T") + ":00-03:00") + 60_000;
}
export function promotionActive(now: number): boolean { return now < promotionEndsAt(); }
export function brasiliaDate(now: number): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: CONFIG.timeZone, day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(now));
}
export function nextBrasiliaMidnight(now: number): number {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: CONFIG.timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(now));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return Date.UTC(get("year"), get("month") - 1, get("day") + 1, 3);
}
