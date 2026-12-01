"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "../admin.module.css";

export function AdminNav({ counts }: { counts: { quotes: number; orders: number } }) {
  const path = usePathname();
  const items = [
    { href: "/admin", label: "Pulpit", exact: true },
    { href: "/admin/uslugi", label: "Usługi i ceny" },
    { href: "/admin/zamowienia", label: "Zamówienia", n: counts.orders },
    { href: "/admin/zapytania", label: "Zapytania", n: counts.quotes },
  ];
  return (
    <nav aria-label="Panel">
      <ul className={css.nav}>
        {items.map((i) => {
          const active = i.exact ? path === i.href : path.startsWith(i.href);
          return (
            <li key={i.href}>
              <Link href={i.href} className={css.navLink} aria-current={active ? "page" : undefined}>
                {i.label}
                {i.n ? (
                  <span className={css.count}>
                    {i.n}
                    <span className="visually-hidden"> nowych</span>
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
