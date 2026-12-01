import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { ServicePoster } from "@/components/catalog/ServicePoster";
import { CATEGORY_INK } from "@/components/catalog/CategoryArt";
import css from "./uslugi.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Usługi i ceny",
  description: "Mycie ciśnieniowe, malowanie, ogród, wykończenia i wynajem sprzętu w Jeleniej Górze. Ceny wynajmu online, wycena pozostałych usług na zapytanie.",
  alternates: { canonical: "/uslugi" },
};

export default async function ServicesPage() {
  const catalog = (await getCatalog()).filter((c) => c.services.length > 0);
  return (
    <>
      <header className={`${css.head} grain`}>
        <div className="wrap">
          <h1 className={css.title}>Usługi i ceny</h1>
          <p className={css.lead}>
            {process.env.STRIPE_SECRET_KEY ? "Wynajem sprzętu zarezerwujesz i opłacisz online." : "Wynajem sprzętu zarezerwujesz online."} Pozostałe prace wyceniamy po obejrzeniu miejsca — wyślij zapytanie albo zadzwoń.
          </p>
          <nav aria-label="Działy" className={css.jump}>
            <ul>
              {catalog.map((c) => (
                <li key={c.slug}>
                  <a href={`#${c.slug}`}>{c.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {catalog.map((c) => {
        const ink = CATEGORY_INK[c.slug];
        return (
          <section key={c.slug} id={c.slug} className={css.category} aria-labelledby={`h-${c.slug}`}>
            <div className="wrap">
              <div className={css.catHead}>
                <h2 id={`h-${c.slug}`} className={css.catTitle}>
                  <span className={css.swatch} style={{ background: ink?.bg }} aria-hidden />
                  {c.name}
                </h2>
                <p className={css.catTagline}>{c.tagline}</p>
              </div>
              <ul className={css.grid}>
                {c.services.map((s) => (
                  <li key={s.id}>
                    <ServicePoster service={s} categorySlug={c.slug} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
