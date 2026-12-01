"use server";

import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import bcrypt from "bcryptjs";
import { and, asc, eq, gt, lt, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { db, schema } from "@/db";
import { ORDER_STATUSES, PRICE_TYPES, QUOTE_STATUSES } from "@/db/schema";
import { audit } from "@/lib/audit";
import { fieldErrors, type FormResult } from "@/lib/forms";
import { clearRateLimit, clientIp, hitRateLimit } from "@/lib/rate-limit";
import { createSession, deleteSession, getSession, requireAdmin } from "@/lib/session";

// A real hash so unknown emails take the same time as wrong passwords.
const DUMMY_HASH = "$2b$12$yYRi6PxVpvBEm13uxuOLouNpe4v5CUx./cBOSRVruJCpv6OwC8.Ay";

export async function login(_prev: FormResult, formData: FormData): Promise<FormResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const values = { email };
  if (!email || !password) return { values, message: "Podaj e-mail i hasło." };

  const ipKey = `login-ip:${await clientIp()}`;
  const emailKey = `login-email:${email}`;
  const [ipBlocked, emailBlocked] = [await hitRateLimit(ipKey, 20, 900), await hitRateLimit(emailKey, 5, 900)];
  if (ipBlocked || emailBlocked) return { values, message: "Za dużo nieudanych prób. Spróbuj ponownie za 15 minut." };

  const [user] = await db.select().from(schema.adminUsers).where(eq(schema.adminUsers.email, email));
  const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok) {
    await audit(0, "login_failed", "admin", undefined, email);
    return { values, message: "Nieprawidłowy e-mail lub hasło." };
  }
  await clearRateLimit(emailKey);
  await createSession({ adminId: user.id, email: user.email });
  await audit(user.id, "login", "admin", user.id);
  redirect("/admin");
}

export async function logout() {
  const s = await getSession();
  if (s) await audit(s.adminId, "logout", "admin", s.adminId);
  await deleteSession();
  redirect("/admin/logowanie");
}

const zl = (v: unknown) => {
  const s = String(v ?? "").trim().replace(",", ".");
  if (s === "") return null;
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n * 100) : NaN;
};

const ServiceSchema = z
  .object({
    id: z.coerce.number().int().positive().optional(),
    name: z.string().trim().min(2, { error: "Nazwa jest wymagana." }).max(120),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, { error: "Tylko małe litery, cyfry i myślniki, np. mycie-dachu." })
      .max(80),
    code: z.string().trim().toUpperCase().regex(/^[A-Z]{2}-\d{2}$/, { error: "Format: XX-00, np. MY-08." }),
    categoryId: z.coerce.number().int().positive({ error: "Wybierz kategorię." }),
    summary: z.string().trim().min(5, { error: "Krótki opis jest wymagany." }).max(160),
    description: z.string().trim().min(10, { error: "Opis jest wymagany." }).max(3000),
    priceType: z.enum(PRICE_TYPES),
    price: z.number().int().nonnegative({ error: "Cena nie może być ujemna." }).nullable(),
    unit: z.string().trim().min(1).max(20),
    deposit: z.number().int().nonnegative().nullable(),
    imageAlt: z.string().trim().max(200).default(""),
    active: z.boolean(),
  })
  .refine((d) => d.priceType === "quote" || (d.price != null && d.price > 0), {
    error: "Podaj cenę albo wybierz „Cena do ustalenia”.",
    path: ["price"],
  });

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const IMAGE_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

const UPLOADS_DIR = path.resolve(process.cwd(), "public", "uploads");

async function saveImage(file: File): Promise<string | { error: string }> {
  const ext = IMAGE_TYPES[file.type];
  if (!ext) return { error: "Dozwolone formaty: JPG, PNG, WebP, AVIF." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "Zdjęcie może mieć maksymalnie 5 MB." };
  const bytes = Buffer.from(await file.arrayBuffer());
  const magic = bytes.subarray(0, 12).toString("hex");
  const looksRight =
    (ext === "jpg" && magic.startsWith("ffd8ff")) ||
    (ext === "png" && magic.startsWith("89504e47")) ||
    (ext === "webp" && magic.startsWith("52494646") && bytes.subarray(8, 12).toString("latin1") === "WEBP") ||
    (ext === "avif" && bytes.subarray(4, 8).toString("latin1") === "ftyp");
  if (!looksRight) return { error: "Plik nie wygląda na prawidłowe zdjęcie." };
  // shortcut: uploads go to public/uploads on local disk; on a serverless host move them to object storage (e.g. Vercel Blob/S3).
  await mkdir(UPLOADS_DIR, { recursive: true });
  const name = `${randomUUID()}.${ext}`;
  await writeFile(path.join(UPLOADS_DIR, name), bytes);
  return `/uploads/${name}`;
}

async function removeUploadedFile(imagePath: string | null | undefined) {
  if (!imagePath?.startsWith("/uploads/")) return;
  const resolved = path.resolve(process.cwd(), "public", imagePath.slice(1));
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) return;
  await unlink(resolved).catch(() => {});
}

export async function saveService(_prev: FormResult, formData: FormData): Promise<FormResult> {
  const admin = await requireAdmin();
  const values = Object.fromEntries([...formData.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  const parsed = ServiceSchema.safeParse({
    ...values,
    id: values.id || undefined,
    price: values.priceType === "quote" ? null : zl(values.price),
    deposit: zl(values.deposit),
    active: formData.get("active") === "on",
  });
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values, message: "Popraw zaznaczone pola." };
  const { id, ...data } = parsed.data;

  let uploadedPath: string | undefined;
  let imagePath: string | undefined;
  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    const saved = await saveImage(file);
    if (typeof saved !== "string") return { errors: { image: [saved.error] }, values, message: "Popraw zaznaczone pola." };
    uploadedPath = saved;
    imagePath = saved;
  }
  if (formData.get("removeImage") === "on") imagePath = "";

  const previousImage =
    id && imagePath !== undefined
      ? (await db.select({ imagePath: schema.services.imagePath }).from(schema.services).where(eq(schema.services.id, id)))[0]?.imagePath
      : undefined;

  try {
    if (id) {
      await db
        .update(schema.services)
        .set({ ...data, ...(imagePath !== undefined ? { imagePath: imagePath || null } : {}), updatedAt: new Date() })
        .where(eq(schema.services.id, id));
      await audit(admin.adminId, "update", "service", id, `${data.name}: ${data.priceType} ${data.price ?? "-"}`);
    } else {
      const [last] = await db.select().from(schema.services).orderBy(desc(schema.services.sortOrder)).limit(1);
      const [row] = await db
        .insert(schema.services)
        .values({ ...data, imagePath: imagePath || null, sortOrder: (last?.sortOrder ?? 0) + 1 })
        .returning();
      await audit(admin.adminId, "create", "service", row.id, data.name);
    }
  } catch (e) {
    if (uploadedPath) await removeUploadedFile(uploadedPath);
    if (String(e).includes("UNIQUE")) {
      return { values, errors: { slug: ["Ten adres lub kod jest już zajęty."], code: ["Sprawdź, czy kod się nie powtarza."] }, message: "Adres URL i kod muszą być unikalne." };
    }
    throw e;
  }
  if (previousImage && previousImage !== imagePath) await removeUploadedFile(previousImage);
  revalidatePath("/", "layout");
  redirect("/admin/uslugi?zapisano=1");
}

export async function deleteService(formData: FormData) {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const [row] = await db.delete(schema.services).where(eq(schema.services.id, id)).returning();
  if (row) {
    await removeUploadedFile(row.imagePath);
    await audit(admin.adminId, "delete", "service", id, row.name);
  }
  revalidatePath("/", "layout");
  redirect("/admin/uslugi?usunieto=1");
}

export async function toggleService(formData: FormData) {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const [row] = await db.select().from(schema.services).where(eq(schema.services.id, id));
  if (!row) return;
  await db.update(schema.services).set({ active: !row.active, updatedAt: new Date() }).where(eq(schema.services.id, id));
  await audit(admin.adminId, row.active ? "hide" : "show", "service", id, row.name);
  revalidatePath("/", "layout");
}

export async function moveService(formData: FormData) {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const dir = formData.get("dir") === "up" ? "up" : "down";
  const [row] = await db.select().from(schema.services).where(eq(schema.services.id, id));
  if (!row) return;
  const [neighbour] = await db
    .select()
    .from(schema.services)
    .where(
      and(
        eq(schema.services.categoryId, row.categoryId),
        dir === "up" ? lt(schema.services.sortOrder, row.sortOrder) : gt(schema.services.sortOrder, row.sortOrder),
      ),
    )
    .orderBy(dir === "up" ? desc(schema.services.sortOrder) : asc(schema.services.sortOrder))
    .limit(1);
  if (!neighbour) return;
  await db.transaction(async (tx) => {
    await tx.update(schema.services).set({ sortOrder: neighbour.sortOrder }).where(eq(schema.services.id, row.id));
    await tx.update(schema.services).set({ sortOrder: row.sortOrder }).where(eq(schema.services.id, neighbour.id));
  });
  await audit(admin.adminId, `move_${dir}`, "service", id, row.name);
  revalidatePath("/", "layout");
}

export async function setOrderStatus(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = z.enum(ORDER_STATUSES).safeParse(formData.get("status"));
  if (!id || !status.success) return;
  await db.update(schema.orders).set({ status: status.data }).where(eq(schema.orders.id, id));
  await audit(admin.adminId, "status", "order", id, status.data);
  revalidatePath("/admin", "layout");
}

export async function setQuoteStatus(formData: FormData) {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  const status = z.enum(QUOTE_STATUSES).safeParse(formData.get("status"));
  if (!Number.isInteger(id) || !status.success) return;
  await db.update(schema.quoteRequests).set({ status: status.data }).where(eq(schema.quoteRequests.id, id));
  await audit(admin.adminId, "status", "quote", id, status.data);
  revalidatePath("/admin", "layout");
}
