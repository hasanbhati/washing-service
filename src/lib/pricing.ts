import type { PriceType } from "@/db/schema";

type Priced = { priceType: PriceType; price: number | null; unit: string; deposit?: number | null };

const whole = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 });
const cents = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", minimumFractionDigits: 2 });

/** grosze → "50 zł" / "12,50 zł" */
export function formatPLN(grosze: number): string {
  return (grosze % 100 === 0 ? whole : cents).format(grosze / 100);
}

/** Can this be paid online now? Only fixed and per-day prices with a set amount. */
export function isBuyable(s: Priced): boolean {
  return (s.priceType === "fixed" || s.priceType === "per_day") && s.price != null && s.price > 0;
}

export function priceLabel(s: Priced): string {
  if (s.price == null || s.priceType === "quote") return "Cena do ustalenia";
  const amount = formatPLN(s.price);
  if (s.priceType === "from") return `od ${amount} / ${s.unit}`;
  if (s.priceType === "per_day") return `${amount} / doba`;
  return s.unit === "usługa" ? amount : `${amount} / ${s.unit}`;
}

/** "1 doba", "2 doby", "5 dób"; other units are invariant abbreviations. */
export function qtyUnit(n: number, unit: string): string {
  if (unit !== "doba") return `${n} ${unit}`;
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
  return `${n} ${n === 1 ? "doba" : few ? "doby" : "dób"}`;
}

export const MAX_QUANTITY = 30;

export type CartLineInput = { serviceId: number; quantity: number };
export type PricedLine = {
  serviceId: number;
  name: string;
  unit: string;
  unitPrice: number;
  quantity: number;
  deposit: number;
};

/**
 * Re-prices a cart against catalogue rows. Prices never come from the client.
 * Drops unknown, inactive or non-buyable items and clamps quantities to 1..MAX_QUANTITY.
 */
export function priceCart(
  input: CartLineInput[],
  catalogue: Array<Priced & { id: number; name: string; active: boolean }>,
): { lines: PricedLine[]; total: number; depositTotal: number } {
  const byId = new Map(catalogue.map((s) => [s.id, s]));
  const merged = new Map<number, number>();
  for (const { serviceId, quantity } of input) {
    if (!Number.isInteger(serviceId) || !Number.isFinite(quantity)) continue;
    merged.set(serviceId, (merged.get(serviceId) ?? 0) + Math.trunc(quantity));
  }
  const lines: PricedLine[] = [];
  for (const [serviceId, qty] of merged) {
    const s = byId.get(serviceId);
    if (!s || !s.active || !isBuyable(s)) continue;
    const quantity = Math.min(Math.max(qty, 1), MAX_QUANTITY);
    lines.push({ serviceId, name: s.name, unit: s.unit, unitPrice: s.price!, quantity, deposit: s.deposit ?? 0 });
  }
  const total = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const depositTotal = lines.reduce((sum, l) => sum + l.deposit, 0);
  return { lines, total, depositTotal };
}
