"use client";
import { useActionState, useEffect, useState } from "react";
import { subscribe, type FormState } from "@/app/actions";

/** Campos antispam: marca de tiempo + campo trampa oculto (+ Turnstile si está configurado). */
export function SpamGuard() {
  const [ts, setTs] = useState("");
  useEffect(() => setTs(String(Date.now())), []);
  const site = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  return (
    <>
      <input type="hidden" name="_ts" value={ts} />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          No rellenar <input type="text" name="hp_trap" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
        </label>
      </div>
      {site && (
        <>
          <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={site} />
        </>
      )}
    </>
  );
}

export function FormMessage({ state }: { state: FormState }) {
  if (!state?.message) return null;
  return (
    <p role="status" className={`rounded-lg px-4 py-3 text-[15px] ${state.ok ? "bg-leaf-100 text-forest" : "bg-rose-50 text-rose-700"}`}>
      {state.message}
    </p>
  );
}

export function NewsletterForm({ lang, labels, interest = "newsletter", dark = false }: { lang: string; labels: { email: string; consent: string; submit: string }; interest?: string; dark?: boolean }) {
  const [state, action, pending] = useActionState(subscribe, null);
  if (state?.ok) return <FormMessage state={state} />;
  return (
    <form action={action} className="relative space-y-3">
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="interest" value={interest} />
      <SpamGuard />
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor={`nl-${interest}`}>{labels.email}</label>
        <input id={`nl-${interest}`} className="input flex-1" type="email" name="email" required placeholder={labels.email} />
        <button className={dark ? "btn-light" : "btn-primary"} disabled={pending}>
          {labels.submit}
        </button>
      </div>
      <label className={`flex items-start gap-2 text-[13px] ${dark ? "text-sand/75" : "text-ink-muted"}`}>
        <input type="checkbox" name="consent" required className="mt-0.5 accent-leaf" /> {labels.consent}
      </label>
      <FormMessage state={state} />
    </form>
  );
}
