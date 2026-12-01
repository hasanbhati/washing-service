import { QuoteForm } from "@/components/forms/QuoteForm";
import { business } from "@/lib/business";
import css from "./Closing.module.css";

export function Review() {
  return (
    <section className={css.review} aria-labelledby="review-title">
      <div className={`wrap ${css.reviewInner}`}>
        <h2 id="review-title" className="visually-hidden">
          Opinia klienta
        </h2>
        <figure className={css.quote}>
          <blockquote>
            <p>„Konkretni i bardzo profesjonalni panowie, godni polecenia.”</p>
          </blockquote>
          <figcaption>
            Małgorzata Chmiel, opinia na Facebooku, 10 maja 2026 ·{" "}
            <a href={`${business.facebook}&sk=reviews`} target="_blank" rel="noopener">
              zobacz opinie<span className="visually-hidden"> (otwiera się w nowej karcie)</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="kontakt" className={`${css.contact} on-ultra grain`} aria-labelledby="contact-title">
      <div className={`wrap ${css.contactGrid}`}>
        <div className={css.contactCopy}>
          <h2 id="contact-title" className={css.contactTitle}>
            Zadzwoń albo napisz. Wycenimy Twoje zlecenie.
          </h2>
          <ul className={css.phones}>
            {business.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className={`${css.phone} tabular`}>
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
          <p className={css.mail}>
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </p>
          <p className={css.note}>
            Jelenia Góra. Wystawiamy faktury VAT.
          </p>
        </div>
        <div className={css.formCard}>
          <h3 className={css.formTitle}>Zapytaj o wycenę</h3>
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
