"use client";

import { useActionState } from "react";
import { login, type Result } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<Result, FormData>(login, { ok: true, message: "" });
  return (
    <form action={action} className="adm__form">
      <label>
        <span>Password</span>
        <input type="password" name="password" required autoFocus autoComplete="current-password" />
      </label>
      {state.message && <p className="adm__msg adm__msg--bad">{state.message}</p>}
      <button type="submit" className="adm__btn" disabled={pending}>
        {pending ? "Checking…" : "Log in"}
      </button>
    </form>
  );
}
