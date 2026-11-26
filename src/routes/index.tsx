import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Lock, ShieldCheck, Zap, X, ArrowRight } from "lucide-react";
import { CheckoutButton } from "@/components/Checkout";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-gg.png.asset.json";
import mockup from "@/assets/mockup.png.asset.json";
import r1 from "@/assets/receita-1.png.asset.json";
import r2 from "@/assets/receita-2.png.asset.json";
import r3 from "@/assets/receita-3.png.asset.json";
import r4 from "@/assets/receita-4.png.asset.json";
import r5 from "@/assets/receita-5.png.asset.json";
import r6 from "@/assets/receita-6.png.asset.json";
import bonusSobremesas from "@/assets/bonus-sobremesas-festivas.png.asset.json";
import bonusPanetones from "@/assets/bonus-panetones-gourmet.png.asset.json";

const TITLE = "Geladinho Cremoso | Geladinhos Gourmet";
const DESC = "E-book com 40 receitas de geladinho gourmet, custo por unidade e preço de venda sugerido. Acesso imediato.";
const OG_IMAGE = "https://geladinho-cremoso-guia-certo.lovable.app" + mockup.url;
const CTA = "QUERO O GELADINHO CREMOSO";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Index,
});

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <Check className="mt-1 h-5 w-5 shrink-0 text-coral" strokeWidth={3} aria-hidden />
      <span>{children}</span>
    </li>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>;
}

const Arrow = () => <ArrowRight className="ml-2 inline-block h-5 w-5 align-middle" aria-hidden />;

const pages = [
  [r1.url, "Página do e-book com a receita de Cheesecake de Frutas Vermelhas"],
  [r2.url, "Página do e-book com a receita de Crème Brûlée"],
  [r3.url, "Página do e-book com a receita de Mousse de Maracujá Gourmet"],
  [r4.url, "Página do e-book com a receita de Pistache Cremoso"],
  [r5.url, "Página do e-book com a receita de Morango Cremoso"],
  [r6.url, "Página do e-book com mais uma receita de geladinho"],
] as const;

const bonuses = [
  { title: "Bônus 1 — Sobremesas Festivas", description: "Receitas de sobremesas geladas para as festas de fim de ano.", image: bonusSobremesas.url, alt: "Capa do Bônus 1: Sobremesas Festivas", w: 512, h: 512 },
  { title: "Bônus 2 — Panetones Gourmet", description: "Receitas de panetones recheados para as encomendas de fim de ano.", image: bonusPanetones.url, alt: "Capa do Bônus 2: Panetones Gourmet", w: 512, h: 512 },
];

const faqs = [
  ["O que vou receber?", "Um e-book em PDF com 40 receitas de geladinho gourmet, a tabela de custo e preço de venda e 2 bônus."],
  ["Como recebo o material?", "Por e-mail, logo após a confirmação do pagamento."],
  ["Preciso de equipamentos especiais?", "Não. Você usa utensílios comuns de cozinha, geladeira ou freezer e saquinhos próprios para geladinho."],
  ["Funciona no celular?", "Sim. O PDF abre no celular, no tablet e no computador."],
  ["Posso vender os geladinhos?", "Sim, as receitas podem ser usadas para consumo próprio e para venda. Se for vender, confira as regras de vigilância sanitária da sua cidade."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia. É só pedir o reembolso pela plataforma de pagamento."],
  ["Para quem NÃO é este material?", "Para quem espera aulas em vídeo (é um e-book em PDF) ou busca promessa de dinheiro fácil. Os resultados dependem de cada pessoa."],
];

function SeloGarantia() {
  const n = 24, teeth: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n, rad = i % 2 ? 54 : 60;
    teeth.push(`${60 + rad * Math.cos(a)},${60 + rad * Math.sin(a)}`);
  }
  return (
    <svg viewBox="0 0 120 120" className="mx-auto h-32 w-32" role="img" aria-label="Selo de garantia de 7 dias">
      <polygon points={teeth.join(" ")} className="fill-petroleo" />
      <circle cx="60" cy="60" r="47" className="fill-coral" />
      <circle cx="60" cy="60" r="40" className="fill-background" />
      <defs><path id="arcTop" d="M 26 60 A 34 34 0 0 1 94 60" /></defs>
      <text className="fill-petroleo" fontSize="9" fontWeight="700" letterSpacing="2"><textPath href="#arcTop" startOffset="50%" textAnchor="middle">GARANTIA</textPath></text>
      <text x="60" y="78" textAnchor="middle" className="fill-coral" fontSize="40" fontWeight="800">7</text>
      <text x="60" y="92" textAnchor="middle" className="fill-petroleo" fontSize="9" fontWeight="700">DIAS</text>
    </svg>
  );
}

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const offerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [offerVisible, setOfferVisible] = useState(false);
  const [slide, setSlide] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const viewContentTracked = useRef(false);

  useEffect(() => {
    const h = heroRef.current, o = offerRef.current;
    if (!h || !o) return;
    const ioH = new IntersectionObserver(([e]) => e && setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    const ioO = new IntersectionObserver(([e]) => {
      if (!e) return;
      setOfferVisible(e.isIntersecting);
      if (e.isIntersecting && !viewContentTracked.current) {
        const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
        if (typeof fbq === "function") {
          viewContentTracked.current = true;
          fbq("track", "ViewContent", { content_name: "Geladinho Cremoso", content_type: "product", value: 9.9, currency: "BRL" });
        }
      }
    });
    ioH.observe(h); ioO.observe(o);
    return () => { ioH.disconnect(); ioO.disconnect(); };
  }, []);

  useEffect(() => {
    if (zoom === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [zoom]);

  const onScroll = () => {
    const t = trackRef.current;
    if (!t || !t.firstElementChild) return;
    const w = (t.firstElementChild as HTMLElement).offsetWidth + 16;
    setSlide(Math.min(pages.length - 1, Math.round(t.scrollLeft / w)));
  };
  const goTo = (i: number) => {
    const t = trackRef.current;
    const el = t?.children[i] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - t.offsetLeft, behavior: "smooth" });
  };

  const showBar = pastHero && !offerVisible;
  const zoomed = zoom !== null ? pages[zoom] : undefined;

  return (
    <div className="text-foreground">
      <main>
        {/* HERO */}
        <section ref={heroRef} className="bg-rosa pb-12 pt-6 lg:pt-12">
          <Container className="max-w-3xl text-center">
            <span className="inline-block rounded-full bg-background px-4 py-1.5 text-sm font-semibold text-petroleo">E-book em PDF • Renda extra em casa</span>
            <h1 className="mt-4 text-[2rem] font-bold leading-tight sm:text-5xl lg:text-6xl">
              40 Receitas de<br />
              <span className="text-coral">Geladinho Gourmet</span><br />
              para Fazer Renda Extra<br />
              em Casa<br />
              + Bônus
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg">Para quem quer fazer geladinho gourmet cremoso em casa, sem errar a receita e sabendo quanto cobrar por cada um.</p>
            <img src={mockup.url} alt="Mockup do e-book Geladinho Cremoso com os dois bônus, páginas de receitas, certificado e geladinhos" width={1536} height={1024} loading="eager" fetchPriority="high" decoding="sync" className="mt-6 w-full rounded-3xl" />
            <CheckoutButton className="mt-6 sm:w-full sm:max-w-xl">{CTA} <Arrow /></CheckoutButton>
            <p className="mt-3 font-semibold text-petroleo">R$ 9,90 • pagamento único • Garantia de 7 dias</p>
            <p className="mt-1 text-sm text-muted-foreground">Você recebe o PDF por e-mail logo após a confirmação do pagamento.</p>
          </Container>
        </section>

        {/* DENTRO DO MATERIAL */}
        <section className="bg-rosa pb-16 pt-4">
          <Container>
            <h2 className="text-center text-3xl sm:text-4xl">Veja o que tem dentro do material</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center">Cada receita traz ingredientes, modo de preparo, rendimento e dica de venda, em linguagem simples.</p>
            <div ref={trackRef} onScroll={onScroll} className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
              {pages.map(([src, alt], i) => (
                <Button variant="ghost" key={src} type="button" onClick={() => setZoom(i)} aria-label={`Ampliar: ${alt}`} className="h-auto w-[78%] shrink-0 snap-start p-0 md:w-auto">
                  <img src={src} alt={alt} width={512} height={800} loading="lazy" decoding="async" className="w-full rounded-2xl shadow-card" />
                </Button>
              ))}
            </div>
            <div className="mt-4 flex justify-center gap-2 md:hidden">
              {pages.map((_, i) => (
                <Button variant="ghost" key={i} type="button" onClick={() => goTo(i)} aria-label={`Ir para a página ${i + 1}`} aria-pressed={slide === i} className={`h-6 w-6 p-0 rounded-full`}><span className={`h-2.5 rounded-full transition-all ${slide === i ? "w-6 bg-coral" : "w-2.5 bg-petroleo/30"}`} /></Button>
              ))}
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">Exemplos de páginas do e-book. O material completo vem em PDF.</p>
            <div className="mt-6 flex justify-center"><CheckoutButton>{CTA} <Arrow /></CheckoutButton></div>
          </Container>
        </section>

        {/* EXEMPLO */}
        <section className="py-16">
          <Container className="max-w-2xl">
            <h2 className="text-center text-3xl sm:text-4xl">Exemplo de como a conta funciona</h2>
            <div className="mt-8 overflow-hidden rounded-2xl border-2 border-coral bg-background shadow-card">
              <table className="w-full text-left">
                <tbody>
                  {[
                    ["Ingredientes da receita", "R$ 27,00"],
                    ["Rendimento", "18 geladinhos"],
                    ["Custo dos ingredientes por unidade", "R$ 1,50"],
                    ["Embalagem, gás e energia por unidade", "R$ 0,32"],
                    ["Custo total por unidade", "R$ 1,82"],
                    ["Preço sugerido (custo × 3 = R$ 5,46, arredondado)", "R$ 6,00"],
                  ].map(([l, v], i, a) => (
                    <tr key={l} className={i === a.length - 1 ? "bg-rosa font-bold text-petroleo" : "border-b border-border"}>
                      <th scope="row" className="px-5 py-4 font-medium">{l}</th>
                      <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-petroleo">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-center text-sm text-muted-foreground">Exemplo ilustrativo. Os preços variam por cidade, marca e fornecedor.</p>
            <p className="mt-1 text-center text-sm text-muted-foreground">Os resultados dependem da sua produção, do seu preço e das suas vendas. Este material não garante ganhos.</p>
            <div className="mt-8 flex justify-center"><CheckoutButton>{CTA} <Arrow /></CheckoutButton></div>
          </Container>
        </section>

        {/* BÔNUS */}
        <section className="bg-rosa py-16">
          <Container className="max-w-4xl">
            <h2 className="text-center text-3xl sm:text-4xl">Você ainda leva 2 bônus</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {bonuses.map((b) => (
                <div key={b.title} className="flex flex-col rounded-2xl border border-border bg-background p-5 shadow-card">
                  <div className="flex flex-1 items-center justify-center">
                    <img src={b.image} alt={b.alt} width={b.w} height={b.h} loading="lazy" decoding="async" className="block h-auto w-full max-w-[512px] rounded-xl object-contain shadow-card" />
                  </div>
                  <h3 className="mt-4 text-xl">{b.title}</h3>
                  <p className="mt-1">{b.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-center"><CheckoutButton>{CTA} <Arrow /></CheckoutButton></div>
          </Container>
        </section>

        {/* PLANO */}
        <section ref={offerRef} className="py-16">
          <Container>
            <h2 className="text-center text-3xl sm:text-4xl">Tudo o que você recebe</h2>
            <div className="relative mx-auto mt-12 max-w-[960px] rounded-[2rem] border-4 border-petroleo bg-background p-6 shadow-card sm:p-10">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-coral px-5 py-1.5 text-sm font-bold tracking-wide text-primary-foreground">OFERTA COMPLETA</span>
              <div className="grid gap-8 md:grid-cols-2 md:items-center">
                <div className="contents md:block">
                  <img src={mockup.url} alt="Mockup do e-book Geladinho Cremoso com os bônus" width={1536} height={1024} loading="lazy" decoding="async" className="order-1 w-full rounded-2xl" />
                  <div className="order-3 text-center md:mt-6">
                    <p className="text-6xl font-bold text-petroleo">R$ 9,90</p>
                    <p className="mt-1 font-semibold">pagamento único, sem mensalidade</p>
                  </div>
                </div>
                <div className="order-2 space-y-5">
                  {[
                    ["PRODUTO PRINCIPAL", ["E-book com 40 receitas de geladinho gourmet cremoso", "Ingredientes e modo de preparo de cada receita", "Custo, rendimento e preço de venda sugerido", "A fórmula para refazer a conta com os seus preços"]],
                    ["BÔNUS INCLUÍDOS", ["Bônus 1: Sobremesas Festivas", "Bônus 2: Panetones Gourmet"]],
                    ["EXTRAS", ["Certificado de participação (simbólico, sem valor oficial)", "Acesso imediato por e-mail, em PDF", "Garantia de 7 dias"]],
                  ].map(([g, items]) => (
                    <div key={g as string}>
                      <p className="text-sm font-bold tracking-wide text-petroleo">{g as string}</p>
                      <ul className="mt-2 space-y-2">{(items as string[]).map((t) => <CheckItem key={t}>{t}</CheckItem>)}</ul>
                    </div>
                  ))}
                </div>
                <div className="order-4 md:col-span-2">
                  <CheckoutButton className="pulso-cta shadow-forte sm:w-full"><Lock className="mr-2 inline-block h-5 w-5 align-middle" aria-hidden />QUERO O GELADINHO CREMOSO AGORA <Arrow /></CheckoutButton>
                  <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium text-petroleo">
                    <li className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-coral" aria-hidden />Compra segura</li>
                    <li className="flex items-center gap-1.5"><Zap className="h-4 w-4 text-coral" aria-hidden />Acesso imediato</li>
                    <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-coral" aria-hidden />Garantia de 7 dias</li>
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* GARANTIA */}
        <section className="pb-16">
          <Container className="max-w-2xl">
            <div className="rounded-[2rem] border-4 border-petroleo bg-background p-7 text-center shadow-card sm:p-10">
              <SeloGarantia />
              <h2 className="mt-4 text-3xl sm:text-4xl">Garantia de <span className="text-coral">7 Dias</span></h2>
              <p className="mt-4">Se o material não for o que você esperava, peça o reembolso em até 7 dias após a compra, pela plataforma de pagamento. Devolvemos o valor pago.</p>
              <CheckoutButton className="mt-6 sm:w-full"><Lock className="mr-2 inline-block h-5 w-5 align-middle" aria-hidden />COMPRAR COM SEGURANÇA</CheckoutButton>
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section className="bg-creme py-16">
          <Container className="max-w-3xl">
            <h2 className="text-center text-3xl sm:text-4xl">Perguntas frequentes</h2>
            <div className="mt-8 space-y-3">
              {faqs.map(([q, a]) => (
                <details key={q} className="group rounded-2xl border border-border bg-background px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-petroleo [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-coral transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="mt-3">{a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-center">Dúvidas? Fale com a gente: <a href="mailto:enricoelias2025@gmail.com" className="inline-block max-w-full font-semibold text-petroleo underline">enricoelias2025@gmail.com</a></p>
          </Container>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-10 pb-28 md:pb-10">
        <Container className="space-y-4 text-center text-sm">
          <img src={logo.url} alt="Geladinhos Gourmet" width={1672} height={941} loading="lazy" className="mx-auto h-14 w-64 object-cover" />
          <p className="flex justify-center gap-6">
            <Link to="/termos" className="font-semibold text-petroleo underline">Termos de uso</Link>
            <Link to="/privacidade" className="font-semibold text-petroleo underline">Política de privacidade</Link>
          </p>
          <p className="mx-auto max-w-2xl text-muted-foreground">Este é um material digital educativo. Não garantimos ganhos financeiros; os resultados variam de pessoa para pessoa. Este site não faz parte do Facebook nem da Meta.</p>
          <p className="text-muted-foreground">© 2026 Geladinhos Gourmet. Todos os direitos reservados.</p>
        </Container>
      </footer>

      {zoomed && (
        <div role="dialog" aria-modal="true" aria-label="Página ampliada" className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4" onClick={() => setZoom(null)}>
          <Button variant="outline" size="icon" autoFocus type="button" onClick={() => setZoom(null)} aria-label="Fechar" className="absolute right-4 top-4 rounded-full bg-background p-2 text-petroleo shadow-card">
            <X className="h-6 w-6" />
          </Button>
          <img src={zoomed[0]} alt={zoomed[1]} className="max-h-full max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <div aria-hidden={!showBar} className={`fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background p-3 transition-transform duration-300 md:hidden ${showBar ? "translate-y-0" : "pointer-events-none translate-y-full"}`}>
        <CheckoutButton className="text-base">{CTA} – R$ 9,90</CheckoutButton>
      </div>
    </div>
  );
}
