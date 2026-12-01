import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/db/schema";
import { AddToCart } from "@/components/cart/AddToCart";
import { formatPLN, isBuyable } from "@/lib/pricing";
import css from "./Rentals.module.css";

export function Rentals({ services, onlinePayment }: { services: Service[]; onlinePayment: boolean }) {
  if (services.length === 0) return null;
  return (
    <section className={`${css.section} grain`} aria-labelledby="rent-title">
      <div className="wrap">
        <div className={css.head}>
          <h2 id="rent-title" className="section-title">
            {onlinePayment ? "Sprzęt na doby. Zarezerwuj i zapłać online." : "Sprzęt na doby. Zarezerwuj online."}
          </h2>
          <Link href="/uslugi#wynajem" className={css.more}>
            Szczegóły wynajmu
          </Link>
        </div>
        <ul className={css.list}>
          {services.map((s) => (
            <li key={s.id} className={css.item}>
              {s.imagePath ? (
                <div className={css.media}>
                  <Image src={s.imagePath} alt={s.imageAlt} fill sizes="(max-width: 48rem) 100vw, 30vw" className={css.photo} />
                </div>
              ) : null}
              <div className={css.body}>
                <h3 className={css.name}>
                  <Link href={`/uslugi/${s.slug}`}>{s.name}</Link>
                </h3>
                <p className={css.summary}>{s.summary}</p>
                <div className={css.buy}>
                {s.price != null ? (
                  <p className={`${css.price} tabular`}>
                    <span className={css.amount}>{formatPLN(s.price)}</span>
                    <span className={css.per}> / doba</span>
                  </p>
                ) : null}
                {s.deposit ? <p className={css.deposit}>Kaucja zwrotna {formatPLN(s.deposit)}</p> : null}
                {isBuyable(s) ? (
                  <AddToCart
                    className="btn"
                    label="Zarezerwuj"
                    item={{ serviceId: s.id, slug: s.slug, name: s.name, unit: s.unit, unitPrice: s.price!, deposit: s.deposit ?? 0 }}
                  />
                ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
