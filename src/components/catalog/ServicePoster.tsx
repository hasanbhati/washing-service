import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/db/schema";
import { AddToCart } from "@/components/cart/AddToCart";
import { formatPLN, isBuyable, priceLabel } from "@/lib/pricing";
import { CategoryArt } from "./CategoryArt";
import css from "./ServicePoster.module.css";

export function ServicePoster({ service, categorySlug }: { service: Service; categorySlug: string }) {
  const buyable = isBuyable(service);
  const href = `/uslugi/${service.slug}`;
  return (
    <article className={css.poster} data-cat={categorySlug}>
      <div className={css.media}>
        {service.imagePath ? (
          <Image src={service.imagePath} alt={service.imageAlt} fill sizes="(max-width: 40rem) 100vw, (max-width: 70rem) 50vw, 26rem" className={css.photo} />
        ) : (
          <CategoryArt slug={categorySlug} className={css.art} />
        )}
        <span className={`credit ${css.code}`}>{service.code}</span>
      </div>
      <div className={css.body}>
        <h3 className={css.title}>
          <Link href={href} className={css.link}>
            {service.name}
          </Link>
        </h3>
        <p className={css.summary}>{service.summary}</p>
        <p className={`${css.price} tabular`} data-quote={!buyable}>
          {priceLabel(service)}
          {service.deposit ? <span className={css.deposit}> + kaucja {formatPLN(service.deposit)}</span> : null}
        </p>
        <div className={css.actions}>
          {buyable ? (
            <AddToCart
              className="btn btn--sm"
              item={{ serviceId: service.id, slug: service.slug, name: service.name, unit: service.unit, unitPrice: service.price!, deposit: service.deposit ?? 0 }}
            />
          ) : (
            <Link href={`${href}#wycena`} className="btn btn--sm">
              Zapytaj o wycenę
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
