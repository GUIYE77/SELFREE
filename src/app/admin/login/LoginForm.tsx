"use client";
import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-8 space-y-4">
      <input type="hidden" name="next" value={next} />
      <label className="block"><span className="label">Email</span><input name="email" type="email" required autoComplete="username" className="input" defaultValue={state?.email} key={state?.email} /></label>
      <label className="block"><span className="label">Contraseña</span><input name="password" type="password" required autoComplete="current-password" className="input" /></label>
      {state?.error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">{state.error}</p>}
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}
