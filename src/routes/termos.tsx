import { createFileRoute } from "@tanstack/react-router";
import { CONFIG } from "@/lib/sales-offer";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de uso | Geladinhos Gourmet" },
      { name: "description", content: "Termos de uso do e-book Geladinho Cremoso, da Geladinhos Gourmet." },
      { property: "og:title", content: "Termos de uso | Geladinhos Gourmet" },
      { property: "og:description", content: "Termos de uso do e-book Geladinho Cremoso, da Geladinhos Gourmet." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Termos de uso | Geladinhos Gourmet" },
    ],
  }),
  component: () => (
    <LegalPage title="Termos de uso">
      <p>Ao adquirir o e-book Geladinho Cremoso, você concorda com estes termos.</p>
      <p>O material é um produto digital educativo. O Básico inclui receitas, Base Italiana e tabela de custo e preço, entregue por e-mail. O Completo inclui também videoaulas e materiais adicionais, com entrega por e-mail e WhatsApp após a confirmação do pagamento. O acesso é vitalício, com pagamento único. O acesso é pessoal e intransferível; é proibido copiar, revender ou distribuir o arquivo sem autorização.</p>
      <p>As receitas podem ser usadas para consumo próprio e para venda dos produtos preparados. Quem vender é responsável por seguir as normas sanitárias da sua cidade.</p>
      <p>Não garantimos ganhos financeiros. Os resultados dependem de cada pessoa.</p>
      <p>Você pode solicitar o reembolso em até {CONFIG.guaranteeDays} dias após a compra, pela plataforma de pagamento.</p>
      <p>Conteúdo de geladinhos alcoólicos exclusivo para maiores de 18 anos.</p>
      <p>Contato: <a href={`mailto:${CONFIG.contact}`} className="underline">{CONFIG.contact}</a>.</p>
      <p>Estes termos podem ser atualizados a qualquer momento.</p>
    </LegalPage>
  ),
});
