"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { saveService } from "@/app/actions/admin";
import type { Category, Service } from "@/db/schema";
import { PRICE_TYPES } from "@/db/schema";
import type { FormResult } from "@/lib/forms";
import { PRICE_TYPE_LABEL } from "../labels";
import css from "../../admin.module.css";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/ł/g, "l")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

const zl = (grosze: number | null | undefined) => (grosze == null ? "" : (grosze / 100).toFixed(2).replace(/\.00$/, "").replace(".", ","));

export function ServiceForm({ service, categories }: { service?: Service; categories: Category[] }) {
  const [state, action, pending] = useActionState<FormResult, FormData>(saveService, undefined);
  const v = state?.values;
  const e = state?.errors ?? {};
  const [name, setName] = useState(v?.name ?? service?.name ?? "");
  const [slug, setSlug] = useState(v?.slug ?? service?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!service);
  const [priceType, setPriceType] = useState(v?.priceType ?? service?.priceType ?? "quote");
  const [preview, setPreview] = useState<string | null>(service?.imagePath ?? null);

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const err = (k: string) =>
    e[k]?.[0] ? (
      <p id={`${k}-err`} className="field-error">
        {e[k]![0]}
      </p>
    ) : null;
  const inv = (k: string) => (e[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  return (
    <form action={action} className={css.panel}>
      {service ? <input type="hidden" name="id" value={service.id} /> : null}
      {state?.message ? (
        <p className="form-status form-status--error" role="alert" style={{ marginBottom: "var(--s-5)" }}>
          {state.message}
        </p>
      ) : null}

      <div className={css.formGrid}>
        <div className="field">
          <label htmlFor="name">Nazwa usługi</label>
          <input
            id="name"
            name="name"
            maxLength={120}
            value={name}
            onChange={(ev) => {
              setName(ev.target.value);
              if (!slugTouched) setSlug(slugify(ev.target.value));
            }}
            required
            {...inv("name")}
          />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="categoryId">Dział</label>
          <select id="categoryId" name="categoryId" defaultValue={v?.categoryId ?? service?.categoryId ?? ""} required {...inv("categoryId")}>
            <option value="" disabled>
              Wybierz…
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {err("categoryId")}
        </div>

        <div className="field">
          <label htmlFor="slug">Adres strony</label>
          <input
            id="slug"
            name="slug"
            maxLength={80}
            value={slug}
            onChange={(ev) => {
              setSlug(ev.target.value);
              setSlugTouched(true);
            }}
            required
            {...inv("slug")}
          />
          <p className={css.hint}>/uslugi/{slug || "…"}</p>
          {err("slug")}
        </div>
        <div className="field">
          <label htmlFor="code">Kod w katalogu</label>
          <input id="code" name="code" defaultValue={v?.code ?? service?.code ?? ""} placeholder="np. MY-08" required {...inv("code")} />
          {err("code")}
        </div>

        <div className={`field ${css.full}`}>
          <label htmlFor="summary">Krótki opis (na karcie usługi)</label>
          <input id="summary" name="summary" maxLength={160} defaultValue={v?.summary ?? service?.summary ?? ""} required {...inv("summary")} />
          {err("summary")}
        </div>
        <div className={`field ${css.full}`}>
          <label htmlFor="description">Pełny opis</label>
          <textarea id="description" name="description" maxLength={3000} rows={5} defaultValue={v?.description ?? service?.description ?? ""} required {...inv("description")} />
          {err("description")}
        </div>

        <div className="field">
          <label htmlFor="priceType">Rodzaj ceny</label>
          <select id="priceType" name="priceType" value={priceType} onChange={(ev) => setPriceType(ev.target.value as typeof priceType)}>
            {PRICE_TYPES.map((t) => (
              <option key={t} value={t}>
                {PRICE_TYPE_LABEL[t]}
              </option>
            ))}
          </select>
          <p className={css.hint}>Online można kupić tylko usługi z ceną stałą lub za dobę.</p>
        </div>
        <div className="field">
          <label htmlFor="price">Cena brutto (zł)</label>
          <input
            id="price"
            name="price"
            inputMode="decimal"
            disabled={priceType === "quote"}
            defaultValue={v?.price ?? zl(service?.price)}
            placeholder={priceType === "quote" ? "do ustalenia" : "np. 250"}
            {...inv("price")}
          />
          {err("price")}
        </div>
        <div className="field">
          <label htmlFor="unit">Jednostka</label>
          <input id="unit" name="unit" maxLength={20} list="units" defaultValue={v?.unit ?? service?.unit ?? "usługa"} required />
          <datalist id="units">
            <option value="usługa" />
            <option value="m²" />
            <option value="mb" />
            <option value="szt." />
            <option value="doba" />
          </datalist>
        </div>
        <div className="field">
          <label htmlFor="deposit">Kaucja zwrotna (zł, opcjonalnie)</label>
          <input id="deposit" name="deposit" inputMode="decimal" defaultValue={v?.deposit ?? zl(service?.deposit)} {...inv("deposit")} />
          {err("deposit")}
        </div>

        <div className="field">
          <label htmlFor="image">Zdjęcie (JPG, PNG, WebP, do 5 MB)</label>
          <input
            id="image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={(ev) => {
              const f = ev.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
            {...inv("image")}
          />
          {err("image")}
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element -- local preview of an unsaved upload
            <img src={preview} alt="" className={css.preview} />
          ) : null}
          {service?.imagePath ? (
            <label className="check">
              <input type="checkbox" name="removeImage" /> Usuń obecne zdjęcie
            </label>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="imageAlt">Opis zdjęcia dla niewidomych</label>
          <input id="imageAlt" name="imageAlt" maxLength={200} defaultValue={v?.imageAlt ?? service?.imageAlt ?? ""} placeholder="np. Umyta kostka brukowa przed domem" />
          <p className={css.hint}>Opisz, co widać na zdjęciu.</p>
        </div>

        <label className={`check ${css.full}`}>
          <input type="checkbox" name="active" defaultChecked={v ? v.active === "on" : (service?.active ?? true)} />
          <span>Widoczna na stronie</span>
        </label>
      </div>

      <div className={css.formActions}>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Zapisywanie…" : service ? "Zapisz zmiany" : "Dodaj usługę"}
        </button>
        <Link href="/admin/uslugi" className="btn btn--ghost">
          Anuluj
        </Link>
        {service ? (
          <Link href={`/uslugi/${service.slug}`} target="_blank" className="btn btn--ghost">
            Zobacz na stronie
          </Link>
        ) : null}
      </div>
    </form>
  );
}
