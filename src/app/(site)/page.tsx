import { getCatalog } from "@/lib/catalog";
import { business } from "@/lib/business";
import { getSiteUrl } from "@/lib/site-url";
import { Hero } from "@/components/home/Hero";
import { HouseMap } from "@/components/home/HouseMap";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { Realizations } from "@/components/home/Realizations";
import { Rentals } from "@/components/home/Rentals";
import { Contact, Review } from "@/components/home/Closing";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const catalog = await getCatalog();
  const rentals = catalog.find((c) => c.slug === "wynajem")?.services ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    telephone: business.phones.map((p) => p.href.replace("tel:", "")),
    email: business.email,
    address: { "@type": "PostalAddress", addressLocality: business.city, postalCode: business.postalCode, addressCountry: "PL" },
    areaServed: business.city,
    sameAs: [business.facebook],
    url: getSiteUrl(),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
      <Hero categories={catalog} />
      <HouseMap />
      <CategoryStrip catalog={catalog} />
      <Realizations />
      <Rentals services={rentals} onlinePayment={!!process.env.STRIPE_SECRET_KEY} />
      <Review />
      <Contact />
    </>
  );
}
