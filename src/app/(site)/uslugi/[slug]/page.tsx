import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService } from "@/lib/catalog";
import { formatPLN, isBuyable, priceLabel } from "@/lib/pricing";
import { primaryPhone } from "@/lib/business";
import { AddToCart } from "@/components/cart/AddToCart";
import { CategoryArt, CATEGORY_INK } from "@/components/catalog/CategoryArt";
import { QuoteForm } from "@/components/forms/QuoteForm";
import css from "./detail.module.css";

export async function generateMetadata({ params }: PageProps<"/uslugi/[slug]">): Promise<Metadata> {
  const row = await getService((await params).slug);
  if (!row) return {};
  return {
    title: row.service.name,
    description: `${row.service.summary} ${priceLabel(row.service)}. Washing service, Jelenia Góra.`,
    alternates: { canonical: `/uslugi/${row.service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/uslugi/[slug]">) {
  const row = await getService((await params).slug);
  if (!row) notFound();
  const { service: s, category: c } = row;
  const buyable = isBuyable(s);
  const ink = CATEGORY_INK[c.slug];

  return (
    <article>
      <header className={`${css.head} ${ink?.className ?? ""} grain`} style={{ background: ink?.bg, color: ink?.fg }}>
        <div className={`wrap ${css.headGrid}`}>
          <div className={css.copy}>
            <nav aria-label="Ścieżka" className={css.crumbs}>
              <Link href="/uslugi">Usługi</Link> <span aria-hidden>/</span> <Link href={`/uslugi#${c.slug}`}>{c.name}</Link>
            </nav>
            <h1 className={css.title}>{s.name}</h1>
            <p className={css.summary}>{s.summary}</p>
            <p className={`credit ${css.code}`}>Kod {s.code}</p>
          </div>
          <div className={css.media}>
            {s.imagePath ? (
              <Image src={s.imagePath} alt={s.imageAlt} fill priority sizes="(max-width: 60rem) 100vw, 45vw" className={css.photo} />
            ) : (
              <CategoryArt slug={c.slug} className={css.art} />
            )}
          </div>
        </div>
      </header>

      <div className={`wrap ${css.body}`}>
        <div className={css.description}>
          <h2 className={css.h2}>Na czym to polega</h2>
          <p>{s.description}</p>
        </div>

        <aside className={css.buy} aria-labelledby="buy-title">
          <h2 id="buy-title" className="visually-hidden">
            Cena i zamówienie
          </h2>
          <p className={`${css.price} tabular`}>{priceLabel(s)}</p>
          {s.deposit ? <p className={css.deposit}>Kaucja zwrotna {formatPLN(s.deposit)}</p> : null}
          {buyable ? (
            <>
              <AddToCart
                className="btn"
                label={s.priceType === "per_day" ? "Zarezerwuj — dodaj do koszyka" : "Dodaj do koszyka"}
                item={{ serviceId: s.id, slug: s.slug, name: s.name, unit: s.unit, unitPrice: s.price!, deposit: s.deposit ?? 0 }}
              />
              <p className={css.small}>
                Liczbę {s.priceType === "per_day" ? "dób" : "sztuk"} i datę wybierzesz w koszyku.{" "}
                {process.env.STRIPE_SECRET_KEY ? "Płatność online kartą, BLIK lub Przelewy24." : "Płatność przy odbiorze lub realizacji."}
              </p>
            </>
          ) : (
            <>
              <p className={css.small}>Cenę ustalamy po obejrzeniu miejsca lub zdjęć — zależy od powierzchni i stanu.</p>
              <a href="#wycena" className="btn">
                Zapytaj o wycenę
              </a>
            </>
          )}
          <a href={primaryPhone.href} className={`btn btn--ghost ${css.call}`}>
            Zadzwoń {primaryPhone.display}
          </a>
        </aside>
      </div>

      <section id="wycena" className={css.quote} aria-labelledby="quote-title">
        <div className="wrap">
          <h2 id="quote-title" className={css.h2}>
            Zapytaj o wycenę: {s.name.toLowerCase()}
          </h2>
          <div className={css.formWrap}>
            <QuoteForm serviceId={s.id} serviceName={s.name} />
          </div>
        </div>
      </section>
    </article>
  );
}
