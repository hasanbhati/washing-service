import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const services = (await getCatalog()).flatMap((c) => c.services);
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/uslugi`, changeFrequency: "weekly", priority: 0.9 },
    ...services.map((s) => ({ url: `${base}/uslugi/${s.slug}`, lastModified: s.updatedAt, priority: 0.7 })),
    { url: `${base}/regulamin`, priority: 0.2 },
    { url: `${base}/polityka-prywatnosci`, priority: 0.2 },
  ];
}
