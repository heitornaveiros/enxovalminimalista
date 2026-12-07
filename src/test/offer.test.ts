import { describe, expect, it } from "vitest";
import { offer, purchaseLabel, brl } from "@/lib/offer";
import { checkoutUrlWithUtm } from "@/lib/checkout";

describe("Condições da oferta", () => {
  it("custa R$ 57, sem centavos", () => expect(offer.priceLabel).toBe("R$ 57"));
  it("valor numérico bate com o rótulo", () => expect(brl(offer.price).replace(/\s/g, " ")).toBe("R$ 57"));
  it("botões de compra mostram o preço", () => expect(purchaseLabel).toBe("Quero meu acesso por R$ 57"));
  it("sem parcelamento configurado", () => expect(offer.installmentsLabel).toBe(""));
  it("acesso de 12 meses", () => expect(offer.accessMonths).toBe(12));
  it("oferece sete dias de garantia", () => expect(offer.guaranteeDays).toBe(7));
  it("sem preço riscado (nenhum outro preço foi cobrado)", () => expect("originalPrice" in offer).toBe(false));
});

describe("Link do checkout", () => {
  it("repassa os parâmetros UTM e ignora os demais", () => {
    const url = checkoutUrlWithUtm("https://pay.example.com/c?x=1", "?utm_source=ig&utm_campaign=a&fbclid=z");
    expect(url).toBe("https://pay.example.com/c?x=1&utm_source=ig&utm_campaign=a");
  });
});
