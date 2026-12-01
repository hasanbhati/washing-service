import type { Metadata } from "next";
import { business } from "@/lib/business";
import css from "../legal.module.css";

export const metadata: Metadata = { title: "Regulamin", alternates: { canonical: "/regulamin" } };

export default function TermsPage() {
  return (
    <div className={`wrap ${css.page}`}>
      <h1>Regulamin</h1>
      <p className={css.draft}>Wersja robocza — przed uruchomieniem sprzedaży online właściciel uzupełnia dane firmy i zasady (najlepiej z prawnikiem).</p>
      <h2>Sprzedawca</h2>
      <p>Washing service, {business.city}. Kontakt: {business.email}, tel. {business.phones[0].display}. [Pełna nazwa firmy, adres i NIP — do uzupełnienia.]</p>
      <h2>Zamówienia i płatności</h2>
      <ul>
        <li>Przez stronę można zamówić wynajem sprzętu i usługi z podaną ceną. Pozostałe usługi wyceniamy indywidualnie na zapytanie.</li>
        <li>Ceny są cenami brutto w złotych. Cena w zamówieniu jest pobierana z cennika w chwili jego złożenia.</li>
        <li>Płatność online obsługuje Stripe. Gdy płatność online jest wyłączona, płatność następuje przy odbiorze lub realizacji.</li>
      </ul>
      <h2>Wynajem sprzętu</h2>
      <ul>
        <li>Cena wynajmu jest liczona za dobę. Kaucja zwrotna wynosi tyle, ile podano przy sprzęcie, i nie jest pobierana online.</li>
        <li>Transport sprzętu jest płatny dodatkowo i wyceniany osobno.</li>
        <li>[Zasady odbioru, zwrotu, uszkodzeń i zwrotu kaucji — do uzupełnienia.]</li>
      </ul>
      <h2>Odstąpienie i reklamacje</h2>
      <p>[Zasady odstąpienia od umowy dla konsumentów, terminy i tryb reklamacji — do uzupełnienia zgodnie z ustawą o prawach konsumenta.]</p>
    </div>
  );
}
