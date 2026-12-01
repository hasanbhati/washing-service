import { desc } from "drizzle-orm";
import { db, schema } from "@/db";
import { QUOTE_STATUSES } from "@/db/schema";
import { setQuoteStatus } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/session";
import { QUOTE_LABEL, fmtDate } from "../labels";
import css from "../../admin.module.css";

export const metadata = { title: "Zapytania" };

export default async function Quotes() {
  await requireAdmin();
  const quotes = await db.select().from(schema.quoteRequests).orderBy(desc(schema.quoteRequests.createdAt)).limit(300);
  return (
    <>
      <div className={css.pageHead}>
        <h1 className={css.h1}>Zapytania o wycenę</h1>
      </div>
      <div className={`${css.panel} ${css.tableWrap}`}>
        {quotes.length === 0 ? (
          <p className={css.empty}>Jeszcze nie ma zapytań. Pojawią się tu z formularzy na stronie.</p>
        ) : (
          <table className={css.table}>
            <thead>
              <tr>
                <th>Data</th>
                <th>Kontakt</th>
                <th>Usługa i opis</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q.id}>
                  <td>{fmtDate(q.createdAt)}</td>
                  <td>
                    <strong>{q.name}</strong>
                    <div>
                      <a href={`tel:${q.phone.replace(/\s/g, "")}`}>{q.phone}</a>
                    </div>
                    {q.email ? <div className={css.muted}>{q.email}</div> : null}
                    {q.address ? <div className={css.muted}>{q.address}</div> : null}
                  </td>
                  <td>
                    {q.serviceName ? <strong>{q.serviceName}</strong> : null}
                    <div style={{ maxWidth: "48ch", whiteSpace: "pre-wrap" }}>{q.message}</div>
                  </td>
                  <td>
                    <form action={setQuoteStatus} className={css.inlineForm}>
                      <input type="hidden" name="id" value={q.id} />
                      <label className="visually-hidden" htmlFor={`q-${q.id}`}>
                        Status zapytania {q.name}
                      </label>
                      <select id={`q-${q.id}`} name="status" defaultValue={q.status}>
                        {QUOTE_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {QUOTE_LABEL[s]}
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
