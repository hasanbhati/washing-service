"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { checkout } from "@/app/actions/shop";
import { useCart } from "@/components/cart/CartProvider";
import { warsawToday, type FormResult } from "@/lib/forms";
import { formatPLN, qtyUnit } from "@/lib/pricing";
import css from "./koszyk.module.css";

export function CheckoutView({ cancelled, onlinePayment }: { cancelled: boolean; onlinePayment: boolean }) {
  const { items, ready, setQuantity, remove } = useCart();
  const [state, action, pending] = useActionState<FormResult, FormData>(checkout, undefined);
  const [invoice, setInvoice] = useState(false);
  const v = state?.values ?? {};
  const e = state?.errors ?? {};
  const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const deposits = items.reduce((s, i) => s + i.deposit, 0);
  const today = warsawToday();

  const field = (name: string) => ({
    id: `co-${name}`,
    name,
    defaultValue: v[name] ?? "",
    "aria-invalid": e[name] ? true : undefined,
    "aria-describedby": e[name] ? `co-${name}-err` : undefined,
  });
  const err = (name: string) =>
    e[name]?.[0] ? (
      <p id={`co-${name}-err`} className="field-error">
        {e[name]![0]}
      </p>
    ) : null;

  if (!ready) return <div className={`wrap ${css.page}`} aria-busy="true" />;

  if (items.length === 0) {
    return (
      <div className={`wrap ${css.page}`}>
        <h1 className={css.title}>Koszyk jest pusty</h1>
        <p className={css.lead}>Wynajem sprzętu i usługi z ceną dodasz do koszyka na stronie usług. Pozostałe prace wyceniamy na zapytanie.</p>
        <Link href="/uslugi" className="btn">
          Zobacz usługi i ceny
        </Link>
      </div>
    );
  }

  return (
    <div className={`wrap ${css.page}`}>
      <h1 className={css.title}>Koszyk</h1>
      {cancelled ? (
        <p className="form-status form-status--error" role="status">
          Płatność została przerwana. Twoje zamówienie nie zostało opłacone — możesz spróbować ponownie.
        </p>
      ) : null}

      <div className={css.grid}>
        <section aria-labelledby="items-title">
          <h2 id="items-title" className={css.h2}>
            Pozycje
          </h2>
          <ul className={css.items}>
            {items.map((i) => (
              <li key={i.serviceId} className={css.item}>
                <div>
                  <Link href={`/uslugi/${i.slug}`} className={css.itemName}>
                    {i.name}
                  </Link>
                  <p className={css.itemMeta}>
                    {formatPLN(i.unitPrice)} / {i.unit}
                    {i.deposit ? ` · kaucja ${formatPLN(i.deposit)}` : ""}
                  </p>
                </div>
                <div className={css.qty}>
                  <button type="button" onClick={() => setQuantity(i.serviceId, i.quantity - 1)} disabled={i.quantity <= 1} aria-label={`Mniej: ${i.name}`}>
                    −
                  </button>
                  <label className="visually-hidden" htmlFor={`q-${i.serviceId}`}>
                    Liczba ({i.unit}): {i.name}
                  </label>
                  <input
                    id={`q-${i.serviceId}`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={30}
                    value={i.quantity}
                    onChange={(ev) => setQuantity(i.serviceId, Number(ev.target.value))}
                    className="tabular"
                  />
                  <button type="button" onClick={() => setQuantity(i.serviceId, i.quantity + 1)} disabled={i.quantity >= 30} aria-label={`Więcej: ${i.name}`}>
                    +
                  </button>
                  <span className={css.unit}>{qtyUnit(i.quantity, i.unit).replace(/^\d+ /, "")}</span>
                </div>
                <p className={`${css.lineTotal} tabular`}>{formatPLN(i.unitPrice * i.quantity)}</p>
                <button type="button" className={css.remove} onClick={() => remove(i.serviceId)}>
                  Usuń<span className="visually-hidden"> {i.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <dl className={css.totals}>
            <div>
              <dt>Razem do zapłaty</dt>
              <dd className="tabular">{formatPLN(total)}</dd>
            </div>
            {deposits ? (
              <div className={css.depositRow}>
                <dt>Kaucja zwrotna (nie jest pobierana online)</dt>
                <dd className="tabular">{formatPLN(deposits)}</dd>
              </div>
            ) : null}
          </dl>
          <p className={css.note}>Ceny są pobierane z cennika przy składaniu zamówienia. Transport sprzętu wyceniamy osobno.</p>
        </section>

        <section aria-labelledby="form-title" className={css.formCard}>
          <h2 id="form-title" className={css.h2}>
            Twoje dane
          </h2>
          <form action={action} noValidate className={css.form}>
            <input type="hidden" name="cart" value={JSON.stringify(items.map((i) => ({ serviceId: i.serviceId, quantity: i.quantity })))} />
            {state?.message ? (
              <p className="form-status form-status--error" role="alert">
                {state.message}
              </p>
            ) : null}
            <div className="field">
              <label htmlFor="co-customerName">Imię i nazwisko</label>
              <input {...field("customerName")} autoComplete="name" />
              {err("customerName")}
            </div>
            <div className={css.row2}>
              <div className="field">
                <label htmlFor="co-phone">Telefon</label>
                <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" />
                {err("phone")}
              </div>
              <div className="field">
                <label htmlFor="co-email">E-mail</label>
                <input {...field("email")} type="email" autoComplete="email" />
                {err("email")}
              </div>
            </div>
            <div className="field">
              <label htmlFor="co-address">Adres (odbiór sprzętu lub miejsce realizacji)</label>
              <input {...field("address")} autoComplete="street-address" />
              {err("address")}
            </div>
            <div className="field">
              <label htmlFor="co-preferredDate">Od kiedy?</label>
              <input {...field("preferredDate")} type="date" min={today} />
              {err("preferredDate")}
            </div>
            <div className="field">
              <label htmlFor="co-notes">Uwagi (opcjonalnie)</label>
              <textarea {...field("notes")} maxLength={1000} rows={3} />
              {err("notes")}
            </div>
            <label className="check">
              <input type="checkbox" name="wantsInvoice" checked={invoice} onChange={(ev) => setInvoice(ev.target.checked)} />
              <span>Chcę fakturę VAT</span>
            </label>
            {invoice ? (
              <div className="field">
                <label htmlFor="co-nip">NIP</label>
                <input {...field("nip")} inputMode="numeric" />
                {err("nip")}
              </div>
            ) : null}
            <label className="check">
              <input
                type="checkbox"
                name="consent"
                defaultChecked={v.consent === "on"}
                aria-invalid={e.consent ? true : undefined}
                aria-describedby={e.consent ? "co-consent-err" : undefined}
              />
              <span>
                Akceptuję <Link href="/regulamin">regulamin</Link> i <Link href="/polityka-prywatnosci">politykę prywatności</Link>.
              </span>
            </label>
            {err("consent")}
            <button type="submit" className="btn btn--ultra" disabled={pending}>
              {pending ? "Przetwarzanie…" : onlinePayment ? `Zamawiam i płacę ${formatPLN(total)}` : "Zamawiam"}
            </button>
            <p className={css.note}>
              {onlinePayment
                ? "Płatność odbywa się na bezpiecznej stronie Stripe (karta, BLIK, Przelewy24)."
                : "Płatność online nie jest jeszcze włączona — zapłacisz przy odbiorze lub realizacji. Potwierdzimy zamówienie telefonicznie."}
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
