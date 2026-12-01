import { desc, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { ORDER_STATUSES } from "@/db/schema";
import { setOrderStatus } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/session";
import { formatPLN, qtyUnit } from "@/lib/pricing";
import { ORDER_LABEL, fmtDate } from "../labels";
import css from "../../admin.module.css";

export const metadata = { title: "Zamówienia" };

export default async function Orders() {
  await requireAdmin();
  const orders = await db.select().from(schema.orders).orderBy(desc(schema.orders.createdAt)).limit(200);
  const items = orders.length ? await db.select().from(schema.orderItems).where(inArray(schema.orderItems.orderId, orders.map((o) => o.id))) : [];

  return (
    <>
      <div className={css.pageHead}>
        <h1 className={css.h1}>Zamówienia</h1>
      </div>
      <div className={`${css.panel} ${css.tableWrap}`}>
        {orders.length === 0 ? (
          <p className={css.empty}>Jeszcze nie ma zamówień. Pojawią się tu po pierwszym zakupie na stronie.</p>
        ) : (
          <table className={css.table}>
            <thead>
              <tr>
                <th>Data</th>
                <th>Klient</th>
                <th>Pozycje</th>
                <th className={css.num}>Kwota</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    {fmtDate(o.createdAt)}
                    <div className={`${css.code} ${css.muted}`}>{o.id.slice(0, 8).toUpperCase()}</div>
                  </td>
                  <td>
                    <strong>{o.customerName}</strong>
                    <div className={css.muted}>
                      <a href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a> · <a href={`mailto:${o.email}`}>{o.email}</a>
                    </div>
                    <div className={css.muted}>{o.address}</div>
                    {o.preferredDate ? <div className={css.muted}>Termin: {o.preferredDate}</div> : null}
                    {o.wantsInvoice ? <div className={css.muted}>Faktura, NIP {o.nip}</div> : null}
                    {o.notes ? <div className={css.muted}>„{o.notes}”</div> : null}
                  </td>
                  <td>
                    {items
                      .filter((i) => i.orderId === o.id)
                      .map((i) => (
                        <div key={i.id}>
                          {i.name} × {qtyUnit(i.quantity, i.unit)}
                        </div>
                      ))}
                  </td>
                  <td className={css.num}>
                    {formatPLN(o.total)}
                    {o.depositTotal ? <div className={css.muted}>+ kaucja {formatPLN(o.depositTotal)}</div> : null}
                  </td>
                  <td>
                    <form action={setOrderStatus} className={css.inlineForm}>
                      <input type="hidden" name="id" value={o.id} />
                      <label className="visually-hidden" htmlFor={`s-${o.id}`}>
                        Status zamówienia {o.customerName}
                      </label>
                      <select id={`s-${o.id}`} name="status" defaultValue={o.status}>
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {ORDER_LABEL[s]}
                          </option>
                        ))}
                      </select>
                      <button className={css.iconBtn}>Zapisz</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
