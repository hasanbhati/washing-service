import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Washing service — Jelenia Góra",
    short_name: "Washing service",
    lang: "pl",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#ee4123",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
