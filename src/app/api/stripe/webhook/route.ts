import { eq, and } from "drizzle-orm";
import { db, schema } from "@/db";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return new Response("Stripe not configured", { status: 501 });

  let event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;
    if (orderId && session.payment_status === "paid") {
      await db
        .update(schema.orders)
        .set({ status: "paid" })
        .where(and(eq(schema.orders.id, orderId), eq(schema.orders.status, "pending_payment")));
    }
  } else if (event.type === "checkout.session.expired" || event.type === "checkout.session.async_payment_failed") {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;
    if (orderId) {
      await db
        .update(schema.orders)
        .set({ status: "cancelled" })
        .where(and(eq(schema.orders.id, orderId), eq(schema.orders.status, "pending_payment")));
    }
  }
  return new Response("ok");
}
