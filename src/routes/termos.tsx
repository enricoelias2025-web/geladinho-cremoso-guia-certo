import { createFileRoute } from "@tanstack/react-router";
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
      <p>O material é um produto digital educativo, entregue em formato PDF por e-mail após a confirmação do pagamento. O acesso é pessoal e intransferível; é proibido copiar, revender ou distribuir o arquivo sem autorização.</p>
      <p>As receitas podem ser usadas para consumo próprio e para venda dos produtos preparados. Quem vender é responsável por seguir as normas sanitárias da sua cidade.</p>
      <p>Não garantimos ganhos financeiros. Os resultados dependem de cada pessoa.</p>
      <p>Você pode solicitar o reembolso em até 7 dias após a compra, pela plataforma de pagamento.</p>
      <p>Estes termos podem ser atualizados a qualquer momento.</p>
    </LegalPage>
  ),
});
