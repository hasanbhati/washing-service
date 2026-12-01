import "server-only";
import { asc, eq, and, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { ensureDbReady } from "@/db/bootstrap";
import type { Category, Service } from "@/db/schema";

export type CategoryWithServices = Category & { services: Service[] };

export async function getCatalog({ includeHidden = false } = {}): Promise<CategoryWithServices[]> {
  await ensureDbReady();
  const [cats, svcs] = await Promise.all([
    db.select().from(schema.categories).orderBy(asc(schema.categories.sortOrder)),
    db
      .select()
      .from(schema.services)
      .where(includeHidden ? undefined : eq(schema.services.active, true))
      .orderBy(asc(schema.services.sortOrder), asc(schema.services.id)),
  ]);
  return cats.map((c) => ({ ...c, services: svcs.filter((s) => s.categoryId === c.id) }));
}

export async function getService(slug: string) {
  await ensureDbReady();
  const [row] = await db
    .select({ service: schema.services, category: schema.categories })
    .from(schema.services)
    .innerJoin(schema.categories, eq(schema.services.categoryId, schema.categories.id))
    .where(and(eq(schema.services.slug, slug), eq(schema.services.active, true)));
  return row ?? null;
}

export async function getServicesByIds(ids: number[]) {
  if (ids.length === 0) return [];
  return db.select().from(schema.services).where(inArray(schema.services.id, ids));
}
