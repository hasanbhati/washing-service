import { describe, expect, it } from "vitest";
import { formatPLN, isBuyable, priceCart, priceLabel, qtyUnit } from "./pricing";

const trailer = { id: 1, name: "Przyczepka", active: true, priceType: "per_day" as const, price: 5000, unit: "doba", deposit: null };
const dryer = { id: 2, name: "Osuszacz", active: true, priceType: "per_day" as const, price: 7000, unit: "doba", deposit: 30000 };
const facade = { id: 3, name: "Elewacja", active: true, priceType: "quote" as const, price: null, unit: "m²", deposit: null };
const hidden = { ...trailer, id: 4, active: false };
const catalogue = [trailer, dryer, facade, hidden];

describe("pricing", () => {
  it("formats grosze as Polish złoty", () => {
    expect(formatPLN(5000).replace(/\s/g, " ")).toBe("50 zł");
    expect(formatPLN(1250).replace(/\s/g, " ")).toBe("12,50 zł");
  });

  it("labels prices honestly", () => {
    expect(priceLabel(facade)).toBe("Cena do ustalenia");
    expect(priceLabel(trailer).replace(/\s/g, " ")).toBe("50 zł / doba");
    expect(priceLabel({ priceType: "from", price: 800, unit: "m²" }).replace(/\s/g, " ")).toBe("od 8 zł / m²");
  });

  it("only sells items with a real price", () => {
    expect(isBuyable(trailer)).toBe(true);
    expect(isBuyable(facade)).toBe(false);
    expect(isBuyable({ priceType: "from", price: 800, unit: "m²" })).toBe(false);
    expect(isBuyable({ priceType: "fixed", price: 0, unit: "usługa" })).toBe(false);
  });

  it("re-prices carts from the catalogue and ignores tampering", () => {
    const { lines, total, depositTotal } = priceCart(
      [
        { serviceId: 1, quantity: 2 },
        { serviceId: 1, quantity: 1 }, // merged
        { serviceId: 2, quantity: 999 }, // clamped
        { serviceId: 3, quantity: 1 }, // quote-only, dropped
        { serviceId: 4, quantity: 1 }, // inactive, dropped
        { serviceId: 99, quantity: 1 }, // unknown, dropped
        { serviceId: 1.5, quantity: 1 }, // invalid id
      ],
      catalogue,
    );
    expect(lines.map((l) => [l.serviceId, l.quantity])).toEqual([
      [1, 3],
      [2, 30],
    ]);
    expect(total).toBe(3 * 5000 + 30 * 7000);
    expect(depositTotal).toBe(30000);
  });

  it("clamps zero and negative quantities to one", () => {
    expect(priceCart([{ serviceId: 1, quantity: -5 }], catalogue).lines[0].quantity).toBe(1);
  });

  it("declines days in Polish", () => {
    expect([1, 2, 4, 5, 12, 22, 25].map((n) => qtyUnit(n, "doba"))).toEqual(["1 doba", "2 doby", "4 doby", "5 dób", "12 dób", "22 doby", "25 dób"]);
    expect(qtyUnit(3, "m²")).toBe("3 m²");
  });
});
