import { asc, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/session";
import { ServiceForm } from "../ServiceForm";
import css from "../../../admin.module.css";

export const metadata = { title: "Edycja usługi" };

export default async function EditService({ params }: PageProps<"/admin/uslugi/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [[service], categories] = await Promise.all([
    db.select().from(schema.services).where(eq(schema.services.id, id)),
    db.select().from(schema.categories).orderBy(asc(schema.categories.sortOrder)),
  ]);
  if (!service) notFound();
  return (
    <>
      <div className={css.pageHead}>
        <h1 className={css.h1}>{service.name}</h1>
      </div>
      <ServiceForm service={service} categories={categories} />
    </>
  );
}
