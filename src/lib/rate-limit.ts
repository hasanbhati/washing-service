import "server-only";
import { eq, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { db, schema } from "@/db";

/** Fixed-window limiter stored in the database, so it survives restarts and works across instances. */
export async function hitRateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const [row] = await db
    .insert(schema.rateLimits)
    .values({ key, count: 1, windowStart: now })
    .onConflictDoUpdate({
      target: schema.rateLimits.key,
      set: {
        count: sql`case when ${schema.rateLimits.windowStart} <= ${now - windowSeconds} then 1 else ${schema.rateLimits.count} + 1 end`,
        windowStart: sql`case when ${schema.rateLimits.windowStart} <= ${now - windowSeconds} then ${now} else ${schema.rateLimits.windowStart} end`,
      },
    })
    .returning();
  return row.count > limit;
}

export async function clearRateLimit(key: string) {
  await db.delete(schema.rateLimits).where(eq(schema.rateLimits.key, key));
}

export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}
