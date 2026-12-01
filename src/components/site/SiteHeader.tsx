"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/cart/CartProvider";
import { primaryPhone } from "@/lib/business";
import css from "./SiteHeader.module.css";

const NAV = [
  { href: "/", label: "Strona główna" },
  { href: "/uslugi", label: "Usługi" },
  { href: "/regulamin", label: "Regulamin" },
  { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
];

export function SiteHeader() {
  const { count, ready, lastAdded } = useCart();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    // close the menu after navigation (render-time update, no effect needed)
    setMenuPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={css.header}>
      <div className={`wrap ${css.bar}`}>
        <Link href="/" className={css.home} aria-label="Washing service — strona główna">
          <Logo />
        </Link>

        <nav aria-label="Główna" className={css.nav} data-open={open}>
          <ul id="menu" className={css.list}>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={css.link} aria-current={pathname === n.href ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={css.actions}>
          <a href={primaryPhone.href} className={`btn btn--sm ${css.call}`} aria-label={`Zadzwoń: ${primaryPhone.display}`}>
            <PhoneIcon />
            <span className={css.callText}>{primaryPhone.display}</span>
          </a>
          <Link href="/koszyk" className={css.cart} aria-label={`Koszyk, ${ready ? count : 0} pozycji`}>
            {/* re-keyed on every add so the bump animation replays */}
            <span key={lastAdded?.at ?? 0} className={lastAdded ? css.bump : undefined}>
              <CartIcon />
            </span>
            {ready && count > 0 ? <span className={`${css.badge} tabular`}>{count}</span> : null}
          </Link>
          <button
            type="button"
            className={css.menuBtn}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="visually-hidden">{open ? "Zamknij menu" : "Otwórz menu"}</span>
            <span className={css.burger} aria-hidden data-open={open} />
          </button>
        </div>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round">
      <path d="M3 4h2.5l2.2 11h10.6L20.5 7H7" />
      <circle cx="9.5" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
