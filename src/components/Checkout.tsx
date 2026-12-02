import { useEffect, useState, type ReactNode } from "react";
import { CONFIG, type Plan } from "@/lib/sales-offer";
import { Button } from "@/components/ui/button";
export const CHECKOUT_URL = CONFIG.complete.checkout;
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
export function buildCheckoutUrl(search: string, plan: Plan = "complete", base: string = CONFIG[plan].checkout): string {
  const url = new URL(base);
  const source = new URLSearchParams(search);
  for (const key of KEYS) {
    const value = source.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}
export function useCheckoutUrl(plan: Plan = "complete") {
  const [url, setUrl] = useState<string>(CONFIG[plan].checkout);
  useEffect(() => setUrl(buildCheckoutUrl(window.location.search, plan)), [plan]);
  return url;
}
export function CheckoutButton({ children, className = "", plan = "complete" }: { children?: ReactNode; className?: string; plan?: Plan }) {
  const url = useCheckoutUrl(plan);
  return <Button asChild className={`botao-checkout min-h-14 h-auto w-full whitespace-normal rounded-2xl bg-cta px-6 py-4 text-center text-lg font-bold text-primary-foreground shadow-soft hover:bg-cta-hover ${className}`}>
    <a href={url} target="_blank" rel="noopener noreferrer" data-plan={plan} data-value={CONFIG[plan].price}>{children ?? "Quero o plano Completo"}</a>
  </Button>;
}
