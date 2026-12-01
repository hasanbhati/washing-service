import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { Symbol } from "@/components/Logo";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Logowanie" };

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: "var(--s-5)", background: "var(--ultra)" }}>
      <div style={{ width: "min(100%, 26rem)", background: "var(--paper)", border: "2px solid var(--ink)", padding: "var(--s-6)", boxShadow: "0 30px 50px -28px rgb(0 0 0 / .6)" }}>
        <Symbol className="nf-mark" />
        <h1 style={{ fontSize: "var(--step-2)", margin: "var(--s-4) 0 var(--s-5)" }}>Panel Washing service</h1>
        <LoginForm />
      </div>
    </main>
  );
}
