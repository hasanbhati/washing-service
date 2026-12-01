import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { requireAdmin } from "@/lib/session";
import { priceLabel } from "@/lib/pricing";
import { moveService, toggleService } from "@/app/actions/admin";
import { CATEGORY_INK } from "@/components/catalog/CategoryArt";
import { DeleteServiceButton } from "./DeleteServiceButton";
import css from "../../admin.module.css";

export const metadata = { title: "Usługi i ceny" };

export default async function AdminServices({ searchParams }: PageProps<"/admin/uslugi">) {
  await requireAdmin();
  const sp = await searchParams;
  const catalog = await getCatalog({ includeHidden: true });

  return (
    <>
      <div className={css.pageHead}>
        <h1 className={css.h1}>Usługi i ceny</h1>
        <Link href="/admin/uslugi/nowa" className="btn btn--sm">
          Dodaj usługę
        </Link>
      </div>
      {sp.zapisano ? (
        <p className={css.notice} role="status">
          Zapisano. Zmiany są już widoczne na stronie.
        </p>
      ) : null}
      {sp.usunieto ? (
        <p className={css.notice} role="status">
          Usługa została usunięta.
        </p>
      ) : null}

      {catalog.map((c) => (
        <section key={c.id} aria-labelledby={`c-${c.id}`}>
          <h2 id={`c-${c.id}`} className={css.catTitle}>
            <span className={css.badge} style={{ background: CATEGORY_INK[c.slug]?.bg, width: "1rem", height: "1rem", padding: 0 }} aria-hidden />
            {c.name}
          </h2>
          <div className={`${css.panel} ${css.tableWrap}`}>
            {c.services.length === 0 ? (
              <p className={css.empty}>Brak usług w tym dziale.</p>
            ) : (
              <table className={css.table}>
                <thead>
                  <tr>
                    <th>Usługa</th>
                    <th>Cena</th>
                    <th>Widoczność</th>
                    <th className={css.num}>Akcje</th>
                  </tr>
                </thead>
                <tbody>
                  {c.services.map((s, i) => (
                    <tr key={s.id}>
                      <td>
                        <Link href={`/admin/uslugi/${s.id}`}>
                          <strong>{s.name}</strong>
                        </Link>
                        <div className={`${css.code} ${css.muted}`}>{s.code}</div>
                      </td>
                      <td className="tabular">{priceLabel(s)}</td>
                      <td>
                        <span className={css.badge} data-tone={s.active ? "on" : "off"}>
                          {s.active ? "Widoczna" : "Ukryta"}
                        </span>
                      </td>
                      <td>
                        <div className={css.rowActions}>
                          <form action={moveService}>
                            <input type="hidden" name="id" value={s.id} />
                            <input type="hidden" name="dir" value="up" />
                            <button className={css.iconBtn} disabled={i === 0} aria-label={`Przesuń wyżej: ${s.name}`} title="Wyżej">
                              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M2 9l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>
                            </button>
                          </form>
                          <form action={moveService}>
                            <input type="hidden" name="id" value={s.id} />
                            <input type="hidden" name="dir" value="down" />
                            <button className={css.iconBtn} disabled={i === c.services.length - 1} aria-label={`Przesuń niżej: ${s.name}`} title="Niżej">
                              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>
                            </button>
                          </form>
                          <form action={toggleService}>
                            <input type="hidden" name="id" value={s.id} />
                            <button className={css.iconBtn}>{s.active ? "Ukryj" : "Pokaż"}</button>
                          </form>
                          <Link href={`/admin/uslugi/${s.id}`} className={css.iconBtn}>
                            Edytuj
                          </Link>
                          <DeleteServiceButton id={s.id} name={s.name} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
