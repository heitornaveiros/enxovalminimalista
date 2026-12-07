import { PRECO_VISTA, PARCELAMENTO, MESES_DE_ACESSO } from "@/config";

export const offer = {
  /** Valor numérico, para dados estruturados (JSON-LD). */
  price: 57,
  priceLabel: PRECO_VISTA,
  installmentsLabel: PARCELAMENTO,
  accessMonths: MESES_DE_ACESSO,
  guaranteeDays: 7,
  potentialSavings: 4000,
  // Sem preço "De" riscado: nenhum outro preço foi cobrado (decisão de 07/12/2026, regra 5 do CLAUDE.md).
};

export const purchaseLabel = `Quero meu acesso por ${PRECO_VISTA}`;
/** R$ no formato pt-BR, sem centavos (padrão da marca). */
export const brl = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0, maximumFractionDigits: 0 });
