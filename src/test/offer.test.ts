import { describe, expect, it } from "vitest";
import { offer, purchaseLabel } from "@/lib/offer";
import { checkoutUrlWithUtm } from "@/lib/checkout";

describe("Condições da oferta", () => {
  it("custa R$ 57,00 à vista", () => expect(offer.priceLabel).toBe("R$ 57,00"));
  it("botões de compra mostram o preço à vista", () =>
    expect(purchaseLabel).toBe("Quero meu Enxoval Minimalista por R$ 57,00"));
  it("sem parcelamento configurado", () => expect(offer.installmentsLabel).toBe(""));
  it("oferece sete dias de garantia", () => expect(offer.guaranteeDays).toBe(7));
});

describe("Link do checkout", () => {
  it("repassa os parâmetros UTM e ignora os demais", () => {
    const url = checkoutUrlWithUtm("https://pay.example.com/c?x=1", "?utm_source=ig&utm_campaign=a&fbclid=z");
    expect(url).toBe("https://pay.example.com/c?x=1&utm_source=ig&utm_campaign=a");
  });
});
