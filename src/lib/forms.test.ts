import { describe, expect, it } from "vitest";
import { CheckoutSchema, QuoteSchema, warsawToday } from "./forms";

describe("forms validation", () => {
  const baseCheckout = {
    customerName: "Jan Kowalski",
    email: "jan@example.com",
    phone: "603 545 855",
    address: "ul. Jelenia 1, Jelenia Góra",
    preferredDate: "",
    notes: "",
    wantsInvoice: false,
    nip: "",
    consent: true as const,
    cart: [{ serviceId: 1, quantity: 2 }],
  };

  it("accepts valid checkout data without preferredDate", () => {
    expect(CheckoutSchema.safeParse(baseCheckout).success).toBe(true);
  });

  it("rejects past preferredDate and accepts today or future", () => {
    expect(CheckoutSchema.safeParse({ ...baseCheckout, preferredDate: "2020-01-01" }).success).toBe(false);
    expect(CheckoutSchema.safeParse({ ...baseCheckout, preferredDate: warsawToday() }).success).toBe(true);
    expect(CheckoutSchema.safeParse({ ...baseCheckout, preferredDate: "2030-06-15" }).success).toBe(true);
  });

  it("requires 10-digit NIP only when wantsInvoice is true", () => {
    expect(CheckoutSchema.safeParse({ ...baseCheckout, wantsInvoice: true, nip: "123" }).success).toBe(false);
    expect(CheckoutSchema.safeParse({ ...baseCheckout, wantsInvoice: true, nip: "123-456-78-90" }).success).toBe(true);
  });

  it("validates quote requests and enforces message length", () => {
    const valid = {
      name: "Anna",
      phone: "601 000 000",
      email: "",
      address: "Jelenia Góra",
      message: "Mycie dachu z dachówki, ok. 120 m².",
      consent: "on" as const,
      website: "",
    };
    expect(QuoteSchema.safeParse(valid).success).toBe(true);
    expect(QuoteSchema.safeParse({ ...valid, message: "krótkie" }).success).toBe(false);
    expect(QuoteSchema.safeParse({ ...valid, consent: undefined }).success).toBe(false);
  });
});
