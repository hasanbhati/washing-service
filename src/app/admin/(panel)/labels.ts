import type { OrderStatus, PriceType } from "@/db/schema";

export const ORDER_LABEL: Record<OrderStatus, string> = {
  pending_payment: "Płatność przy realizacji / oczekuje",
  paid: "Opłacone",
  confirmed: "Potwierdzone",
  completed: "Zrealizowane",
  cancelled: "Anulowane",
};

export const QUOTE_LABEL = { new: "Nowe", contacted: "Skontaktowano", closed: "Zamknięte" } as const;

export const PRICE_TYPE_LABEL: Record<PriceType, string> = {
  fixed: "Cena stała",
  per_day: "Cena za dobę (wynajem)",
  from: "Cena „od” (informacyjna)",
  quote: "Cena do ustalenia",
};

const fmt = new Intl.DateTimeFormat("pl-PL", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Warsaw" });
export const fmtDate = (d: Date) => fmt.format(d);
