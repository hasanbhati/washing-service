import "server-only";
import { db, schema } from "@/db";

export async function audit(adminId: number, action: string, entity: string, entityId?: string | number, detail = "") {
  await db.insert(schema.auditLog).values({ adminId, action, entity, entityId: entityId?.toString(), detail });
}
