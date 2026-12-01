import Link from "next/link";
import { count, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { logout } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/session";
import { Symbol } from "@/components/Logo";
import { AdminNav } from "./AdminNav";
import css from "../admin.module.css";

export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  const admin = await requireAdmin();
  const [[q], [o]] = await Promise.all([
    db.select({ n: count() }).from(schema.quoteRequests).where(eq(schema.quoteRequests.status, "new")),
    db.select({ n: count() }).from(schema.orders).where(eq(schema.orders.status, "paid")),
  ]);
  return (
    <div className={css.shell}>
      <aside className={css.side}>
        <Link href="/admin" className={css.brand}>
          <Symbol /> Panel
        </Link>
        <AdminNav counts={{ quotes: q.n, orders: o.n }} />
        <div className={css.sideFoot}>
          <span>{admin.email}</span>
          <Link href="/" target="_blank">
            Zobacz stronę
          </Link>
          <form action={logout}>
            <button type="submit" className={css.linkBtn}>
              Wyloguj
            </button>
          </form>
        </div>
      </aside>
      <main className={css.main}>{children}</main>
    </div>
  );
}
