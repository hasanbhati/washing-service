import type { Metadata } from "next";
import { CheckoutView } from "./CheckoutView";

export const metadata: Metadata = { title: "Koszyk", robots: { index: false } };

export default async function CartPage({ searchParams }: PageProps<"/koszyk">) {
  const cancelled = (await searchParams).anulowano === "1";
  return <CheckoutView cancelled={cancelled} onlinePayment={!!process.env.STRIPE_SECRET_KEY} />;
}
