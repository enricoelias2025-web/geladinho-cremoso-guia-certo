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
export function CheckoutButton({ children, className = "", plan = "complete", variant = "default" }: {
  children?: ReactNode;
  className?: string;
  plan?: Plan;
  variant?: "default" | "success" | "link";
}) {
  const url = useCheckoutUrl(plan);
  const tone = variant === "success"
    ? "bg-success text-success-foreground shadow-soft hover:bg-success-hover"
    : "bg-cta text-primary-foreground shadow-soft hover:bg-cta-hover";
  const classes = variant === "link"
    ? "botao-checkout h-auto min-h-11 w-full whitespace-normal rounded-xl px-3 py-2 text-center text-sm font-semibold text-chocolate underline underline-offset-4"
    : `botao-checkout min-h-14 h-auto w-full whitespace-normal rounded-2xl px-6 py-4 text-center text-lg font-bold ${tone} ${variant === "success" ? "pulse-button" : ""}`;
  return <Button asChild variant={variant === "link" ? "link" : "default"} className={`${classes} ${className}`}>
    <a href={url} target="_blank" rel="noopener noreferrer" data-plan={plan} data-value={CONFIG[plan].price}>{children ?? "Quero o plano Completo"}</a>
  </Button>;
}
