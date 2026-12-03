import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, BookOpen, Calculator, Check, ChevronDown, IceCreamBowl, Infinity as InfinityIcon, Leaf, Lock, Mail, MessageCircle, MilkOff, Play, ShieldCheck, Sparkles, TriangleAlert, Wine, X, Youtube } from "lucide-react";
import { CheckoutButton } from "@/components/Checkout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { MediaCarousel } from "@/components/MediaCarousel";
import { PainCarousel } from "@/components/PainCarousel";
import { usePromotion } from "@/components/Promotion";
import { CONFIG, formatBRL } from "@/lib/sales-offer";
import logo from "@/assets/logo-gg.png.asset.json";
import completo from "@/assets/completo.webp.asset.json";
import livia from "@/assets/livia.webp.asset.json";
import calculatorCover from "@/assets/calculadora-capa.webp.asset.json";
import baseCover from "@/assets/base-italiana.webp.asset.json";
import guia4Erros from "@/assets/guia-4-erros.webp.asset.json";
import guiaPrimeiraVenda from "@/assets/guia-primeira-venda.webp.asset.json";
import kitFimDeAno from "@/assets/kit-fim-de-ano.webp.asset.json";
import r1 from "@/assets/receita-cheesecake.webp.asset.json";
import r2 from "@/assets/receita-creme-brulee.webp.asset.json";
import r3 from "@/assets/receita-mousse-maracuja.webp.asset.json";
import r4 from "@/assets/receita-pistache.webp.asset.json";
import r5 from "@/assets/receita-morango.webp.asset.json";
import r6 from "@/assets/receita-banoffee.webp.asset.json";
import r7 from "@/assets/receita-bombom-avela.webp.asset.json";
import r8 from "@/assets/receita-pistache-chocolate-branco.webp.asset.json";
import r9 from "@/assets/receita-coco-abacaxi.webp.asset.json";
import r10 from "@/assets/receita-pacoca-nutella.webp.asset.json";
import r11 from "@/assets/receita-red-velvet.webp.asset.json";
import r12 from "@/assets/receita-churros.webp.asset.json";
import producaoMaracuja from "@/assets/producao-maracuja.webp.asset.json";
import producaoFrutas from "@/assets/producao-frutas-vermelhas.webp.asset.json";
import producaoPistache from "@/assets/producao-pistache-creme-brulee.webp.asset.json";

const TITLE = "Geladinhos Gourmet | +150 receitas de geladinho cremoso";
const DESC = "Mais de 150 receitas para fazer e vender geladinhos gourmet. No Completo: Base Italiana, videoaulas, 4 bônus, brinde e garantia de 7 dias.";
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

const recipes = [
  [r1.url, "Receita de Cheesecake de Frutas Vermelhas"],
  [r2.url, "Receita de Crème Brûlée"],
  [r3.url, "Receita de Mousse de Maracujá Gourmet"],
  [r4.url, "Receita de Pistache Cremoso"],
  [r5.url, "Receita de Morango Cremoso"],
  [r6.url, "Receita de Banoffee Cremosa"],
  [r7.url, "Receita de Bombom Crocante de Avelã"],
  [r8.url, "Receita de Pistache com Chocolate Branco"],
  [r9.url, "Receita de Coco com Abacaxi Trufado"],
  [r10.url, "Receita de Paçoca com Nutella"],
  [r11.url, "Receita de Red Velvet Trufado"],
  [r12.url, "Receita de Churros Cremoso"],
] as const;
const production = [
  [producaoMaracuja.url, "Geladinhos de maracujá ao lado dos ingredientes e utensílios de preparo"],
  [producaoFrutas.url, "Geladinhos de cheesecake de frutas vermelhas com a página da receita"],
  [producaoPistache.url, "Geladinhos de pistache e crème brûlée com as páginas das receitas"],
] as const;
const receiveItems = [
  { icon: BookOpen, title: "+150 receitas variadas", text: "Um cardápio enorme pra sempre ter novidade." },
  { icon: IceCreamBowl, title: "Sabores gourmet", text: "Morango cremoso, mousse de maracujá, pistache, cheesecake e crème brûlée." },
  { icon: Leaf, title: "Linha fitness", text: "Opções com pegada mais leve." },
  { icon: MilkOff, title: "Receitas sem leite", text: "Mais uma escolha pra quem evita leite." },
  { icon: Wine, title: "Alcoólicos (+18)", text: "Sabores para festas e público adulto." },
  { icon: Play, title: "Mais de 1 hora de videoaulas", text: "O preparo passo a passo." },
  { icon: Sparkles, title: "Renda extra do zero", text: "Comece a vender, saiba o custo de cada geladinho e quanto cobrar." },
  { icon: InfinityIcon, title: "Acesso vitalício", text: "Pagou uma vez, consulta quando quiser.", gold: true },
];
const bonuses = [
  { image: guia4Erros.url, label: "Bônus 1", title: "Guia dos 4 Erros", text: "Evite falhas na textura e no preparo.", value: "R$ 17,00" },
  { image: calculatorCover.url, label: "Bônus 2", title: "Calculadora de Precificação", text: "Calcule custos e preços com mais clareza.", value: "R$ 27,00", calculator: true },
  { image: guiaPrimeiraVenda.url, label: "Bônus 3", title: "Guia Primeira Venda", text: "Do primeiro geladinho ao primeiro cliente.", value: "R$ 19,00" },
  { image: baseCover.url, label: "Bônus 4", title: "Base Italiana (5 sabores)", text: "Cinco sabores para variar sua base cremosa.", value: "R$ 22,90" },
  { image: kitFimDeAno.url, label: "Brinde", title: "Kit Fim de Ano", text: "Panetones Gourmet + Sobremesas Festivas.", value: "R$ 30,00" },
];

function Container({ children, className = "" }: { children: ReactNode; className?: string }) { return <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>; }
function CheckItem({ children, dark = false }: { children: ReactNode; dark?: boolean }) { return <li className="flex items-start gap-3"><Check className={`mt-1 h-5 w-5 shrink-0 ${dark ? "text-success" : "text-cta"}`} aria-hidden /><span>{children}</span></li>; }
function PlanButton({ children = "Quero começar agora", className = "", onClick }: { children?: ReactNode; className?: string; onClick?: () => void }) {
  return <Button asChild className={`pulse-button h-auto min-h-14 w-full whitespace-normal rounded-2xl bg-cta px-6 py-4 text-lg font-bold text-primary-foreground shadow-soft hover:bg-cta-hover sm:w-auto ${className}`}><a href="#planos" onClick={onClick}>{children}<ArrowRight aria-hidden /></a></Button>;
}
function Portrait() { return <img src={livia.url} alt="Lívia Gourmet na cozinha, segurando um geladinho de frutas vermelhas" width={960} height={1200} loading="lazy" decoding="async" className="mx-auto w-full max-w-sm rounded-3xl object-contain shadow-card" />; }

function Index() {
  const { active, date } = usePromotion();
  const heroRef = useRef<HTMLElement>(null), offerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false), [offerVisible, setOfferVisible] = useState(false);
  const [upsellOpen, setUpsellOpen] = useState(false);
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
    return () => observer.disconnect();
  }, []);
  const faqs = [
    ["Preciso de liga neutra ou ingredientes difíceis?", "As receitas usam ingredientes de mercado. Onde a liga neutra é indicada, há uma alternativa caseira."],
    ["Preciso de equipamento especial?", "Liquidificador, panela, saquinhos e freezer já resolvem para começar."],
    ["Posso fazer só pra mim, sem vender?", "Pode. As receitas servem pra quem quer só fazer em casa e pra quem quer começar a vender."],
    ["Como recebo o acesso?", "Logo após a confirmação do pagamento, por e-mail. No plano Completo, também por WhatsApp."],
    ["Qual a diferença entre o Básico e o Completo?", "O Básico traz as mais de 150 receitas e a tabela de custo e preço. O Completo adiciona Base Italiana, videoaulas, receitas fitness, sem leite e alcoólicas (+18), 4 bônus, Kit Fim de Ano e entrega por WhatsApp."],
    ["O acesso é vitalício?", "Sim, pagamento único e acesso vitalício."],
    ["E se eu não gostar?", `Você tem ${CONFIG.guaranteeDays} dias de garantia. Peça o reembolso pela plataforma de pagamento.`],
    ["A calculadora é gratuita?", "A versão de teste é limitada. O acesso completo vem no plano Completo."],
    ["Preciso de alguma autorização para vender?", "A venda de alimentos segue as regras da vigilância sanitária da sua cidade. Confira as exigências locais antes de vender."],
  ];
  return <div className="gourmet-page">
    {active && <div className="promo-bar" role="status">
      <svg viewBox="0 0 390 46" preserveAspectRatio="none" className="promo-drips" aria-hidden><path d="M0 0H390V7Q360 12 340 7Q332 25 325 23Q317 22 320 7Q260 12 220 7Q212 19 205 18Q197 17 201 7Q130 12 86 7Q80 27 72 25Q64 23 68 7Q30 11 0 7Z" /></svg>
      <TriangleAlert className="relative z-10 h-4 w-4 shrink-0" aria-hidden /><span className="relative z-10">OFERTA VÁLIDA SOMENTE HOJE – {date}</span>
    </div>}
    <main>
      <section ref={heroRef} className={`gourmet-hero relative overflow-hidden bg-creme ${active ? "has-promo" : ""}`}>
        <Container className="max-w-4xl text-center">
          <h1 className="hero-title pulse-headline">
            <span className="text-cta">+150 Receitas</span>
            <span className="hero-line-long">de Geladinho Gourmet Cremoso</span>
            <span className="text-cta">para Vender de Casa</span>
            <span className="bonus-shine">+ Bônus</span>
          </h1>
          <p className="hero-subtitle mx-auto max-w-2xl">Aprenda a fazer, precificar e vender, mesmo começando do zero.</p>
          <img src={completo.url} alt="Coleção completa com mais de 150 receitas, videoaulas, guias e calculadora" width={867} height={1300} loading="eager" fetchPriority="high" decoding="async" className="hero-mockup mx-auto object-contain" />
          <PlanButton className="mt-3 sm:w-full sm:max-w-lg">QUERO COMEÇAR AGORA</PlanButton>
          <p className="mt-2 text-sm">Bônus e videoaulas no plano Completo</p>
          <ul className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cta" />Acesso imediato e vitalício.</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-cta" />Entrega por e-mail.</li>
            <li className="flex items-center gap-2"><Lock className="h-4 w-4 text-cta" />Garantia de {CONFIG.guaranteeDays} dias.</li>
          </ul>
        </Container>
      </section>

      <section className="section-band bg-rosa"><Container className="reveal"><h2 className="section-title">Seu geladinho tem algum desses problemas?</h2><p className="section-subtitle">Aqui você aprende a resolver cada um deles.</p><PainCarousel /><div className="mt-7 text-center"><PlanButton>Quero resolver isso</PlanButton></div></Container></section>

      <section className="section-band bg-creme"><Container className="reveal max-w-4xl"><h2 className="section-title">Como funciona</h2><ol className="mt-9 grid gap-6 md:grid-cols-3">{[
        ["Aprenda a base cremosa", "Siga as medidas e o passo a passo. No Completo, você também aprende a Base Italiana."],
        ["Faça os sabores", "Mais de 150 receitas, de morango e maracujá a pistache e cheesecake."],
        ["Calcule e venda", "Descubra o custo de cada geladinho e siga o caminho para as primeiras vendas."],
      ].map(([title, text], i) => <li key={title} className="rounded-3xl border border-border bg-surface p-6 shadow-card"><span className="text-4xl font-extrabold text-cta">0{i + 1}</span><h3 className="mt-3 text-xl">{title}</h3><p className="mt-2">{text}</p></li>)}</ol></Container></section>

      <section className="section-band overflow-hidden bg-surface"><Container className="reveal"><h2 className="section-title">Sabores que você vai aprender</h2><p className="section-subtitle">Receitas variadas, com ingredientes e modo de preparo em linguagem simples.</p></Container><MediaCarousel images={recipes} label="Receitas do material" width={640} height={856} /><Container><h3 className="mt-10 text-center text-2xl">Na produção</h3><div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">{production.map(([src, alt]) => <img key={src} src={src} alt={alt} width={720} height={960} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl border border-border object-cover shadow-card" />)}</div><p className="mt-3 text-center text-sm text-muted-foreground">Imagens ilustrativas. A aparência do produto final pode variar.</p></Container></section>

      <section className="section-band bg-chocolate text-creme"><Container className="reveal"><h2 className="section-title text-creme">Veja tudo que você vai receber</h2><p className="section-subtitle text-creme/85">Aprenda a fazer e a vender seus geladinhos, mesmo começando do zero. Tudo no seu WhatsApp e e-mail, no plano Completo.</p><div className="mt-9 grid gap-4 md:grid-cols-2">{receiveItems.map((item) => <article key={item.title} className={`rounded-3xl p-5 text-chocolate shadow-card ${item.gold ? "bg-gold/25 ring-2 ring-gold" : "bg-surface"}`}><item.icon className={`h-7 w-7 ${item.gold ? "text-gold" : "text-cta"}`} aria-hidden /><h3 className="mt-3 text-lg">{item.title}</h3><p className="mt-1">{item.text}</p></article>)}</div><div className="mt-7 rounded-3xl bg-creme p-6 text-chocolate shadow-forte"><h3 className="text-center text-xl text-cta">DE PRESENTE · 4 BÔNUS + BRINDE</h3><ul className="mx-auto mt-5 grid max-w-3xl gap-3 sm:grid-cols-2">{["Guia dos 4 Erros do Geladinho", "Calculadora de Precificação", "Guia Primeira Venda", "Base Italiana (5 sabores)", "Kit Fim de Ano (Panetones Gourmet + Sobremesas Festivas)"].map((text) => <CheckItem key={text}>{text}</CheckItem>)}</ul></div><div className="mt-7 text-center"><PlanButton>QUERO RECEBER A COLEÇÃO</PlanButton></div></Container></section>

      <section className="section-band bg-rosa"><Container className="reveal"><h2 className="section-title">No plano Completo você recebe totalmente grátis:</h2><p className="section-subtitle font-bold text-cta">R$ 115,90 em bônus + brinde</p><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{bonuses.map((bonus) => <article key={bonus.title} className="bonus-card flex flex-col border border-border shadow-card"><img src={bonus.image} alt={`Capa de ${bonus.title}`} width={640} height={856} loading="lazy" decoding="async" className="bonus-cover aspect-[640/856]" /><span className="eyebrow mt-5 self-start">{bonus.label}</span><h3 className="mt-3 text-xl">{bonus.title}</h3><p className="mt-2 flex-1">{bonus.text}</p><p className="mt-4"><s className="text-muted-foreground">{bonus.value}</s><strong className="ml-3 text-success">GRÁTIS HOJE</strong></p>{bonus.calculator && <Button asChild variant="outline" className="mt-4 h-auto min-h-12 whitespace-normal rounded-xl border-chocolate text-chocolate"><a href={CONFIG.calculator} target="_blank" rel="noopener noreferrer">Experimentar calculadora grátis<ArrowRight /></a></Button>}</article>)}</div><div className="mt-8 text-center"><PlanButton>QUERO MEUS BÔNUS AGORA</PlanButton></div></Container></section>

      <section className="section-band bg-creme"><Container className="reveal"><h2 className="section-title">Esse material é pra você?</h2><div className="mt-9 grid gap-8 md:grid-cols-2"><div className="rounded-3xl bg-surface p-6 shadow-card"><h3 className="text-xl">É pra você se:</h3><ul className="mt-5 space-y-4">{["Quer aprender a fazer geladinho gourmet cremoso em casa.", "Quer começar a vender, mesmo sem experiência.", "Quer uma renda extra vendendo de casa.", "Quer um passo a passo simples, sem ingredientes difíceis."].map((text) => <CheckItem key={text}>{text}</CheckItem>)}</ul></div><div className="rounded-3xl bg-surface p-6 shadow-card"><h3 className="text-xl">Não é pra você se:</h3><ul className="mt-5 space-y-4">{["Espera resultado sem fazer as receitas.", "Procura um curso avançado de confeitaria profissional.", "Espera garantia de ganhos."].map((text) => <li key={text} className="flex gap-3"><X className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" /><span>{text}</span></li>)}</ul></div></div></Container></section>

      <section className="section-band bg-rosa"><Container className="reveal grid items-center gap-8 md:grid-cols-2"><Portrait /><div><span className="eyebrow">Prazer, Lívia!</span><h2 className="mt-4 text-3xl sm:text-4xl">Quem vai acompanhar você</h2><div className="mt-5 space-y-4 text-lg"><p>Oi, pessoal! Eu sou a Lívia Gourmet! ❤️</p><p>Sou confeiteira e apaixonada pelo mundo das sobremesas. Trabalho com a produção de geladinhos gourmet e outras delícias, transformando receitas em produtos que encantam e fazem sucesso!</p><p>Vou estar com você nessa jornada, compartilhando receitas, dicas e todo o meu conhecimento para ajudar você a preparar delícias em casa e dar os primeiros passos nas suas próprias vendas.</p><p>Vai ser um prazer fazer parte dessa jornada com você! 🍓</p></div></div></Container></section>

      <section id="planos" ref={offerRef} className="section-band scroll-mt-20 bg-creme"><Container><h2 className="section-title">Escolha a sua opção</h2><div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 md:grid-cols-2">
        <article className="order-2 rounded-3xl border-2 border-chocolate/20 bg-surface p-6 shadow-card md:order-1 sm:p-8"><span className="eyebrow">BÁSICO</span><h3 className="mt-4 text-3xl">O essencial para começar</h3><ul className="my-7 space-y-4"><CheckItem>+150 receitas</CheckItem><CheckItem>Tabela de custo e preço</CheckItem><CheckItem>Acesso imediato e vitalício</CheckItem><li className="flex items-center gap-3"><Mail className="h-5 w-5 text-cta" />Receba no e-mail</li></ul><p className="text-muted-foreground">De <s>{CONFIG.basic.crossedPrice}</s> por</p><p className="mt-1 text-5xl font-extrabold text-chocolate">{formatBRL(CONFIG.basic.price)}</p><p className="mt-1">pagamento único</p><Button type="button" variant="outline" onClick={() => setUpsellOpen(true)} className="mt-6 h-auto min-h-14 w-full rounded-2xl border-2 border-cta px-5 text-lg font-bold text-cta hover:bg-rosa">QUERO O BÁSICO</Button><a href="#plano-completo" className="mt-4 flex min-h-11 items-center justify-center font-semibold text-chocolate underline underline-offset-4">Veja a oferta completa →</a></article>

        <article id="plano-completo" className="order-1 scroll-mt-24 overflow-hidden rounded-3xl border-4 border-chocolate bg-surface shadow-forte md:order-2"><div className="relative bg-chocolate px-6 pb-6 pt-9 text-center text-creme"><span className="eyebrow absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">RECOMENDADO</span><h3 className="text-3xl text-creme">COMPLETO</h3><p className="mt-2 font-semibold">Tudo do Básico + 4 bônus + brinde</p></div><div className="p-6 sm:p-8"><ul className="space-y-3"><CheckItem>+150 receitas</CheckItem><CheckItem>Receitas fitness, sem leite e alcoólicas (+18)</CheckItem><CheckItem>Tabela de custo e preço</CheckItem><CheckItem>Acesso imediato e vitalício</CheckItem>{[["Guia dos 4 Erros", "R$ 17,00"], ["Calculadora", "R$ 27,00"], ["Guia Primeira Venda", "R$ 19,00"], ["Base Italiana", "R$ 22,90"]].map(([name, value]) => <li key={name} className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-success" /><span><strong>BÔNUS</strong> {name} <s className="text-muted-foreground">({value})</s></span></li>)}<li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-success" /><span><strong>BRINDE</strong> Kit Fim de Ano <s className="text-muted-foreground">(R$ 30,00)</s></span></li><li className="flex items-center gap-3"><Youtube className="h-5 w-5 text-cta" />Videoaulas passo a passo</li><li className="flex items-center gap-3"><Mail className="h-5 w-5 text-cta" />Receba no e-mail</li><li className="flex items-center gap-3"><MessageCircle className="h-5 w-5 text-success" />Receba no WhatsApp</li></ul><p className="mt-6 inline-flex rounded-full bg-success/10 px-4 py-2 text-sm font-bold text-success">Você economiza R$ 160,00</p><p className="mt-4 text-muted-foreground">De <s>{CONFIG.complete.crossedPrice}</s> por</p><p className="mt-1 text-5xl font-extrabold text-chocolate">{formatBRL(CONFIG.complete.price)}</p><p className="mt-1">pagamento único</p><CheckoutButton plan="complete" variant="success" className="mt-6">QUERO O COMPLETO<ArrowRight /></CheckoutButton><p className="mt-3 text-center text-sm font-semibold">Kit Fim de Ano de brinde no Completo</p></div></article>
      </div></Container></section>

      <section className="section-band bg-rosa"><Container className="reveal max-w-3xl"><div className="rounded-3xl border-2 border-chocolate bg-surface p-7 text-center shadow-card"><ShieldCheck className="mx-auto h-14 w-14 text-success" aria-hidden /><h2 className="mt-4 text-3xl">Compra com garantia de {CONFIG.guaranteeDays} dias</h2><p className="mt-4">Se o material não for o que você esperava, peça o reembolso em até {CONFIG.guaranteeDays} dias após a compra, pela plataforma de pagamento. Devolvemos o valor pago.</p></div></Container></section>

      <section className="section-band bg-creme"><Container className="reveal max-w-3xl"><h2 className="section-title">Perguntas frequentes</h2><div className="mt-8 space-y-3">{faqs.map(([q, a]) => <details key={q} className="group rounded-2xl border border-border bg-surface px-5 py-4"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="h-5 w-5 shrink-0 text-cta transition-transform group-open:rotate-180" /></summary><p className="mt-3">{a}</p></details>)}</div></Container></section>

      <section className="section-band bg-chocolate text-creme"><Container className="max-w-3xl text-center"><h2 className="text-3xl text-creme sm:text-4xl">Comece hoje a fazer geladinho gourmet cremoso</h2><p className="mt-4">Escolha seu plano e receba o material no seu e-mail.</p><PlanButton className="mt-7">QUERO COMEÇAR AGORA</PlanButton></Container></section>
    </main>

    <footer className="border-t border-creme/20 bg-chocolate py-10 pb-28 text-creme md:pb-10"><Container className="space-y-5 text-center text-sm"><img src={logo.url} alt={CONFIG.brand} width={1672} height={941} loading="lazy" className="mx-auto h-16 w-56 rounded-xl object-cover" /><p><a href={`mailto:${CONFIG.contact}`} className="break-all underline">{CONFIG.contact}</a></p><p className="flex flex-wrap justify-center gap-6"><Link to="/termos" className="underline">Termos de uso</Link><Link to="/privacidade" className="underline">Política de privacidade</Link></p><div className="mx-auto max-w-3xl space-y-2 text-creme/80"><p>Este produto não garante ganhos. Os resultados variam conforme esforço, localização, preço e demanda.</p><p>Este site não é afiliado ao Facebook, Instagram ou Meta.</p><p>A venda de alimentos deve seguir as normas da vigilância sanitária local.</p><p>Conteúdo de geladinhos alcoólicos exclusivo para maiores de 18 anos.</p></div><p>© 2026 {CONFIG.brand}. Todos os direitos reservados.</p></Container></footer>

    <Dialog open={upsellOpen} onOpenChange={setUpsellOpen}><DialogContent className="upsell-content max-h-[92dvh] gap-0 overflow-y-auto rounded-3xl border-0 bg-creme p-0 text-chocolate shadow-forte"><div className="upsell-header relative overflow-hidden bg-chocolate px-7 pb-7 pt-9 text-center text-creme"><svg viewBox="0 0 400 30" preserveAspectRatio="none" className="upsell-drip" aria-hidden><path d="M0 0H400V7Q360 13 330 7Q324 28 315 26Q306 24 310 7Q245 13 205 7Q198 22 190 20Q181 19 185 7Q100 13 65 7Q59 25 51 23Q43 21 47 7Q20 11 0 7Z" /></svg><DialogTitle className="relative z-10 text-2xl leading-tight text-creme">ESPERE! 🍫<span className="mt-2 block">Leve o plano COMPLETO por só R$ 4,90 a mais</span></DialogTitle></div><DialogDescription className="sr-only">Oferta do plano Completo por R$ 14,90 ao escolher o Básico</DialogDescription><div className="p-6 text-center"><ul className="space-y-3 text-left">{["Videoaulas", "Receitas fit, sem leite e alcoólicas (+18)", "4 bônus + Kit Fim de Ano", "E-mail e WhatsApp"].map((text) => <CheckItem key={text} dark>{text}</CheckItem>)}</ul><p className="mt-5 text-lg text-muted-foreground"><s>{CONFIG.completePopup.crossedPrice}</s></p><p className="text-5xl font-extrabold text-cta">{formatBRL(CONFIG.completePopup.price)}</p><CheckoutButton plan="completePopup" variant="success" className="mt-5">SIM, QUERO O COMPLETO<ArrowRight /></CheckoutButton><CheckoutButton plan="basic" variant="link" className="mt-2">Não, quero continuar só com o Básico</CheckoutButton></div></DialogContent></Dialog>

    <div aria-hidden={!(pastHero && !offerVisible)} inert={!(pastHero && !offerVisible)} className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-creme p-3 transition-transform md:hidden ${pastHero && !offerVisible ? "translate-y-0" : "translate-y-full"}`}><PlanButton className="min-h-11 py-3 text-base">QUERO COMEÇAR AGORA</PlanButton></div>
  </div>;
}
