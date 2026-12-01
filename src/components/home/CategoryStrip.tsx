import Link from "next/link";
import type { CategoryWithServices } from "@/lib/catalog";
import { CategoryArt, CATEGORY_INK } from "@/components/catalog/CategoryArt";
import css from "./CategoryStrip.module.css";

/** Five category posters in one strict row — the catalogue at a glance. */
export function CategoryStrip({ catalog }: { catalog: CategoryWithServices[] }) {
  return (
    <section className={css.section} aria-labelledby="cats-title">
      <div className="wrap">
        <h2 id="cats-title" className="section-title">
          Pięć działów, jeden numer.
        </h2>
        <ul className={css.row}>
          {catalog.map((c, i) => {
            const ink = CATEGORY_INK[c.slug];
            return (
              <li key={c.slug} style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/uslugi#${c.slug}`} className={`${css.poster} ${ink?.className ?? ""} grain`} style={{ background: ink?.bg, color: ink?.fg }}>
                  <CategoryArt slug={c.slug} className={css.art} />
                  <span className={css.text}>
                    <span className={css.name}>{c.name}</span>
                    <span className={css.tagline}>{c.tagline}</span>
                    <span className={`credit ${css.count}`}>
                      {c.services.length} {c.services.length === 1 ? "usługa" : c.services.length < 5 ? "usługi" : "usług"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
