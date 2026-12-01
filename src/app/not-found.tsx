import Link from "next/link";
import { Symbol } from "@/components/Logo";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", background: "var(--vermilion)", padding: "var(--s-6)" }}>
      <div style={{ display: "grid", gap: "var(--s-5)", justifyItems: "start", maxWidth: "36rem" }}>
        <Symbol className="nf-mark" />
        <h1 style={{ fontSize: "var(--step-4)" }}>Tu jeszcze nie sprzątaliśmy.</h1>
        <p style={{ fontSize: "var(--step-1)" }}>Tej strony nie ma. Sprawdź adres albo wróć do usług.</p>
        <Link href="/uslugi" className="btn">
          Zobacz usługi
        </Link>
      </div>
    </main>
  );
}
