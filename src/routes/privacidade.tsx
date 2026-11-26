import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade | Geladinhos Gourmet" },
      { name: "description", content: "Política de privacidade da Geladinhos Gourmet." },
      { property: "og:title", content: "Política de privacidade | Geladinhos Gourmet" },
      { property: "og:description", content: "Política de privacidade da Geladinhos Gourmet." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Política de privacidade | Geladinhos Gourmet" },
    ],
  }),
  component: () => (
    <LegalPage title="Política de privacidade">
      <p>Este site não possui cadastro nem formulários. Os dados da compra (como nome, e-mail e pagamento) são coletados e tratados pela plataforma de pagamento, conforme a política de privacidade dela.</p>
      <p>Podemos usar ferramentas de medição de visitas e anúncios, que registram informações como páginas acessadas, origem da visita e tipo de dispositivo, para melhorar a página e as campanhas.</p>
      <p>Não vendemos seus dados. Para dúvidas ou pedidos sobre seus dados, entre em contato pelo e-mail enricoelias2025@gmail.com.</p>
      <p>Esta política pode ser atualizada a qualquer momento.</p>
    </LegalPage>
  ),
});
