import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const services = (await getCatalog()).flatMap((c) => c.services);
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/uslugi`, changeFrequency: "weekly", priority: 0.9 },
    ...services.map((s) => ({ url: `${base}/uslugi/${s.slug}`, lastModified: s.updatedAt, priority: 0.7 })),
    { url: `${base}/regulamin`, priority: 0.2 },
    { url: `${base}/polityka-prywatnosci`, priority: 0.2 },
  ];
}
