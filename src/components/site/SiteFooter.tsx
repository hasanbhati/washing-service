import Link from "next/link";
import { Symbol } from "@/components/Logo";
import { business } from "@/lib/business";
import css from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={`${css.footer} on-ink`}>
      <div className={`wrap ${css.grid}`}>
        <div className={css.brand}>
          <Symbol className={css.mark} />
          <p className={css.claim}>Jedna ekipa. Cały dom.</p>
        </div>
        <div>
          <h2 className={css.h}>Kontakt</h2>
          <ul className={css.list}>
            {business.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.display}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </li>
            <li>
              {business.city}, {business.postalCode}
            </li>
          </ul>
        </div>
        <div>
          <h2 className={css.h}>Strona</h2>
          <ul className={css.list}>
            <li>
              <Link href="/uslugi">Usługi i ceny</Link>
            </li>
            <li>
              <Link href="/regulamin">Regulamin</Link>
            </li>
            <li>
              <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
            </li>
            <li>
              <a href={business.facebook} rel="noopener" target="_blank">
                Facebook <span className="visually-hidden">(otwiera się w nowej karcie)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={`wrap ${css.base}`}>
        <p>© {new Date().getFullYear()} Washing service · Jelenia Góra · Wystawiamy faktury VAT</p>
      </div>
    </footer>
  );
}
