import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { EMAIL_SUPORTE, RAZAO_SOCIAL_CNPJ } from "@/config";

const title = "Política de privacidade | Enxoval Minimalista";
const description = "Como o Enxoval Minimalista coleta, usa e protege seus dados pessoais, conforme a LGPD.";
export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }],
    links: [{ rel: "canonical", href: "https://enxovalminimalista.lovable.app/privacidade" }],
  }),
  component: Privacidade,
});

function Privacidade() {
  return (
    <LegalPage title="Política de privacidade">
      <h2>1. Responsável</h2>
      <p>O responsável pelos seus dados é {RAZAO_SOCIAL_CNPJ}. Para qualquer pedido sobre seus dados, escreva para {EMAIL_SUPORTE}.</p>
      <h2>2. Dados da compra</h2>
      <p>Nome, e-mail, telefone e dados de pagamento são coletados pela plataforma de pagamento parceira no momento da compra, para processar o pedido e enviar o acesso. Não armazenamos dados de cartão nesta página.</p>
      <h2>3. Estatísticas de visita</h2>
      <p>Usamos as estatísticas de visita da Lovable, que não usam cookies, não guardam nada no seu aparelho, não mantêm endereços IP e não identificam visitantes. Elas registram as páginas visitadas, de onde o visitante veio, país, navegador, sistema operacional e tipo de aparelho, tempo na página, velocidade de carregamento, erros e cliques. Dados detalhados ficam guardados por 90 dias e resumos diários por um ano. A Lovable coleta esses dados para nós. A <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">política de privacidade da Lovable</a> explica como ela os trata.</p>
      <p>Para visitantes da União Europeia, do Espaço Econômico Europeu, do Reino Unido, da Suíça e do Canadá, os cliques só são registrados depois que a pessoa aceita a análise no aviso de cookies; para os demais, a menos que o navegador envie o sinal Global Privacy Control. Quando o navegador envia esse sinal, os cliques nunca são registrados. Visitas, tempo na página, velocidade e erros são registrados para todos, sem cookies e sem identificar ninguém. Sua escolha fica salva no seu navegador por até 12 meses.</p>
      <h2>4. Publicidade (Meta Pixel)</h2>
      <p>Se você aceitar cookies de publicidade, carregamos o Meta Pixel, da Meta Platforms, que usa cookies para medir visitas, a visualização da oferta e o início da compra, e para mostrar anúncios mais relevantes. Esses dados são enviados à Meta. Sem a sua aceitação, o Pixel não é carregado.</p>
      <h2>5. Seus direitos (LGPD)</h2>
      <p>Você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados e retirar o consentimento a qualquer momento, pelo link "Configurar cookies" no rodapé ou pelo e-mail de suporte.</p>
      <h2>6. Segurança e retenção</h2>
      <p>Mantemos os dados apenas pelo tempo necessário para as finalidades acima e para cumprir obrigações legais.</p>
      <h2>7. Alterações</h2>
      <p>Esta política pode ser atualizada. A versão vigente estará sempre disponível nesta página.</p>
    </LegalPage>
  );
}
