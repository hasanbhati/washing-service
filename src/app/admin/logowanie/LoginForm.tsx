"use client";

import { useActionState } from "react";
import { login } from "@/app/actions/admin";
import type { FormResult } from "@/lib/forms";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormResult, FormData>(login, undefined);
  return (
    <form action={action} style={{ display: "grid", gap: "var(--s-4)" }}>
      {state?.message ? (
        <p className="form-status form-status--error" role="alert">
          {state.message}
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state?.values?.email ?? ""} />
      </div>
      <div className="field">
        <label htmlFor="password">Hasło</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Logowanie…" : "Zaloguj się"}
      </button>
    </form>
  );
}
