import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Panel", template: "%s — Panel Washing service" },
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }: LayoutProps<"/admin">) {
  return children;
}
