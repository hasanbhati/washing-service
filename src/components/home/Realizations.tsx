import Image from "next/image";
import { business } from "@/lib/business";
import { ReelPlayer } from "./ReelPlayer";
import css from "./Realizations.module.css";

const PHOTOS = [
  { src: "/media/pergola-before-after.jpg", alt: "Taras z drewnianą pergolą i kostką: przed i po myciu", caption: "Taras i pergola — przed i po myciu", w: 2048, h: 2048, span: "big" },
  { src: "/media/kitchen.jpg", alt: "Nowa kuchnia z wyspą i okapem", caption: "Kuchnia gotowa na święta", w: 2048, h: 2048 },
  { src: "/media/floor-panels.jpg", alt: "Salon z nowymi panelami podłogowymi", caption: "Nowa podłoga w salonie", w: 2048, h: 2048 },
  { src: "/media/doors-interior.jpg", alt: "Drewniane drzwi przesuwne we wnętrzu", caption: "Drzwi wewnętrzne", w: 2048, h: 2048 },
  { src: "/media/shower.jpg", alt: "Łazienka z nową kabiną prysznicową", caption: "Wymiana kabiny prysznicowej", w: 2048, h: 2048 },
] as const;

// Reels from the business's Facebook Page; view counts as published there (30 Nov 2026).
const REELS = [
  { id: "2377399282756013", label: "Schody i taras", hasAv1: true },
  { id: "1724195262254995", label: "Taras z desek", hasAv1: false },
  { id: "2061197698118609", label: "Kuchnia i łazienka", hasAv1: true },
  { id: "859758423413614", label: "Wejście i korytarz", hasAv1: true },
];

export function Realizations() {
  return (
    <section id="realizacje" className={`${css.section} on-ink`} aria-labelledby="real-title">
      <div className="wrap">
        <div className={css.head}>
          <h2 id="real-title" className="section-title">
            Metamorfozy, nie obietnice.
          </h2>
          <p className={css.intro}>
            Zdjęcia i filmy z naszych realizacji. Więcej na{" "}
            <a href={business.facebook} target="_blank" rel="noopener">
              naszym Facebooku<span className="visually-hidden"> (otwiera się w nowej karcie)</span>
            </a>
            .
          </p>
        </div>

        <ul className={css.wall}>
          {PHOTOS.map((p, i) => (
            <li key={p.src} className={css.item} data-span={"span" in p ? p.span : undefined} style={{ "--r": `${[-1.2, 0.8, -0.5, 1, -0.8][i]}deg` } as React.CSSProperties}>
              <figure className={css.photoFrame}>
                <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 48rem) 100vw, 40vw" className={css.photo} />
                <figcaption className={css.caption}>{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <h3 className={css.reelsTitle}>Filmy z realizacji</h3>
        <ul className={css.reels}>
          {REELS.map((r) => (
            <li key={r.id}>
              <ReelPlayer id={r.id} poster={`/media/reels/reel-${r.id}.jpg`} label={r.label} hasAv1={r.hasAv1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
