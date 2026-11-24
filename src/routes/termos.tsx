import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de uso | Guia Certo" },
      { name: "description", content: "Termos de uso do e-book Geladinho Cremoso do Zero, da Guia Certo." },
      { property: "og:title", content: "Termos de uso | Guia Certo" },
      { property: "og:description", content: "Termos de uso do e-book Geladinho Cremoso do Zero, da Guia Certo." },
      { property: "og:type", content: "article" },
    ],
  }),
  component: () => (
    <LegalPage title="Termos de uso">
      <p>Ao adquirir o e-book Geladinho Cremoso do Zero, você concorda com estes termos.</p>
      <p>O material é um produto digital educativo, entregue em formato PDF por e-mail após a confirmação do pagamento. O acesso é pessoal e intransferível; é proibido copiar, revender ou distribuir o arquivo sem autorização.</p>
      <p>As receitas podem ser usadas para consumo próprio e para venda dos produtos preparados. Quem vender é responsável por seguir as normas sanitárias da sua cidade.</p>
      <p>Não garantimos ganhos financeiros. Os resultados dependem de cada pessoa.</p>
      <p>Você pode solicitar o reembolso em até 7 dias após a compra, pela plataforma de pagamento.</p>
      <p>Estes termos podem ser atualizados a qualquer momento.</p>
    </LegalPage>
  ),
});
