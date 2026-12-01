"use client";

import { deleteService } from "@/app/actions/admin";
import css from "../../admin.module.css";

export function DeleteServiceButton({ id, name }: { id: number; name: string }) {
  return (
    <form
      action={deleteService}
      onSubmit={(e) => {
        if (!confirm(`Usunąć usługę „${name}”? Tego nie da się cofnąć. Jeśli chcesz ją tylko schować, użyj „Ukryj”.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className={`${css.iconBtn} ${css.danger}`}>
        Usuń<span className="visually-hidden"> {name}</span>
      </button>
    </form>
  );
}
