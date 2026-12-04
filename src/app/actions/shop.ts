"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { db, schema } from "@/db";
import { primaryPhone } from "@/lib/business";
import { getServicesByIds } from "@/lib/catalog";
import { CheckoutSchema, QuoteSchema, fieldErrors, type FormResult } from "@/lib/forms";
import { priceCart } from "@/lib/pricing";
import { clientIp, hitRateLimit } from "@/lib/rate-limit";
import { siteUrl, stripe } from "@/lib/stripe";
import { eq } from "drizzle-orm";

export async function checkout(_prev: FormResult, formData: FormData): Promise<FormResult> {
  const values = Object.fromEntries([...formData.entries()].filter(([k]) => k !== "cart")) as Record<string, string>;
  let cart: unknown = [];
  try {
    cart = JSON.parse(String(formData.get("cart") ?? "[]"));
  } catch {
    /* falls through to validation */
  }
  const parsed = CheckoutSchema.safeParse({
    ...values,
    wantsInvoice: formData.get("wantsInvoice") === "on",
    consent: formData.get("consent") === "on",
    cart,
  });
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values, message: "Popraw zaznaczone pola." };

  if (await hitRateLimit(`checkout:${await clientIp()}`, 10, 600)) {
    return { values, message: `Zbyt wiele prób. Spróbuj ponownie za kilka minut albo zadzwoń: ${primaryPhone.display}.` };
  }

  const d = parsed.data;
  const catalogue = await getServicesByIds(d.cart.map((l) => l.serviceId));
  const { lines, total, depositTotal } = priceCart(d.cart, catalogue);
  if (lines.length === 0) return { values, message: "Pozycje w koszyku nie są już dostępne. Odśwież stronę usług." };

  const orderId = randomUUID();
  await db.transaction(async (tx) => {
    await tx.insert(schema.orders).values({
      id: orderId,
      customerName: d.customerName,
      email: d.email,
      phone: d.phone,
      address: d.address,
      preferredDate: d.preferredDate || null,
      notes: d.notes,
      wantsInvoice: d.wantsInvoice,
      nip: d.wantsInvoice ? d.nip.replace(/[\s-]/g, "") : null,
      total,
      depositTotal,
    });
    await tx.insert(schema.orderItems).values(lines.map((l) => ({ orderId, ...l })));
  });

  if (!stripe) redirect(`/zamowienie/${orderId}`);

  let url: string | null = null;
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "pl",
      currency: "pln",
      customer_email: d.email,
      client_reference_id: orderId,
      metadata: { orderId },
      line_items: lines.map((l) => ({
        quantity: l.quantity,
        price_data: { currency: "pln", unit_amount: l.unitPrice, product_data: { name: `${l.name} (${l.unit})` } },
      })),
      success_url: `${siteUrl()}/zamowienie/${orderId}?platnosc=ok`,
      cancel_url: `${siteUrl()}/koszyk?anulowano=1`,
    });
    await db.update(schema.orders).set({ stripeSessionId: session.id }).where(eq(schema.orders.id, orderId));
    url = session.url;
  } catch (e) {
    console.error("Stripe checkout failed", e);
  }
  // Payment provider down: the order is saved, so the owner can still call back.
  redirect(url ?? `/zamowienie/${orderId}?platnosc=blad`);
}

export async function requestQuote(_prev: FormResult, formData: FormData): Promise<FormResult> {
  if (String(formData.get("website") ?? "").length > 0) {
    return { ok: true, message: "Dziękujemy! Odezwiemy się najszybciej, jak to możliwe." };
  }
  const values = Object.fromEntries(formData.entries()) as Record<string, string>;
  const parsed = QuoteSchema.safeParse(values);
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values, message: "Popraw zaznaczone pola." };
  if (await hitRateLimit(`quote:${await clientIp()}`, 5, 600)) {
    return { values, message: `Zbyt wiele zapytań. Spróbuj za kilka minut albo zadzwoń: ${primaryPhone.display}.` };
  }
  const d = parsed.data;
  const [service] = d.serviceId ? await getServicesByIds([d.serviceId]) : [];
  await db.insert(schema.quoteRequests).values({
    serviceId: service?.id ?? null,
    serviceName: service?.name ?? "",
    name: d.name,
    phone: d.phone,
    email: d.email ?? "",
    address: d.address,
    message: d.message,
  });
  return { ok: true, message: "Dziękujemy! Odezwiemy się najszybciej, jak to możliwe." };
}
