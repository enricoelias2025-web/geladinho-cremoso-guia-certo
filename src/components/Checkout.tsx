import { useEffect, useState, type ReactNode } from "react";

export const CHECKOUT_URL = "https://pay.cakto.com.br/pw9s9ad_1364862";
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];

export function buildCheckoutUrl(search: string): string {
  const src = new URLSearchParams(search);
  const out = new URLSearchParams();
  for (const k of KEYS) {
    const v = src.get(k);
    if (v) out.set(k, v);
  }
  const q = out.toString();
  if (!q) return CHECKOUT_URL;
  return CHECKOUT_URL + (CHECKOUT_URL.includes("?") ? "&" : "?") + q;
}

export function useCheckoutUrl() {
  const [url, setUrl] = useState(CHECKOUT_URL);
  useEffect(() => setUrl(buildCheckoutUrl(window.location.search)), []);
  return url;
}

export function CheckoutButton({ children, className = "" }: { children?: ReactNode; className?: string }) {
  const url = useCheckoutUrl();
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`botao-checkout flex min-h-14 w-full items-center justify-center rounded-xl bg-cta px-6 py-3 text-center text-lg font-bold text-primary-foreground shadow-soft transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petroleo sm:w-auto ${className}`}
    >
      <span>{children ?? "QUERO O GELADINHO CREMOSO →"}</span>
    </a>
  );
}
