import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { EMAIL_SUPORTE, RAZAO_SOCIAL_CNPJ } from "@/config";
import { offer } from "@/lib/offer";

const title = "Termos de uso | Enxoval Minimalista";
const description = "Condições de compra, acesso, garantia e uso do produto digital Enxoval Minimalista.";
export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }],
    links: [{ rel: "canonical", href: "https://enxovalminimalista.lovable.app/termos" }],
  }),
  component: Termos,
});

function Termos() {
  return (
    <LegalPage title="Termos de uso">
      <h2>1. Quem somos</h2>
      <p>O Enxoval Minimalista é um produto digital oferecido por {RAZAO_SOCIAL_CNPJ}. Contato: {EMAIL_SUPORTE}.</p>
      {/* [REVISAR COM ADVOGADO] Texto alinhado ao CLAUDE.md (Acesso Anual, 12 meses, reembolso encerra o acesso). */}
      <h2>2. O produto</h2>
      <p>Ao comprar, você recebe acesso ao app Enxoval Minimalista (aplicativo web que funciona no navegador do celular, do tablet ou do computador), com calculadora de roupas, painel de compras e guia Anti-Enxoval, e ao guia em PDF disponível na Biblioteca do app. O conteúdo é informativo e não substitui o acompanhamento do pediatra e do obstetra.</p>
      <h2>3. Compra e acesso</h2>
      <p>O Acesso Anual custa {offer.priceLabel}, em pagamento único, e vale por {offer.accessMonths} meses a partir da confirmação da compra, sem renovação automática. O pagamento é processado por uma plataforma de pagamento parceira. Após a confirmação, você recebe no e-mail informado na compra o link para entrar no app. Mantenha seus dados de contato corretos.</p>
      <p>Ao fim do prazo, os módulos do app deixam de abrir. Você pode renovar o acesso com uma nova compra e continua podendo exportar ou excluir os seus dados.</p>
      <h2>4. Garantia e reembolso</h2>
      <p>Você tem {offer.guaranteeDays} dias corridos a partir da compra para pedir o reembolso integral, sem precisar justificar, conforme o direito de arrependimento previsto no art. 49 do Código de Defesa do Consumidor. Basta solicitar pelo e-mail de suporte ou pela plataforma de pagamento. O acesso ao app é encerrado quando o reembolso é feito.</p>
      <h2>5. Uso permitido</h2>
      <p>O acesso é pessoal e intransferível. Não é permitido revender, redistribuir, copiar ou publicar o material, total ou parcialmente, sem autorização por escrito. Os direitos autorais pertencem aos criadores do Enxoval Minimalista.</p>
      <h2>6. Limitação de responsabilidade</h2>
      <p>Estimativas de economia e quantidades sugeridas são referências e variam conforme loja, região e rotina de cada família. As decisões de compra são de responsabilidade de quem adquire o material.</p>
      <h2>7. Alterações</h2>
      <p>Estes termos podem ser atualizados. A versão vigente estará sempre disponível nesta página.</p>
      <h2>8. Foro</h2>
      <p>Aplica-se a legislação brasileira. Fica eleito o foro do domicílio do consumidor.</p>
    </LegalPage>
  );
}
