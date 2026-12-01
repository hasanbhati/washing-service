import type { Metadata } from "next";
import { business } from "@/lib/business";
import css from "../legal.module.css";

export const metadata: Metadata = { title: "Polityka prywatności", alternates: { canonical: "/polityka-prywatnosci" } };

export default function PrivacyPage() {
  return (
    <div className={`wrap ${css.page}`}>
      <h1>Polityka prywatności</h1>
      <p className={css.draft}>Wersja robocza — przed uruchomieniem strony właściciel uzupełnia dane firmy i zatwierdza treść (najlepiej z prawnikiem).</p>
      <h2>Kto przetwarza dane</h2>
      <p>
        Administratorem danych jest Washing service, {business.city}. Kontakt: {business.email}, tel. {business.phones[0].display}. [Pełna nazwa firmy, adres i NIP — do uzupełnienia.]
      </p>
      <h2>Jakie dane i po co</h2>
      <ul>
        <li>Formularz wyceny: imię, telefon, opcjonalnie e-mail i adres — żeby odpowiedzieć na zapytanie i przygotować wycenę.</li>
        <li>Zamówienie: imię i nazwisko, telefon, e-mail, adres, termin, NIP przy fakturze — żeby zrealizować zamówienie i wystawić dokument sprzedaży.</li>
        <li>Płatności obsługuje Stripe. Nie przechowujemy danych kart płatniczych.</li>
      </ul>
      <h2>Jak długo</h2>
      <p>Zapytania przechowujemy do zakończenia rozmowy o zleceniu, zamówienia — przez okres wymagany przepisami podatkowymi. [Do potwierdzenia przez właściciela.]</p>
      <h2>Pliki cookie</h2>
      <p>Strona nie używa cookie reklamowych ani analitycznych. Koszyk jest zapisywany w pamięci przeglądarki na Twoim urządzeniu. Panel administratora używa jednego niezbędnego cookie sesji.</p>
      <h2>Twoje prawa</h2>
      <p>Masz prawo do dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz sprzeciwu, a także skargi do Prezesa UODO. Napisz: {business.email}.</p>
    </div>
  );
}
