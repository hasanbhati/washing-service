import { CartProvider } from "@/components/cart/CartProvider";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import "@/components/Logo.css";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <CartProvider>
      {/* Shared cut-paper edge: a slight hand-cut wobble for every illustration shape */}
      <svg width="0" height="0" aria-hidden focusable="false" style={{ position: "absolute" }}>
        <filter id="cut-paper" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="11" />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
      </svg>
      <a href="#tresc" className="skip-link">
        Przejdź do treści
      </a>
      <SiteHeader />
      <main id="tresc">{children}</main>
      <SiteFooter />
    </CartProvider>
  );
}
