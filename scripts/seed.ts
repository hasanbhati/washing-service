/**
 * Seeds categories, services and the first admin account.
 * Safe to re-run: existing rows (and the owner's edits to them) are left alone.
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run db:seed
 */
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import * as schema from "../src/db/schema";
import { seedCategories, seedServices } from "../src/db/seed-data";

const db = drizzle(
  createClient({ url: process.env.DATABASE_URL ?? "file:data/local.db", authToken: process.env.DATABASE_AUTH_TOKEN }),
  { schema },
);

async function main() {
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

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
    const existing = await db.select().from(schema.adminUsers).where(eq(schema.adminUsers.email, email));
    if (existing.length === 0) {
      await db.insert(schema.adminUsers).values({ email, passwordHash: await bcrypt.hash(password, 12) });
      console.log(`Admin created: ${email}`);
    } else {
      console.log(`Admin exists: ${email} (password unchanged)`);
    }
  } else {
    console.log("No ADMIN_EMAIL/ADMIN_PASSWORD set — skipped admin account.");
  }
  console.log(`Seeded ${cats.length} categories, ${rows.length} services (existing rows kept).`);
}

main().then(
  () => process.exit(0),
  (e) => {
    console.error(e);
    process.exit(1);
  },
);
