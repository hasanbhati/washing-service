import "server-only";
import path from "node:path";
import bcrypt from "bcryptjs";
import { count, eq } from "drizzle-orm";
import { migrate } from "drizzle-orm/libsql/migrator";
import { db, schema } from "./index";
import { seedCategories, seedServices } from "./seed-data";

let readyPromise: Promise<void> | undefined;

async function runSetup() {
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });

  const [{ n: existingCategories }] = await db.select({ n: count() }).from(schema.categories);
  if (existingCategories === 0) {
    await db.insert(schema.categories).values([...seedCategories]).onConflictDoNothing();
    const cats = await db.select().from(schema.categories);
    const catId = new Map(cats.map((c) => [c.slug, c.id]));

    const rows = seedServices.map((s, i) => ({
      slug: s.slug,
      code: s.code,
      categoryId: catId.get(s.category)!,
      name: s.name,
      summary: s.summary,
      description: s.description,
      priceType: s.priceType,
      price: s.price ?? null,
      unit: s.unit,
      deposit: s.deposit ?? null,
      imagePath: s.imagePath ?? null,
      imageAlt: s.imageAlt ?? "",
      sortOrder: i,
    }));
    await db.insert(schema.services).values(rows).onConflictDoNothing();
  }

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 12) {
      console.warn("ADMIN_PASSWORD must be at least 12 characters — skipped auto-creating admin user.");
    } else {
      const existing = await db.select({ id: schema.adminUsers.id }).from(schema.adminUsers).where(eq(schema.adminUsers.email, email));
      if (existing.length === 0) {
        await db.insert(schema.adminUsers).values({ email, passwordHash: await bcrypt.hash(password, 12) });
      }
    }
  }
}

/** Runs Drizzle migrations and initial seeding once per server process (idempotent). */
export function ensureDbReady(): Promise<void> {
  if (!readyPromise) {
    readyPromise = runSetup().catch((err) => {
      readyPromise = undefined;
      throw err;
    });
  }
  return readyPromise;
}

