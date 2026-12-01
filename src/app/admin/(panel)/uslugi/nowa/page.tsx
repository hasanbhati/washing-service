import { asc } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/session";
import { ServiceForm } from "../ServiceForm";
import css from "../../../admin.module.css";

export const metadata = { title: "Nowa usługa" };

export default async function NewService() {
  await requireAdmin();
  const categories = await db.select().from(schema.categories).orderBy(asc(schema.categories.sortOrder));
  return (
    <>
      <div className={css.pageHead}>
        <h1 className={css.h1}>Nowa usługa</h1>
      </div>
      <ServiceForm categories={categories} />
    </>
  );
}
