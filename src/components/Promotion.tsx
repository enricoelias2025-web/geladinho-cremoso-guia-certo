import { useEffect, useState } from "react";
import { brasiliaDate, nextBrasiliaMidnight, promotionActive, promotionEndsAt } from "@/lib/sales-offer";
export function usePromotion() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const time = Date.now(); setNow(time);
      const next = Math.min(nextBrasiliaMidnight(time), promotionEndsAt());
      timer = setTimeout(update, next > time ? next - time + 5 : 60_000);
    };
    const refresh = () => { clearTimeout(timer); update(); };
    update(); document.addEventListener("visibilitychange", refresh); window.addEventListener("focus", refresh);
    return () => { clearTimeout(timer); document.removeEventListener("visibilitychange", refresh); window.removeEventListener("focus", refresh); };
  }, []);
  return { active: now !== null && promotionActive(now), date: now !== null ? brasiliaDate(now) : "" };
}
