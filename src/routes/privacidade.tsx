import { createFileRoute } from "@tanstack/react-router";
import { CONFIG } from "@/lib/sales-offer";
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
      <p>Este site não possui cadastro nem formulários. A Cakto recebe e trata os dados de compra, como nome, e-mail e pagamento. No plano Completo, a entrega também pode usar seu número de WhatsApp.</p>
      <p>Utilizamos o Pixel da Meta para medir visualizações da página, da oferta e cliques de compra. A Meta pode utilizar cookies e receber dados de navegação e dispositivo para medição de anúncios, conforme sua política de privacidade.</p>
      <p>O script UTMify registra a origem da visita e encaminha os parâmetros de campanha e o identificador de clique ao checkout para atribuição de vendas. A Cakto e a UTMify recebem essas informações.</p>
      <p>As fontes Poppins são carregadas pelo Google Fonts. Ao solicitar os arquivos de fonte, seu navegador comunica dados técnicos de conexão ao Google.</p>
      <p>A análise de visitas da Lovable não usa cookies, não armazena nada no dispositivo, não guarda endereços IP e não identifica visitantes. A Lovable coleta esses dados para nós. Sua <a href="https://lovable.dev/privacy" className="underline">política de privacidade</a> explica como os trata.</p>
      <p>São registrados páginas visitadas, origem das visitas, país, navegador, sistema operacional, tipo de dispositivo, tempo de permanência, velocidade das páginas, erros e cliques. Dados detalhados são mantidos por 90 dias e resumos diários por um ano.</p>
      <p>Registramos cliques e outras ações de todos os visitantes, exceto quando o navegador envia um sinal Global Privacy Control. Contamos estatísticas básicas de visitas de todos os visitantes: páginas acessadas, tempo na página, velocidade e erros. Isso não usa cookies e não identifica você.</p>
      <p>Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que todas as páginas carregadas venham da mesma versão do site. Não contém informações sobre você e expira em até 7 dias.</p>
      <p>Ao abrir a calculadora, você acessa outro aplicativo, sujeito às condições e à política apresentadas nele.</p>
      <p>Não vendemos seus dados. Para dúvidas ou pedidos sobre seus dados, entre em contato: <a href={`mailto:${CONFIG.contact}`} className="underline">{CONFIG.contact}</a>.</p>
      <p>Esta política pode ser atualizada a qualquer momento.</p>
    </LegalPage>
  ),
});
