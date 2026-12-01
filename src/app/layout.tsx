import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Onest } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Washing service — mycie, malowanie, ogród i montaż | Jelenia Góra",
    template: "%s | Washing service Jelenia Góra",
  },
  description:
    "Jedna ekipa do całego domu w Jeleniej Górze: mycie dachów, elewacji i kostki, usuwanie graffiti, malowanie, ogród, montaż podłóg, kuchni i drzwi oraz wynajem sprzętu.",
  openGraph: { type: "website", locale: "pl_PL", siteName: "Washing service" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ee4123",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${bricolage.variable} ${onest.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
