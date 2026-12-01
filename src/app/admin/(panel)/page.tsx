import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/session";
import { formatPLN } from "@/lib/pricing";
import { ORDER_LABEL, QUOTE_LABEL, fmtDate } from "./labels";
import css from "../admin.module.css";

export const metadata = { title: "Pulpit" };

export default async function Dashboard() {
  await requireAdmin();
  const [[newQuotes], [paid], [pending], [active], [quotePriced], orders, quotes] = await Promise.all([
    db.select({ n: count() }).from(schema.quoteRequests).where(eq(schema.quoteRequests.status, "new")),
    db.select({ n: count() }).from(schema.orders).where(eq(schema.orders.status, "paid")),
    db.select({ n: count() }).from(schema.orders).where(eq(schema.orders.status, "pending_payment")),
    db.select({ n: count() }).from(schema.services).where(eq(schema.services.active, true)),
    db.select({ n: count() }).from(schema.services).where(eq(schema.services.priceType, "quote")),
    db.select().from(schema.orders).orderBy(desc(schema.orders.createdAt)).limit(5),
    db.select().from(schema.quoteRequests).orderBy(desc(schema.quoteRequests.createdAt)).limit(5),
  ]);

  return (
    <>
      <div className={css.pageHead}>
        <h1 className={css.h1}>Pulpit</h1>
        <Link href="/admin/uslugi/nowa" className="btn btn--sm">
          Dodaj usługę
        </Link>
      </div>

      <div className={css.stats}>
        <Link href="/admin/zapytania" className={css.stat}>
          <strong className="tabular">{newQuotes.n}</strong> nowe zapytania o wycenę
        </Link>
        <Link href="/admin/zamowienia" className={css.stat}>
          <strong className="tabular">{paid.n}</strong> opłacone zamówienia do potwierdzenia
        </Link>
        <Link href="/admin/zamowienia" className={css.stat}>
          <strong className="tabular">{pending.n}</strong> zamówienia bez płatności online
        </Link>
        <Link href="/admin/uslugi" className={css.stat}>
          <strong className="tabular">{active.n}</strong> widoczne usługi ({quotePriced.n} bez ceny)
        </Link>
      </div>

      {quotePriced.n > 0 ? (
        <p className={css.notice}>
          {quotePriced.n} usług ma „Cenę do ustalenia”. Ustaw ceny w <Link href="/admin/uslugi">Usługach i cenach</Link>, żeby klienci mogli je kupić online.
        </p>
      ) : null}

      <section className={css.panel} aria-labelledby="o-title">
        <h2 id="o-title" className={css.h2}>
          Ostatnie zamówienia
        </h2>
        {orders.length === 0 ? (
          <p className={css.empty}>Jeszcze nie ma zamówień.</p>
        ) : (
          <div className={css.tableWrap}>
            <table className={css.table}>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Klient</th>
                  <th>Status</th>
                  <th className={css.num}>Kwota</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>{fmtDate(o.createdAt)}</td>
                    <td>
                      {o.customerName} <span className={css.muted}>{o.phone}</span>
                    </td>
                    <td>
                      <span className={css.badge} data-tone={o.status === "paid" ? "alert" : o.status === "completed" ? "good" : "on"}>
                        {ORDER_LABEL[o.status]}
                      </span>
                    </td>
                    <td className={css.num}>{formatPLN(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={css.panel} aria-labelledby="q-title">
        <h2 id="q-title" className={css.h2}>
          Ostatnie zapytania
        </h2>
        {quotes.length === 0 ? (
          <p className={css.empty}>Jeszcze nie ma zapytań.</p>
        ) : (
          <div className={css.tableWrap}>
            <table className={css.table}>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Kto</th>
                  <th>Usługa</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((q) => (
                  <tr key={q.id}>
                    <td>{fmtDate(q.createdAt)}</td>
                    <td>
                      {q.name} <a href={`tel:${q.phone.replace(/\s/g, "")}`}>{q.phone}</a>
                    </td>
                    <td>{q.serviceName || "—"}</td>
                    <td>
                      <span className={css.badge} data-tone={q.status === "new" ? "alert" : "on"}>
                        {QUOTE_LABEL[q.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
