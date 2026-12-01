import Link from "next/link";
import { primaryPhone } from "@/lib/business";
import type { Category } from "@/db/schema";
import { HeroStage } from "./HeroStage";
import css from "./Hero.module.css";

export function Hero({ categories }: { categories: Pick<Category, "slug" | "name">[] }) {
  return (
    <section className={`${css.hero} on-vermilion grain`} aria-labelledby="hero-title">
      <div className={`wrap ${css.grid}`}>
        <div className={css.copy}>
          <h1 id="hero-title" className={css.title}>
            <span className={css.line}>Jedna ekipa.</span>
            <span className={`${css.line} ${css.lineTwo}`}>Cały dom.</span>
          </h1>
          <p className={css.lead}>
            Myjemy dachy, elewacje i kostkę, malujemy, dbamy o ogród, montujemy podłogi, kuchnie i drzwi w Jeleniej Górze.
            Wynajmujemy też sprzęt.
          </p>

          <nav aria-label="Wybierz, czego potrzebujesz" className={css.tabs}>
            <p className={css.tabsLabel}>Czego potrzebujesz?</p>
            <ul>
              {categories.map((c, i) => (
                <li key={c.slug} style={{ "--i": i } as React.CSSProperties}>
                  <Link href={`/uslugi#${c.slug}`} className={css.tab}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={css.actions}>
            <Link href="/uslugi" className="btn">
              Usługi i ceny
            </Link>
            <a href={primaryPhone.href} className="btn btn--ghost">
              Zadzwoń {primaryPhone.display}
            </a>
          </div>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
