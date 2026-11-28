import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { CAROUSEL_INTERVAL_MS } from "@/lib/sales-offer";

type Media = readonly [src: string, alt: string];
type Caption = { title: string; description: string };

export function MediaCarousel({ images, label, width, height, onEnlarge, paused = false, captions }: {
  images: readonly Media[];
  label: string;
  width: number;
  height: number;
  onEnlarge?: (index: number) => void;
  paused?: boolean;
  captions?: readonly Caption[];
}) {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "start", duration: 35 });
  const regionRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    const element = regionRef.current;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false));
    if (element) observer.observe(element);
    return () => { preference.removeEventListener("change", update); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!api) return;
    const select = () => setSelected(api.selectedScrollSnap());
    const down = () => setTouching(true);
    const up = () => setTouching(false);
    select();
    api.on("select", select).on("reInit", select).on("pointerDown", down).on("pointerUp", up);
    return () => { api.off("select", select).off("reInit", select).off("pointerDown", down).off("pointerUp", up); };
  }, [api]);

  useEffect(() => {
    if (!api || paused || hovered || touching || focused || !visible || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, CAROUSEL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [api, paused, hovered, touching, focused, visible, reducedMotion]);

  return (
    <div ref={regionRef} role="region" aria-label={label} aria-roledescription="carrossel"
      className="mt-6"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") { event.preventDefault(); api?.scrollNext(); }
        if (event.key === "ArrowLeft") { event.preventDefault(); api?.scrollPrev(); }
      }}>
      <div ref={viewportRef} className="overflow-hidden">
        <div className="-ml-4 flex touch-pan-y">
          {images.map(([src, alt], index) => (
            <div key={src} role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${images.length}`}
              className="min-w-0 shrink-0 grow-0 basis-[85%] pl-4 sm:basis-[45%] lg:basis-[31%]">
              <div className="h-full overflow-hidden rounded-2xl border border-border bg-background shadow-card">
                {onEnlarge ? (
                  <Button variant="ghost" type="button" aria-label={`Ampliar: ${alt}`} onClick={() => onEnlarge(index)}
                    className="block h-auto w-full overflow-hidden rounded-none p-0">
                    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full object-cover" />
                  </Button>
                ) : (
                  <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full object-cover" />
                )}
                {captions?.[index] && (
                  <div className="px-4 pb-4 pt-3 text-left">
                    <h3 className="text-base font-bold leading-snug text-petroleo">{captions[index].title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{captions[index].description}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex justify-center gap-1">
        {images.map(([src], index) => (
          <Button key={src} variant="ghost" type="button" size="icon" aria-label={`${label}: imagem ${index + 1}`}
            aria-pressed={selected === index} onClick={() => api?.scrollTo(index, reducedMotion)} className="h-8 w-8 rounded-full p-0">
            <span className={`h-2 w-2 rounded-full ${selected === index ? "bg-coral" : "bg-petroleo/25"}`} />
          </Button>
        ))}
      </div>
    </div>
  );
}