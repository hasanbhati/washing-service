"use client";

import Link from "next/link";
import { useActionState, useId } from "react";
import { requestQuote } from "@/app/actions/shop";
import type { FormResult } from "@/lib/forms";

function Err({ id, msgs }: { id: string; msgs?: string[] }) {
  return msgs?.length ? (
    <p id={id} className="field-error">
      {msgs[0]}
    </p>
  ) : null;
}

export function QuoteForm({ serviceId, serviceName, compact = false }: { serviceId?: number; serviceName?: string; compact?: boolean }) {
  const [state, action, pending] = useActionState<FormResult, FormData>(requestQuote, undefined);
  const uid = useId();
  const v = state?.values ?? {};
  const e = state?.errors ?? {};
  const f = (name: string) => ({
    id: `${uid}-${name}`,
    name,
    defaultValue: v[name] ?? "",
    "aria-invalid": e[name] ? true : undefined,
    "aria-describedby": e[name] ? `${uid}-${name}-err` : undefined,
  });

  if (state?.ok) {
    return (
      <div className="form-status form-status--ok" role="status">
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} noValidate style={{ display: "grid", gap: "var(--s-4)" }}>
      {serviceId ? <input type="hidden" name="serviceId" value={serviceId} /> : null}
      {/* honeypot */}
      <div aria-hidden style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor={`${uid}-website`}>Strona www</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state?.message && !state.ok ? (
        <p className="form-status form-status--error" role="alert">
          {state.message}
        </p>
      ) : null}

      <div style={{ display: "grid", gap: "var(--s-4)", gridTemplateColumns: compact ? "1fr" : "repeat(auto-fit, minmax(14rem, 1fr))" }}>
        <div className="field">
          <label htmlFor={`${uid}-name`}>Imię</label>
          <input {...f("name")} autoComplete="name" required />
          <Err id={`${uid}-name-err`} msgs={e.name} />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-phone`}>Telefon</label>
          <input {...f("phone")} type="tel" autoComplete="tel" inputMode="tel" required />
          <Err id={`${uid}-phone-err`} msgs={e.phone} />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-email`}>E-mail (opcjonalnie)</label>
          <input {...f("email")} type="email" autoComplete="email" />
          <Err id={`${uid}-email-err`} msgs={e.email} />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-address`}>Miejscowość lub adres (opcjonalnie)</label>
          <input {...f("address")} maxLength={240} autoComplete="street-address" />
          <Err id={`${uid}-address-err`} msgs={e.address} />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${uid}-message`}>{serviceName ? `Co trzeba zrobić? (${serviceName})` : "Co trzeba zrobić?"}</label>
        <textarea {...f("message")} required placeholder="Np. mycie dachu z dachówki, ok. 120 m², dom jednorodzinny." />
        <Err id={`${uid}-message-err`} msgs={e.message} />
      </div>
      <label className="check">
        <input
          type="checkbox"
          name="consent"
          defaultChecked={v.consent === "on"}
          aria-invalid={e.consent ? true : undefined}
          aria-describedby={e.consent ? `${uid}-consent-err` : undefined}
        />
        <span>
          Zgadzam się na kontakt w sprawie wyceny. Szczegóły w <Link href="/polityka-prywatnosci">polityce prywatności</Link>.
        </span>
      </label>
      <Err id={`${uid}-consent-err`} msgs={e.consent} />
      <div>
        <button type="submit" className="btn btn--mustard" disabled={pending}>
          {pending ? "Wysyłanie…" : "Wyślij zapytanie"}
        </button>
      </div>
    </form>
  );
}
