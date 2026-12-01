import Link from "next/link";
import css from "./HouseMap.module.css";

type Zone = { cat: string; label: string; services: string };

const ZONES: Record<string, Zone> = {
  roof: { cat: "mycie", label: "Dach", services: "mycie dachu, rynny, fotowoltaika" },
  facade: { cat: "mycie", label: "Elewacja", services: "mycie, graffiti, antygraffiti" },
  walls: { cat: "malowanie", label: "Ściany i płot", services: "malowanie wnętrz i ogrodzeń" },
  interior: { cat: "wykonczenia", label: "Wnętrze", services: "podłogi, kuchnie, drzwi, prysznice" },
  garden: { cat: "ogrod", label: "Ogród", services: "koszenie, aeracja, żywopłot, szklarnia" },
  paving: { cat: "mycie", label: "Kostka i taras", services: "mycie nawierzchni" },
  rental: { cat: "wynajem", label: "Wynajem", services: "przyczepka, osuszacz, agregat" },
};

function Tag({ x, y, zone, to, anchor = "start" }: { x: number; y: number; zone: Zone; to: [number, number]; anchor?: "start" | "end" }) {
  // width from the text itself so nothing runs out of the box (≈7.3 units per char at 13.5px)
  const w = Math.round(Math.max(zone.label.length * 11, zone.services.length * 7.3) + 30);
  const left = anchor === "end" ? x - w : x;
  // leader starts on the box edge nearest its zone, so it never crosses another label
  const sx = Math.min(Math.max(to[0], left), left + w);
  const sy = Math.min(Math.max(to[1], y - 30), y + 24);
  return (
    <g className={css.tag} aria-hidden>
      <line x1={sx} y1={sy} x2={to[0]} y2={to[1]} className={css.leader} />
      <circle cx={to[0]} cy={to[1]} r="5" className={css.pin} />
      <rect x={left} y={y - 30} width={w} height={54} rx="2" />
      <text x={left + 14} y={y - 6} className={css.tagTitle}>
        {zone.label}
      </text>
      <text x={left + 14} y={y + 13} className={css.tagText}>
        {zone.services}
      </text>
    </g>
  );
}

function ZoneLink({ id, children }: { id: keyof typeof ZONES; children: React.ReactNode }) {
  const z = ZONES[id];
  return (
    <a href={`/uslugi#${z.cat}`} className={css.zone} aria-label={`${z.label}: ${z.services}`}>
      <g filter="url(#cut-paper)">{children}</g>
    </a>
  );
}

export function HouseMap() {
  return (
    <section className={css.section} aria-labelledby="house-title">
      <div className="wrap">
        <div className={css.head}>
          <h2 id="house-title" className="section-title">
            Od dachu po podłogę. I jeszcze ogród.
          </h2>
          <p className={css.intro}>
            Zamiast pięciu firm — jeden telefon. Wskaż, która część domu potrzebuje pracy, a pokażemy, co możemy zrobić.
          </p>
        </div>

        <figure className={css.figure}>
          <svg viewBox="0 0 1200 640" className={css.svg} role="group" aria-label="Przekrój domu z usługami dla każdej części">
            <defs>
              <pattern id="hm-bricks" width="48" height="20" patternUnits="userSpaceOnUse">
                <rect width="48" height="20" fill="#dcd9cf" />
                <path d="M0 0H48M0 10H48M12 0V10M36 10V20" stroke="#121212" strokeWidth="1.6" />
              </pattern>
              <pattern id="hm-lawn" width="56" height="10" patternUnits="userSpaceOnUse">
                <rect width="28" height="10" fill="#f2b30a" />
                <rect x="28" width="28" height="10" fill="#d99d06" />
              </pattern>
              <pattern id="hm-planks" width="60" height="18" patternUnits="userSpaceOnUse">
                <rect width="60" height="18" fill="#ee4123" />
                <path d="M0 17.5H60M40 0V18" stroke="#121212" strokeWidth="1.5" opacity="0.5" />
              </pattern>
            </defs>

            {/* ground */}
            <rect x="0" y="540" width="1200" height="100" fill="#121212" />

            {/* GARDEN */}
            <ZoneLink id="garden">
              <g className={css.lift}>
                <rect x="40" y="470" width="300" height="70" fill="url(#hm-lawn)" />
                <rect x="58" y="360" width="210" height="112" rx="56" fill="#121212" />
                <circle cx="300" cy="330" r="44" fill="#f2b30a" stroke="#121212" strokeWidth="4" />
                <rect x="294" y="370" width="12" height="100" fill="#121212" />
              </g>
            </ZoneLink>

            {/* HOUSE: facade (left half, outside) */}
            <ZoneLink id="facade">
              <g className={css.lift}>
                <rect x="380" y="270" width="250" height="270" fill="#fafaf7" stroke="#121212" strokeWidth="4" />
                <rect x="420" y="320" width="70" height="80" fill="#1f3bd1" />
                <rect x="520" y="320" width="70" height="80" fill="#1f3bd1" />
                {/* graffiti tag on the wall, half washed off by a clean pass */}
                <path d="M410 470c20-30 40 20 60-10s30 25 55-5 35 20 60-12" fill="none" stroke="#ee4123" strokeWidth="8" strokeLinecap="round" />
              </g>
            </ZoneLink>

            {/* HOUSE: interior cut-away (right half) */}
            <ZoneLink id="interior">
              <g className={css.lift}>
                <rect x="630" y="270" width="250" height="270" fill="#f2efe6" stroke="#121212" strokeWidth="4" />
                <rect x="632" y="505" width="246" height="33" fill="url(#hm-planks)" />
                <rect x="790" y="370" width="64" height="135" fill="#1f3bd1" />
                <circle cx="842" cy="440" r="5" fill="#f2b30a" />
                <rect x="652" y="440" width="110" height="65" fill="#121212" />
                <rect x="652" y="430" width="110" height="12" fill="#6e6a4e" />
              </g>
            </ZoneLink>

            {/* walls being painted: roller stripe inside */}
            <ZoneLink id="walls">
              <g className={css.lift}>
                <rect x="652" y="292" width="122" height="120" fill="#ee4123" opacity="0.85" style={{ mixBlendMode: "multiply" }} />
                <rect x="748" y="300" width="14" height="46" fill="#121212" />
                <rect x="726" y="286" width="58" height="18" rx="3" fill="#f2b30a" stroke="#121212" strokeWidth="3" />
              </g>
            </ZoneLink>

            {/* ROOF with solar panels */}
            <ZoneLink id="roof">
              <g className={css.lift}>
                <path d="M350 274 L630 92 L910 274 Z" fill="#121212" />
                <path d="M690 150 L790 214 L742 214 L642 150 Z" fill="#1f3bd1" opacity="0.95" />
                <path d="M800 220 L870 264 L822 264 L752 220 Z" fill="#1f3bd1" opacity="0.95" />
                <rect x="452" y="140" width="34" height="70" fill="#121212" />
                <rect x="346" y="270" width="568" height="10" fill="#6e6a4e" />
              </g>
            </ZoneLink>

            {/* PAVING in front */}
            <ZoneLink id="paving">
              <g className={css.lift}>
                <path d="M360 540 H900 L960 600 H300 Z" fill="url(#hm-bricks)" />
                <path d="M300 600 L360 540 H520 L470 600 Z" fill="#6e6a4e" opacity="0.65" />
              </g>
            </ZoneLink>

            {/* RENTAL: trailer */}
            <ZoneLink id="rental">
              <g className={css.lift}>
                <rect x="960" y="430" width="190" height="80" fill="#1f3bd1" stroke="#121212" strokeWidth="4" />
                <path d="M960 490 H920" stroke="#121212" strokeWidth="8" strokeLinecap="round" />
                <circle cx="1055" cy="515" r="26" fill="#121212" />
                <circle cx="1055" cy="515" r="9" fill="#f2b30a" />
                <rect x="985" y="410" width="60" height="22" fill="#f2b30a" stroke="#121212" strokeWidth="3" />
              </g>
            </ZoneLink>

            {/* tags */}
            <Tag x={350} y={100} zone={ZONES.roof} anchor="end" to={[560, 160]} />
            <Tag x={40} y={258} zone={ZONES.garden} to={[140, 380]} />
            <Tag x={930} y={345} zone={ZONES.walls} to={[740, 340]} />
            <Tag x={1180} y={410} zone={ZONES.rental} anchor="end" to={[1090, 445]} />
            <Tag x={40} y={620} zone={ZONES.paving} to={[420, 570]} />
            <Tag x={355} y={185} zone={ZONES.facade} anchor="end" to={[455, 360]} />
            <Tag x={905} y={250} zone={ZONES.interior} to={[822, 400]} />
          </svg>
        </figure>

        <ul className={css.legend} aria-label="Usługi według części domu">
          {Object.entries(ZONES).map(([key, z]) => (
            <li key={key}>
              <Link href={`/uslugi#${z.cat}`}>
                <strong>{z.label}</strong> — {z.services}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
