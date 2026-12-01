import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { formatPLN, qtyUnit } from "@/lib/pricing";
import { primaryPhone } from "@/lib/business";
import { ClearCart } from "./ClearCart";
import { ConfirmingRefresh } from "./ConfirmingRefresh";
import css from "./zamowienie.module.css";

export const metadata: Metadata = { title: "Zamówienie", robots: { index: false } };
export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f-]{36}$/;

export default async function OrderPage({ params, searchParams }: PageProps<"/zamowienie/[id]">) {
  const { id } = await params;
  const { platnosc } = await searchParams;
  if (!UUID.test(id)) notFound();
  const [order] = await db.select().from(schema.orders).where(eq(schema.orders.id, id));
  if (!order) notFound();
  const items = await db.select().from(schema.orderItems).where(eq(schema.orderItems.orderId, id));

  const paid = order.status === "paid";
  const cancelled = order.status === "cancelled";
  const confirming = !paid && !cancelled && platnosc === "ok"; // Stripe redirected back; the webhook marks it paid
  const failed = platnosc === "blad" || cancelled;
  const heading = cancelled
    ? "Zamówienie anulowane"
    : failed
      ? "Zamówienie przyjęte — płatność nie przeszła"
      : paid
        ? "Dziękujemy! Zamówienie opłacone."
        : confirming
          ? "Dziękujemy! Potwierdzamy płatność."
          : "Dziękujemy! Zamówienie przyjęte.";

  return (
    <div className={`wrap ${css.page}`}>
      {!failed ? <ClearCart /> : null}
      {confirming ? <ConfirmingRefresh /> : null}
      <h1 className={css.title}>{heading}</h1>
      <p className={css.lead}>
        {cancelled
          ? `To zamówienie zostało anulowane. Możesz złożyć nowe zamówienie albo zadzwonić: ${primaryPhone.display}.`
          : failed
            ? `Zapisaliśmy zamówienie, ale połączenie z płatnością się nie udało. Zadzwoń: ${primaryPhone.display} — dokończymy je razem.`
            : paid || confirming
              ? "Skontaktujemy się, żeby potwierdzić termin. Potwierdzenie płatności wyśle też Stripe na Twój e-mail."
              : "Skontaktujemy się telefonicznie, żeby potwierdzić termin i sposób płatności."}
      </p>
      <section className={css.card} aria-labelledby="sum-title">
        <h2 id="sum-title" className={css.h2}>
          Podsumowanie
        </h2>
        <p className={`credit ${css.ref}`}>Numer zamówienia: {order.id.slice(0, 8).toUpperCase()}</p>
        <ul className={css.items}>
          {items.map((i) => (
            <li key={i.id}>
              <span>
                {i.name} × {qtyUnit(i.quantity, i.unit)}
              </span>
              <span className="tabular">{formatPLN(i.unitPrice * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className={css.total}>
          <span>Razem</span> <span className="tabular">{formatPLN(order.total)}</span>
        </p>
        {order.depositTotal ? <p className={css.deposit}>Kaucja zwrotna: {formatPLN(order.depositTotal)}</p> : null}
        {order.preferredDate ? (
          <p>Termin: {new Date(`${order.preferredDate}T00:00:00Z`).toLocaleDateString("pl-PL", { dateStyle: "long", timeZone: "UTC" })}</p>
        ) : null}
      </section>
      <Link href="/" className="btn">
        Wróć na stronę główną
      </Link>
    </div>
  );
}
