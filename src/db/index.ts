import "server-only";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

// Local: a SQLite file. Production: a hosted libSQL/Turso URL + token, same code.
const client = createClient({
  url: process.env.DATABASE_URL ?? "file:data/local.db",
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });
export { schema };
