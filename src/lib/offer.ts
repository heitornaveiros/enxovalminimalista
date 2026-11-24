export const offer = {
  originalPrice: 97,
  price: 37,
  installments: 4,
  installmentPrice: 9.9,
  guaranteeDays: 7,
  minimumSavings: 500,
  potentialSavings: 4000,
  checkoutUrl: "",
};

export const brl = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });