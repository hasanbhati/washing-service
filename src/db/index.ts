import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

type DbInstance = ReturnType<typeof drizzle<typeof schema>>;

let _db: DbInstance | undefined;

function getDb(): DbInstance {
  if (_db) return _db;
  const url = process.env.DATABASE_URL ?? "file:data/local.db";
  if (url.startsWith("file:")) {
    const filePath = url.slice(5).split("?")[0];
    if (filePath && filePath !== ":memory:") {
      mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
    }
  }
  // Local: a SQLite file. Production: a hosted libSQL/Turso URL + token, same code.
  const client = createClient({
    url,
    authToken: process.env.DATABASE_AUTH_TOKEN,
  });
  _db = drizzle(client, { schema });
  return _db;
}

/** Lazy database handle so build-time route module imports never open SQLite prematurely. */
export const db: DbInstance = new Proxy({} as DbInstance, {
  get(_target, prop) {
    const target = getDb();
    const value = Reflect.get(target, prop, target);
    return typeof value === "function" ? value.bind(target) : value;
  },
});

export { schema };
