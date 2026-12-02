import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, Lock, ShieldCheck, Mail, ArrowRight, TriangleAlert, BookOpen, IceCreamBowl, Calculator, Play, X } from "lucide-react";
import { CheckoutButton } from "@/components/Checkout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MediaCarousel } from "@/components/MediaCarousel";
import { PainCarousel } from "@/components/PainCarousel";
import { usePromotion } from "@/components/Promotion";
import { CONFIG, formatBRL } from "@/lib/sales-offer";
import logo from "@/assets/logo-gg.png.asset.json";
import completo from "@/assets/completo.webp.asset.json";
import basico from "@/assets/basico.webp.asset.json";
import livia from "@/assets/livia.webp.asset.json";
import calculatorCover from "@/assets/calculadora-capa.webp.asset.json";
import baseCover from "@/assets/base-italiana.webp.asset.json";
import r1 from "@/assets/receita-1.png.asset.json";
import r2 from "@/assets/receita-2.png.asset.json";
import r3 from "@/assets/receita-3.png.asset.json";
import r4 from "@/assets/receita-4.png.asset.json";
import r5 from "@/assets/receita-5.png.asset.json";
import r6 from "@/assets/receita-6.png.asset.json";
import producaoMaracuja from "@/assets/producao-maracuja.png.asset.json";
import producaoFrutas from "@/assets/producao-frutas-vermelhas.png.asset.json";
import producaoPistache from "@/assets/producao-pistache-creme-brulee.png.asset.json";
import bonusSobremesas from "@/assets/bonus-sobremesas-festivas.png.asset.json";
import bonusPanetones from "@/assets/bonus-panetones-gourmet.png.asset.json";
import guia4Erros from "@/assets/Capa De Livro De Geladinhos Gourmet - 9 (1).png";
const TITLE = "Geladinhos Gourmet | 150 receitas de geladinho gourmet cremoso";
const DESC = "Mais de 150 receitas para fazer geladinhos gourmet cremosos em casa. Base Italiana, passo a passo e dois planos com acesso vitalício e garantia de 7 dias.";
const DOMAIN = "https://geladinho-cremoso-guia-certo.lovable.app";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESC }, { property: "og:title", content: TITLE },
    { property: "og:description", content: DESC }, { property: "og:type", content: "website" },
    { property: "og:url", content: DOMAIN }, { property: "og:image", content: DOMAIN + completo.url },
    { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: TITLE },
    { name: "twitter:description", content: DESC }, { name: "twitter:image", content: DOMAIN + completo.url },
  ], links: [{ rel: "canonical", href: DOMAIN }] }), component: Index,
});
const pages = [
  [r1.url, "Página do e-book com a receita de Cheesecake de Frutas Vermelhas"],
  [r2.url, "Página do e-book com a receita de Crème Brûlée"],
  [r3.url, "Página do e-book com a receita de Mousse de Maracujá Gourmet"],
  [r4.url, "Página do e-book com a receita de Pistache Cremoso"],
  [r5.url, "Página do e-book com a receita de Morango Cremoso"],
  [r6.url, "Página do e-book com mais uma receita de geladinho"],
  [producaoMaracuja.url, "Geladinho de Maracujá"],
  [producaoFrutas.url, "Cheesecake de Frutas Vermelhas"],
  [producaoPistache.url, "Pistache Cremoso e Crème Brûlée"],
] as const;
function Container({ children, className = "" }: { children: ReactNode; className?: string }) { return <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>; }
function CheckItem({ children }: { children: ReactNode }) { return <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-cta" aria-hidden /><span>{children}</span></li>; }
function PlanButton({ children = "Quero começar agora", className = "", onClick }: { children?: ReactNode; className?: string; onClick?: () => void }) {
  return <Button asChild className={`h-auto min-h-14 w-full whitespace-normal rounded-2xl bg-cta px-6 py-4 text-lg font-bold text-primary-foreground shadow-soft hover:bg-cta-hover sm:w-auto ${className}`}><a href="#planos" onClick={onClick}>{children}<ArrowRight aria-hidden /></a></Button>;
}
function Wave({ className = "" }: { className?: string }) { return <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className={`section-wave ${className}`} aria-hidden><path d="M0 12Q360 60 720 20T1440 15V40H0Z" fill="currentColor" /></svg>; }
function Portrait() { return <img src={livia.url} alt="Lívia Gourmet na cozinha, segurando um geladinho de frutas vermelhas" width={960} height={1200} loading="lazy" decoding="async" className="mx-auto w-full max-w-sm rounded-3xl object-contain shadow-card" />; }
function Index() {
  const { active, date } = usePromotion();
  const heroRef = useRef<HTMLElement>(null), offerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false), [offerVisible, setOfferVisible] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null), [exitOpen, setExitOpen] = useState(false);
  const tracked = useRef(false);
  useEffect(() => {
    const hero = heroRef.current, offer = offerRef.current; if (!hero || !offer) return;
    const h = new IntersectionObserver(([e]) => setPastHero(Boolean(e && !e.isIntersecting && e.boundingClientRect.top < 0)));
    const o = new IntersectionObserver(([e]) => {
      setOfferVisible(e?.isIntersecting ?? false);
      if (e?.isIntersecting && !tracked.current) {
        const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
        if (fbq) { tracked.current = true; fbq("track", "ViewContent", { content_name: CONFIG.brand, content_type: "product", value: CONFIG.complete.price, currency: "BRL" }); }
      }
    }); h.observe(hero); o.observe(offer); return () => { h.disconnect(); o.disconnect(); };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revealed"); observer.unobserve(e.target); } }), { threshold: 0.06 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    let shown = false;
    const leave = (e: MouseEvent) => {
      if (e.clientY > 0 || e.relatedTarget || shown || !window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
      shown = true; setExitOpen(true);
    }; document.addEventListener("mouseout", leave);
    return () => { observer.disconnect(); document.removeEventListener("mouseout", leave); };
  }, []);
  const faqs = [
    ...(CONFIG.neutralAlternativeConfirmed ? [["Preciso de liga neutra ou ingredientes difíceis?", "As receitas usam ingredientes de mercado. Onde a liga neutra é indicada, há uma alternativa caseira."]] : []),
    ["Preciso de equipamento especial?", "Liquidificador, panela, saquinhos e freezer já resolvem para começar."],
    ["Posso fazer só pra mim, sem vender?", "Pode. As receitas servem pra quem quer só fazer em casa e pra quem quer começar a vender."],
    ["Como recebo o acesso?", "Logo após a confirmação do pagamento, por e-mail. No plano Completo, também por WhatsApp."],
    ["Qual a diferença entre o Básico e o Completo?", "O Básico traz as mais de 150 receitas, a Base Italiana e a tabela de custo e preço. O Completo adiciona as videoaulas, os materiais bônus, a Calculadora de Precificação" + (active ? " e os brindes de Fim de Ano enquanto estiverem disponíveis." : ".")],
    ["O acesso é vitalício?", "Sim, pagamento único e acesso vitalício."],
    ["E se eu não gostar?", `Você tem ${CONFIG.guaranteeDays} dias de garantia.`],
    ["A calculadora é gratuita?", "Você pode experimentar a calculadora gratuitamente pelo botão disponível na página. O acesso à calculadora está sujeito às condições apresentadas dentro do próprio aplicativo."],
    ["Preciso de alguma autorização para vender?", "A venda de alimentos segue as regras da vigilância sanitária da sua cidade. Confira as exigências locais antes de vender."],
  ];
  const zoomed = zoom !== null ? pages[zoom] : undefined;
  return <div className="gourmet-page">
    {active && <div className="promo-bar" role="status"><TriangleAlert className="h-4 w-4 shrink-0" aria-hidden /><span>OFERTA VÁLIDA SOMENTE HOJE – {date}</span></div>}
    <main>
      <section ref={heroRef} className={`gourmet-hero relative overflow-hidden bg-creme ${active ? "has-promo" : ""}`}>
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="chocolate-drip" aria-hidden><path d="M0 0H1440V8Q1300 0 1200 10T950 10Q940 38 920 36Q902 34 903 10Q730 0 600 10T350 10Q340 32 327 30Q314 30 315 9Q170 0 0 10Z" /></svg>
        <Container className="max-w-4xl text-center">
          <h1 className="hero-title"><span className="text-cta">150</span> Receitas de Geladinhos Gourmet Cremosos, <span className="text-cta">Sem Pedra de Gelo</span>, Para Você Começar a Vender de Casa!</h1>
          <span className="eyebrow mt-5">+ 4 Bônus Exclusivos</span>
          <p className="mx-auto mt-5 max-w-2xl text-lg">Receitas, videoaulas e o passo a passo para fazer, precificar e vender, mesmo que você nunca tenha vendido.</p>
          <img src={completo.url} alt="Mockup completo das 150 receitas de Geladinhos Gourmet, guias, calculadora e videoaulas" width={867} height={1300} loading="eager" fetchPriority="high" decoding="async" className="hero-mockup mx-auto mt-6 w-full object-contain" />
          <PlanButton className="mt-5 sm:w-full sm:max-w-lg" />
          <p className="mt-3 text-sm">Bônus e videoaulas no plano Completo</p>
          <ul className="mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cta" />Acesso imediato e vitalício.</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-cta" />Entrega por e-mail.</li>
            <li className="flex items-center gap-2"><Lock className="h-4 w-4 text-cta" />Garantia de {CONFIG.guaranteeDays} dias.</li>
          </ul>
        </Container><Wave className="text-rosa" />
      </section>
      <section className="section-band bg-rosa"><Container className="reveal"><h2 className="section-title">Seu geladinho tem algum desses problemas?</h2><p className="section-subtitle">Aqui você aprende a resolver cada um deles.</p><PainCarousel /><div className="mt-7 text-center"><PlanButton>Quero resolver isso</PlanButton></div></Container></section>
      <section className="section-band bg-creme"><Container className="reveal"><h2 className="section-title">Como funciona</h2><div className="mt-10 grid items-center gap-10 md:grid-cols-2"><Portrait /><ol className="space-y-8">{[
        ["Aprenda a base cremosa", "Com a Base Italiana, seus geladinhos ficam macios e sem pedra de gelo."],
        ["Faça os sabores", "Mais de 150 receitas, de morango e maracujá a pistache e cheesecake, com medidas e passo a passo."],
        ["Calcule e venda", "Descubra o custo de cada geladinho e siga o caminho para as primeiras vendas."],
      ].map(([title, text], i) => <li key={title} className="flex gap-5"><span className="text-4xl font-extrabold text-cta">0{i + 1}</span><div><h3 className="text-xl">{title}</h3><p className="mt-2">{text}</p></div></li>)}</ol></div></Container></section>
      <section className="section-band bg-surface"><Container className="reveal"><h2 className="section-title">O que você recebe</h2><div className="mt-9 grid gap-5 md:grid-cols-2">{[
        { icon: IceCreamBowl, title: "Base e cremosidade", label: "Todos os planos", text: "Base Italiana com 5 sabores. No Completo, também o Guia dos 4 Erros do Geladinho e as videoaulas." },
        { icon: BookOpen, title: "Sabores campeões", label: "Todos os planos", text: "Biblioteca com mais de 150 receitas de geladinhos gourmet, tradicionais e fitness." },
        { icon: Play, title: "Variações", label: "Plano Completo", text: "Receitas sem leite, versões fit e videoaulas passo a passo." },
        { icon: Calculator, title: "Vender com segurança", label: "Plano Completo", text: "Calculadora de Precificação e orientações para começar a vender." },
      ].map((m) => <article key={m.title} className="rounded-3xl border border-border bg-creme p-6 shadow-card"><m.icon className="mb-4 h-8 w-8 text-cta" /><span className="eyebrow">{m.label}</span><h3 className="mt-3 text-xl">{m.title}</h3><p className="mt-3">{m.text}</p></article>)}</div><p className="mt-7 text-center font-medium">Acesso imediato por e-mail. No Completo, também por WhatsApp.</p></Container></section>
      <section className="section-band bg-creme"><Container className="reveal"><h2 className="section-title">Sabores que você vai aprender</h2><p className="section-subtitle">Cada receita traz ingredientes, modo de preparo, rendimento e dica de venda, em linguagem simples.</p><MediaCarousel images={pages} label="Páginas e sabores do material" width={512} height={800} onEnlarge={setZoom} paused={zoom !== null} /><p className="mt-4 text-center text-sm text-muted-foreground">Exemplos de páginas do e-book. O material completo vem em PDF.</p></Container></section>
      <section className="section-band relative bg-rosa"><Wave className="top-wave text-creme" /><Container className="reveal grid items-center gap-8 md:grid-cols-[1fr_320px]"><div><span className="eyebrow">Bônus do plano Completo</span><h2 className="mt-4 text-3xl sm:text-4xl">Calculadora de Precificação</h2><p className="mt-5 max-w-xl">Coloque o preço dos seus ingredientes e veja quanto custa cada geladinho e qual preço de venda faz sentido para você.</p><Button asChild className="mt-6 h-auto min-h-14 w-full whitespace-normal rounded-2xl px-6 py-4 text-lg font-bold sm:w-auto"><a href={CONFIG.calculator} target="_blank" rel="noopener noreferrer">Experimentar calculadora grátis<ArrowRight /></a></Button></div><img src={calculatorCover.url} alt="Capa original: Calculadora de Precificação — Descubra o preço certo" width={960} height={1285} loading="lazy" className="mx-auto w-full max-w-[250px] rounded-2xl shadow-card" /></Container></section>
      <section className="section-band bg-chocolate text-creme"><Container className="reveal"><h2 className="section-title text-creme">Bônus exclusivos do plano Completo</h2><div className="mt-10 grid gap-6 md:grid-cols-3">
        <article className="bonus-card"><div className="flex min-h-48 items-center justify-center rounded-2xl border border-border bg-rosa"><img
  src={guia4Erros}
  alt="Guia dos 4 Erros do Geladinho"
  width={960}
  height={1285}
  loading="lazy"
  className="bonus-cover"
/>></div><span className="eyebrow mt-5">Plano Completo</span><h3 className="mt-3 text-xl">Guia dos 4 Erros do Geladinho</h3><p className="mt-3">Conheça os erros que fazem o geladinho cristalizar e aprenda como evitá-los.</p></article>
        <article className="bonus-card"><img src={calculatorCover.url} alt="Bônus 2 — Calculadora de Precificação" width={960} height={1285} loading="lazy" className="bonus-cover" /><span className="eyebrow mt-5">Plano Completo</span><h3 className="mt-3 text-xl">Bônus 2 — Calculadora de Precificação</h3></article>
        <article className="bonus-card"><img src={baseCover.url} alt="Capa original da Base Italiana" width={960} height={1285} loading="lazy" className="bonus-cover" /><span className="eyebrow mt-5">Incluída nos dois planos</span><h3 className="mt-3 text-xl">Base Italiana</h3><p className="mt-3">Aprenda a preparar uma base cremosa para fazer geladinhos macios e sem pedra de gelo.</p></article>
      </div>{active && <div className="mt-12 border-t border-creme/20 pt-10"><h3 className="text-center text-2xl text-creme">Brindes de Fim de Ano</h3><p className="mt-3 text-center">Disponíveis no plano Completo até 31/12.</p><div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-5">{[[bonusPanetones.url, "Panetone Gourmet"], [bonusSobremesas.url, "Sobremesas Festivas"]].map(([src, name]) => <div key={name}><img src={src} alt={name} width={512} height={512} loading="lazy" className="w-full rounded-2xl object-contain" /><p className="mt-3 text-center font-semibold">{name}</p></div>)}</div></div>}</Container></section>
      <section className="section-band bg-creme"><Container className="reveal"><h2 className="section-title">Esse curso é pra você?</h2><div className="mt-9 grid gap-8 md:grid-cols-2"><div><h3 className="text-xl">É pra você se:</h3><ul className="mt-5 space-y-4">{["Quer aprender a fazer geladinho gourmet cremoso em casa.", "Quer começar a vender, mesmo sem experiência.", "Quer uma renda extra vendendo de casa.", "Quer um passo a passo simples, sem ingredientes difíceis."].map((text) => <CheckItem key={text}>{text}</CheckItem>)}</ul></div><div><h3 className="text-xl">Não é pra você se:</h3><ul className="mt-5 space-y-4">{["Espera resultado sem fazer as receitas.", "Procura um curso avançado de confeitaria profissional.", "Espera garantia de ganhos."].map((text) => <li key={text} className="flex gap-3"><X className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" /><span>{text}</span></li>)}</ul></div></div></Container></section>
      <section className="section-band bg-rosa"><Container className="reveal grid items-center gap-8 md:grid-cols-2"><Portrait /><div><h2 className="text-3xl sm:text-4xl">Quem está por trás</h2><p className="mt-6 text-lg">{CONFIG.bio}</p></div></Container></section>
      <section id="planos" ref={offerRef} className="section-band scroll-mt-20 bg-creme"><Container><h2 className="section-title">Escolha o seu plano</h2><div className="mx-auto mt-10 grid max-w-5xl items-start gap-6 md:grid-cols-2">
        <article className="order-2 rounded-3xl border border-border bg-surface p-6 shadow-card md:order-1 sm:p-8"><h3 className="text-2xl">Básico</h3><img src={basico.url} alt="Produto Básico: mais de 150 receitas de Geladinhos Gourmet" width={960} height={1285} loading="lazy" className="plan-mockup" />{CONFIG.basic.crossedPrice && <s className="text-caramelo">{CONFIG.basic.crossedPrice}</s>}<p className="mt-4 text-5xl font-extrabold text-chocolate">{formatBRL(CONFIG.basic.price)}</p><p className="mt-2">pagamento único</p><ul className="my-7 space-y-4">{["Mais de 150 receitas de geladinhos gourmet.", "Base Italiana (5 sabores).", "Tabela de custo e preço.", "Acesso imediato e vitalício.", "Entrega por e-mail."].map((text) => <CheckItem key={text}>{text}</CheckItem>)}</ul><CheckoutButton plan="basic">Quero o Básico<ArrowRight /></CheckoutButton></article>
        <article className="order-1 relative rounded-3xl border-2 border-cta bg-chocolate p-6 text-creme shadow-forte md:order-2 sm:p-8"><span className="eyebrow absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">MAIS ESCOLHIDO</span><h3 className="mt-2 text-3xl text-creme">Completo</h3><img src={completo.url} alt="Produto Completo: receitas, videoaulas e materiais incluídos" width={867} height={1300} loading="lazy" className="plan-mockup" />{CONFIG.complete.crossedPrice && <s className="text-caramelo">{CONFIG.complete.crossedPrice}</s>}<p className="mt-4 text-5xl font-extrabold">{formatBRL(CONFIG.complete.price)}</p><p className="mt-2">pagamento único</p><p className="mt-6 font-semibold">Tudo do plano Básico, mais:</p><ul className="my-6 space-y-4">{["Videoaulas passo a passo.", "Guia dos 4 Erros do Geladinho.", "Bônus 2 — Calculadora de Precificação.", "Calculadora de Precificação.", ...(active ? ["Brindes de Fim de Ano: Panetone Gourmet e Sobremesas Festivas, somente até 31/12."] : []), "Entrega por e-mail e WhatsApp."].map((text) => <CheckItem key={text}>{text}</CheckItem>)}</ul><CheckoutButton plan="complete" className="shadow-forte">Quero o plano Completo<ArrowRight /></CheckoutButton></article>
      </div></Container></section>
      <section className="section-band bg-rosa"><Container className="reveal max-w-2xl text-center"><div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-caramelo text-3xl font-extrabold text-chocolate">{CONFIG.guaranteeDays} dias</div><h2 className="mt-6 text-3xl">Garantia de {CONFIG.guaranteeDays} dias</h2><p className="mt-5">Se por qualquer motivo você não gostar, peça o reembolso em até {CONFIG.guaranteeDays} dias após a compra e devolvemos todo o valor, sem burocracia.</p></Container></section>
      <section className="section-band bg-creme"><Container className="reveal max-w-3xl"><h2 className="section-title">Perguntas frequentes</h2><div className="mt-8 space-y-3">{faqs.map(([q, a]) => <details key={q} className="group rounded-2xl border border-border bg-surface px-5 py-4"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="h-5 w-5 shrink-0 text-cta transition-transform group-open:rotate-180" /></summary><p className="mt-3">{a}</p></details>)}</div></Container></section>
      <section className="section-band bg-chocolate text-creme"><Container className="max-w-3xl text-center"><h2 className="text-3xl text-creme sm:text-4xl">Comece hoje a fazer geladinho gourmet cremoso</h2><PlanButton className="mt-7" /></Container></section>
    </main>
    <footer className="border-t border-creme/20 bg-chocolate py-10 pb-28 text-creme md:pb-10"><Container className="space-y-5 text-center text-sm"><img src={logo.url} alt={CONFIG.brand} width={1672} height={941} loading="lazy" className="mx-auto h-16 w-56 rounded-xl object-cover" /><p><a href={`mailto:${CONFIG.contact}`} className="break-all underline">{CONFIG.contact}</a></p><p className="flex flex-wrap justify-center gap-6"><Link to="/termos" className="underline">Termos de uso</Link><Link to="/privacidade" className="underline">Política de privacidade</Link></p><div className="mx-auto max-w-3xl space-y-2 text-creme/80"><p>Este produto não garante ganhos. Os resultados variam conforme esforço, localização, preço e demanda.</p><p>Este site não é afiliado ao Facebook, Instagram ou Meta.</p><p>A venda de alimentos deve seguir as normas da vigilância sanitária local.</p><p>Conteúdo de geladinhos alcoólicos exclusivo para maiores de 18 anos.</p></div><p>© 2026 {CONFIG.brand}. Todos os direitos reservados.</p></Container></footer>
    <Dialog open={zoom !== null} onOpenChange={(open) => { if (!open) setZoom(null); }}><DialogContent className="max-w-5xl border-0 bg-creme p-4"><DialogTitle className="sr-only">Página ampliada</DialogTitle><DialogDescription className="sr-only">Exemplo original do material</DialogDescription>{zoomed && <img src={zoomed[0]} alt={zoomed[1]} className="mx-auto max-h-[85dvh] w-auto max-w-full rounded-xl object-contain" />}</DialogContent></Dialog>
    <Dialog open={exitOpen} onOpenChange={setExitOpen}><DialogContent className="rounded-3xl bg-creme p-8 text-center"><DialogTitle className="text-2xl">Antes de ir embora: você tem {CONFIG.guaranteeDays} dias de garantia.</DialogTitle><DialogDescription className="sr-only">Garantia de reembolso</DialogDescription><PlanButton onClick={() => setExitOpen(false)} className="mt-4 sm:w-full" /></DialogContent></Dialog>
    <div aria-hidden={!(pastHero && !offerVisible)} inert={!(pastHero && !offerVisible)} className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-creme p-3 transition-transform md:hidden ${pastHero && !offerVisible ? "translate-y-0" : "translate-y-full"}`}><PlanButton className="min-h-11 py-3 text-base" /></div>
  </div>;
}
