import { PRECO_VISTA, PARCELAMENTO } from "@/config";

export const offer = {
  originalPrice: 97,
  priceLabel: PRECO_VISTA,
  installmentsLabel: PARCELAMENTO,
  guaranteeDays: 7,
  potentialSavings: 4000,
};

export const purchaseLabel = `Quero meu Enxoval Minimalista por ${PRECO_VISTA}`;
export const brl = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
