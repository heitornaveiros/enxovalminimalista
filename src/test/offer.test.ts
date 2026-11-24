import { describe, expect, it } from "vitest";
import { offer } from "@/lib/offer";

describe("Condições da oferta", () => {
  it("custa R$ 37 em vez de R$ 97", () => {
    expect(offer.price).toBe(37);
    expect(offer.originalPrice).toBe(97);
  });
  it("oferece quatro parcelas de R$ 9,90", () => {
    expect(offer.installments).toBe(4);
    expect(offer.installmentPrice).toBe(9.9);
  });
  it("oferece sete dias de garantia", () => expect(offer.guaranteeDays).toBe(7));
  it("garante economia mínima de R$ 500", () => expect(offer.minimumSavings).toBe(500));
  it("informa potencial de economia de R$ 4.000", () => expect(offer.potentialSavings).toBe(4000));
});