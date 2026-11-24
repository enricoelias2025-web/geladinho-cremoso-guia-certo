import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check, X, ChevronDown, Wallet, Gem, Timer, ShieldCheck, ShoppingCart, Mail, Download } from "lucide-react";
import { CheckoutButton } from "@/components/Checkout";
import logo from "@/assets/logo.png.asset.json";
import img1 from "@/assets/img1.png.asset.json";
import img2 from "@/assets/img2.png.asset.json";
import img3 from "@/assets/img3.png.asset.json";
import img4 from "@/assets/img4.png.asset.json";
import img5 from "@/assets/img5.png.asset.json";
import bonusSobremesas from "@/assets/bonus-sobremesas-festivas.png.asset.json";
import bonusPanetones from "@/assets/bonus-panetones-gourmet.png.asset.json";

const TITLE = "Geladinho Cremoso do Zero | Guia Certo";
const DESC = "E-book com 40 receitas de geladinho gourmet, custo por unidade e preço de venda sugerido. Acesso imediato.";
const OG_IMAGE = "https://id-preview--263683d9-d40d-448c-bc2d-253a277b1300.lovable.app" + img1.url;
const CTA = "QUERO O GELADINHO CREMOSO DO ZERO";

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

const Img = ({ src, alt, eager = false, className = "" }: { src: string; alt: string; eager?: boolean; className?: string }) => (
  <img
    src={src}
    alt={alt}
    width={1024}
    height={1536}
    loading={eager ? "eager" : "lazy"}
    fetchPriority={eager ? "high" : "auto"}
    decoding={eager ? "sync" : "async"}
    className={`w-full rounded-3xl object-cover shadow-card ${className}`}
  />
);

const bonuses = [
  {
    title: "Bônus 1 — Sobremesas Festivas",
    description: "Receitas de sobremesas geladas para as festas de fim de ano.",
    image: bonusSobremesas.url,
    alt: "Taças de sobremesa festiva com creme, frutas vermelhas, mirtilos e biscoitos em formato de estrela",
    width: 1136,
    height: 1408,
  },
  {
    title: "Bônus 2 — Panetones Gourmet",
    description: "Receitas de panetones recheados para as encomendas de fim de ano.",
    image: bonusPanetones.url,
    alt: "Panetone gourmet com gotas de chocolate e uma fatia recheada com creme de chocolate",
    width: 1024,
    height: 1536,
  },
];

const faqs = [
  ["O que vou receber?", "Um e-book em PDF com 40 receitas de geladinho gourmet, a tabela de custo e preço de venda e 2 bônus."],
  ["Como recebo o material?", "Por e-mail, logo após a confirmação do pagamento."],
  ["Preciso de equipamentos especiais?", "Não. Você usa utensílios comuns de cozinha, geladeira ou freezer e saquinhos próprios para geladinho."],
  ["Funciona no celular?", "Sim. O PDF abre no celular, no tablet e no computador."],
  ["Posso vender os geladinhos?", "Sim, as receitas podem ser usadas para consumo próprio e para venda. Se for vender, confira as regras de vigilância sanitária da sua cidade."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia. É só pedir o reembolso pela plataforma de pagamento."],
];

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const offerRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [offerVisible, setOfferVisible] = useState(false);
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
          fbq("track", "ViewContent", {
            content_name: "Geladinho Cremoso do Zero",
            content_type: "product",
            value: 9.9,
            currency: "BRL",
          });
        }
      }
    });
    ioH.observe(h); ioO.observe(o);
    return () => { ioH.disconnect(); ioO.disconnect(); };
  }, []);
  const showBar = pastHero && !offerVisible;

  return (
    <div className="text-foreground">
      <main>
        {/* 2 HERO */}
        <section ref={heroRef} className="bg-rosa pb-10 pt-5 sm:pt-6 lg:py-12">
          <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <Img src={img1.url} alt="Geladinhos cremosos de vários sabores em saquinhos, sobre uma tigela com gelo" eager className="order-2 aspect-[4/5] lg:order-1 lg:aspect-[3/4]" />
            <div className="order-1 lg:order-2">
              <span className="inline-block rounded-full bg-background px-4 py-1.5 text-sm font-semibold text-petroleo">E-book em PDF • Acesso imediato</span>
              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Geladinho Cremoso do Zero: 40 receitas com custo e preço de venda</h1>
              <p className="mt-4 text-lg">Aprenda a fazer geladinho gourmet cremoso em casa e saiba quanto cobrar por cada saquinho.</p>
              <ul className="mt-6 space-y-3">
                <CheckItem>40 receitas com ingredientes e modo de preparo</CheckItem>
                <CheckItem>Custo por unidade, rendimento e preço de venda sugerido</CheckItem>
                <CheckItem>A fórmula para refazer a conta com os seus preços</CheckItem>
                <CheckItem>2 bônus: Sobremesas Festivas e Panetones Gourmet</CheckItem>
              </ul>
              <div className="mt-7 rounded-2xl border border-border bg-background p-6 text-center shadow-card">
                <p className="text-5xl font-bold text-petroleo">R$ 9,90</p>
                <p className="mt-1 font-semibold">pagamento único</p>
                <p className="mt-1 text-sm text-muted-foreground">Acesso imediato por e-mail • Garantia de 7 dias</p>
                <CheckoutButton className="mt-5 sm:w-full" />
                <p className="mt-3 text-sm text-muted-foreground">Compra segura. Você recebe o PDF por e-mail logo após a confirmação do pagamento.</p>
              </div>
            </div>
          </Container>
        </section>

        {/* 3 POR QUE */}
        <section className="py-16">
          <Container>
            <h2 className="text-center text-3xl sm:text-4xl">Por que geladinho gourmet?</h2>
            <div className="mt-10 grid items-center gap-8 lg:grid-cols-[2fr_3fr]">
              <Img src={img2.url} alt="Mão segurando um geladinho de chocolate mordido, mostrando o recheio cremoso" className="aspect-square lg:aspect-[4/5]" />
              <div className="space-y-4">
                {[
                  [Wallet, "Dá para começar com pouco", "Você usa a geladeira, o freezer, o liquidificador e a panela da sua casa. Não precisa de equipamento industrial."],
                  [Gem, "Tem valor percebido", "O geladinho cremoso, com recheio e cobertura, costuma ser vendido por mais do que o geladinho comum de suco."],
                  [Timer, "Produção simples e rápida", "Você prepara, congela e tem o produto pronto para consumo no dia seguinte."],
                ].map(([Icon, t, d]) => {
                  const I = Icon as typeof Wallet;
                  return (
                    <div key={t as string} className="flex gap-4 rounded-2xl border border-border bg-background p-5 shadow-card">
                      <I className="h-8 w-8 shrink-0 text-coral" aria-hidden />
                      <div>
                        <h3 className="text-xl">{t as string}</h3>
                        <p className="mt-1">{d as string}</p>
                      </div>
                    </div>
                  );
                })}
                <p className="text-sm text-muted-foreground">Os resultados dependem da sua produção, do seu preço e das suas vendas. Este material não garante ganhos.</p>
              </div>
            </div>
          </Container>
        </section>

        {/* 4 O QUE RECEBE */}
        <section className="bg-creme py-16">
          <Container>
            <h2 className="text-center text-3xl sm:text-4xl">Veja o que tem dentro do material</h2>
            <div className="mt-10 space-y-10">
              {[
                [img3.url, "Geladinhos de vários sabores e cores lado a lado: morango, maracujá, chocolate, limão, coco e açaí", "40 receitas de geladinho gourmet", "Receitas de frutas, cremosos de leite, chocolates e recheados, passo a passo, para você escolher por onde começar."],
                [img4.url, "Ingredientes para geladinho sobre fundo rosa: leite, leite condensado, morangos, chocolate, cacau em pó e coco ralado", "Ingredientes e modo de preparo", "Cada receita traz a lista de ingredientes e o modo de preparo, em linguagem simples, mesmo para quem nunca fez geladinho."],
                [img5.url, "Caixa térmica de isopor cheia de geladinhos de vários sabores prontos para venda", "Custo, rendimento e preço de venda", "Uma tabela com o custo por unidade, o rendimento e o preço de venda sugerido, e a fórmula para você refazer a conta com os preços da sua cidade."],
              ].map(([src, alt, t, d]) => (
                <div key={t} className="grid items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-10">
                  <Img src={src!} alt={alt!} className="aspect-[4/3]" />
                  <div>
                    <h3 className="text-2xl">{t}</h3>
                    <p className="mt-2">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 5 EXEMPLO */}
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
            <div className="mt-8 flex justify-center"><CheckoutButton /></div>
          </Container>
        </section>

        {/* 6 BÔNUS */}
        <section className="bg-rosa py-16">
          <Container className="max-w-4xl">
            <h2 className="text-center text-3xl sm:text-4xl">Você ainda leva 2 bônus</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {bonuses.map((bonus) => (
                <div key={bonus.title} className="rounded-2xl border border-border bg-background p-5 shadow-card">
                  <img
                    src={bonus.image}
                    alt={bonus.alt}
                    width={bonus.width}
                    height={bonus.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                  <h3 className="mt-4 text-xl">{bonus.title}</h3>
                  <p className="mt-1">{bonus.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-center"><CheckoutButton /></div>
          </Container>
        </section>

        {/* 7 COMO RECEBO */}
        <section className="py-16">
          <Container>
            <h2 className="text-center text-3xl sm:text-4xl">Como recebo</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                [ShoppingCart, "1. Faça o pedido", "Clique no botão e finalize a compra na página segura."],
                [Mail, "2. Receba por e-mail", "Assim que o pagamento for confirmado, você recebe o acesso ao PDF no e-mail cadastrado."],
                [Download, "3. Baixe e guarde", "Abra no celular, tablet ou computador, quando quiser. Pagamento único, sem mensalidade."],
              ].map(([Icon, t, d]) => {
                const I = Icon as typeof Mail;
                return (
                  <li key={t as string} className="rounded-2xl border border-border bg-creme p-6">
                    <I className="h-8 w-8 text-coral" aria-hidden />
                    <h3 className="mt-3 text-xl">{t as string}</h3>
                    <p className="mt-1">{d as string}</p>
                  </li>
                );
              })}
            </ol>
          </Container>
        </section>

        {/* 8 PARA QUEM */}
        <section className="bg-creme py-16">
          <Container className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl">Para quem é este material</h2>
            <ul className="mt-6 space-y-3">
              <CheckItem>Para quem nunca fez geladinho gourmet e quer começar do jeito certo.</CheckItem>
              <CheckItem>Para quem já faz e quer calcular o preço de venda com mais segurança.</CheckItem>
              <CheckItem>Para quem quer fazer em casa, para a família e os amigos.</CheckItem>
            </ul>
            <h3 className="mt-10 text-2xl">Não é para quem:</h3>
            <ul className="mt-4 space-y-3">
              {["Espera aulas em vídeo. É um e-book em PDF.", "Busca promessa de dinheiro fácil. Os resultados dependem de cada pessoa."].map((t) => (
                <li key={t} className="flex gap-3">
                  <X className="mt-1 h-5 w-5 shrink-0 text-petroleo" strokeWidth={3} aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* 9 GARANTIA */}
        <section className="py-16">
          <Container className="max-w-2xl text-center">
            <ShieldCheck className="mx-auto h-16 w-16 text-coral" aria-hidden />
            <h2 className="mt-4 text-3xl sm:text-4xl">Garantia de 7 dias</h2>
            <p className="mt-4">Se o material não for o que você esperava, peça o reembolso em até 7 dias após a compra, pela plataforma de pagamento.</p>
          </Container>
        </section>

        {/* 10 OFERTA */}
        <section ref={offerRef} className="bg-rosa py-16">
          <Container className="max-w-lg">
            <h2 className="text-center text-3xl sm:text-4xl">Pronto para começar?</h2>
            <div className="mt-8 rounded-3xl border border-border bg-background p-7 text-center shadow-card">
              <h3 className="text-2xl">Geladinho Cremoso do Zero</h3>
              <ul className="mx-auto mt-5 w-fit space-y-2 text-left">
                <CheckItem>40 receitas</CheckItem>
                <CheckItem>Custo, rendimento e preço de venda</CheckItem>
                <CheckItem>Bônus 1: Sobremesas Festivas</CheckItem>
                <CheckItem>Bônus 2: Panetones Gourmet</CheckItem>
              </ul>
              <p className="mt-6 text-5xl font-bold text-petroleo">R$ 9,90</p>
              <p className="mt-1 font-semibold">pagamento único</p>
              <CheckoutButton className="mt-6 sm:w-full" />
            </div>
          </Container>
        </section>

        {/* 11 FAQ */}
        <section className="py-16">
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
          </Container>
        </section>
      </main>

      {/* 12 RODAPÉ */}
      <footer className="border-t border-border bg-creme py-10 pb-28 md:pb-10">
        <Container className="space-y-4 text-center text-sm">
          <img src={logo.url} alt="Guia Certo" width={1493} height={309} loading="lazy" className="mx-auto h-8 w-auto" />
          <p><a href="mailto:henricoelias2025@gmail.com" className="break-all font-semibold text-petroleo underline">henricoelias2025@gmail.com</a></p>
          <p className="flex justify-center gap-6">
            <Link to="/termos" className="font-semibold text-petroleo underline">Termos de uso</Link>
            <Link to="/privacidade" className="font-semibold text-petroleo underline">Política de privacidade</Link>
          </p>
          <p className="mx-auto max-w-2xl text-muted-foreground">Este é um material digital educativo. Não garantimos ganhos financeiros; os resultados variam de pessoa para pessoa. Este site não faz parte do Facebook nem da Meta.</p>
          <p className="text-muted-foreground">© 2026 Guia Certo. Todos os direitos reservados.</p>
        </Container>
      </footer>

      {/* Barra fixa (celular) */}
      <div
        aria-hidden={!showBar}
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background p-3 transition-transform duration-300 md:hidden ${showBar ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
      >
        <CheckoutButton className="text-base">{CTA} – R$ 9,90</CheckoutButton>
      </div>
    </div>
  );
}
