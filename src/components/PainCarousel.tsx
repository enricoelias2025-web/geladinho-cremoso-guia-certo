import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import v1 from "@/assets/cremosidade.mp4.asset.json";
import v2 from "@/assets/precificacao.mp4.asset.json";
import v3 from "@/assets/producao.mp4.asset.json";
import v4 from "@/assets/passo-a-passo.mp4.asset.json";
import p1 from "@/assets/cremosidade-poster.webp.asset.json";
import p2 from "@/assets/precificacao-poster.webp.asset.json";
import p3 from "@/assets/producao-poster.webp.asset.json";
import p4 from "@/assets/passo-a-passo-poster.webp.asset.json";
const pains = [
  { video: v1.url, poster: p1.url, title: "Seu geladinho cristaliza e fica duro?", text: "Aprenda a Base Italiana e o ponto do creme para o geladinho ficar macio e cremoso." },
  { video: v2.url, poster: p2.url, title: "Não sabe quanto cobrar?", text: "Aprenda a calcular os custos de cada geladinho e descubra como definir um preço de venda adequado." },
  { video: v3.url, poster: p3.url, title: "Não sabe como começar a produção?", text: "Veja a parte prática da produção e aprenda a preparar seus geladinhos com mais segurança." },
  { video: v4.url, poster: p4.url, title: "Precisa de orientação para fazer as receitas?", text: "Acompanhe as videoaulas e veja o preparo das receitas passo a passo." },
];
function PainVideo({ item, first }: { item: typeof pains[number]; first: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (connection?.saveData || /(^|-)2g|3g/.test(connection?.effectiveType ?? "") || reduced) return;
    const video = ref.current; if (!video) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) { setAllowed(true); video.play().catch(() => {}); }
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = (entry?.intersectionRatio ?? 0) >= 0.55; sync(); }, { threshold: [0, 0.55] });
    observer.observe(video); document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); video.pause(); };
  }, []);
  useEffect(() => { if (allowed) ref.current?.play().catch(() => {}); }, [allowed]);
  return <video ref={ref} src={allowed ? item.video : undefined} poster={item.poster} width={540} height={960} muted loop playsInline preload={first ? "metadata" : "none"} aria-label={item.title} className="aspect-[4/5] w-full object-cover" />;
}
export function PainCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  return <div className="mt-8">
    <div ref={ref} className="pain-track" onScroll={() => {
      const element = ref.current; const first = element?.firstElementChild;
      if (element && first) setSelected(Math.round(element.scrollLeft / (first.getBoundingClientRect().width + 20)));
    }}>
      {pains.map((item, i) => <article key={item.title} className="pain-card overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        <PainVideo item={item} first={i === 0} />
        <div className="p-5">{i === 1 && <span className="eyebrow">Plano Completo</span>}<h3 className="mt-2 text-xl">{item.title}</h3><p className="mt-3 text-base">{item.text}</p></div>
      </article>)}
    </div>
    <div className="mt-3 flex justify-center lg:hidden">{pains.map((item, i) => <Button key={item.title} variant="ghost" size="icon" className="h-11 w-11" aria-label={`Problema ${i + 1}`} aria-pressed={selected === i} onClick={() => {
      const element = ref.current; const child = element?.children[i];
      if (element && child) element.scrollTo({ left: (child as HTMLElement).offsetLeft - element.offsetLeft, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }}><span className={`h-2 w-2 rounded-full ${selected === i ? "bg-cta" : "bg-foreground/20"}`} /></Button>)}</div>
  </div>;
}
