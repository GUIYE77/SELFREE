"use client";
import { useActionState, useState } from "react";
import { submitCompanyApplication } from "@/app/actions";
import { FormMessage, SpamGuard } from "@/components/forms";
import { LOCALE_META, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";

export default function CompanyApplicationForm({ lang, plan = "listing", countries, groups }: { lang: Locale; plan?: string; countries: { code: string; name: string }[]; groups: { title: string; items: { id: string; label: string }[] }[] }) {
  const d = getDict(lang);
  const f = d.forCompanies;
  const [state, action, pending] = useActionState(submitCompanyApplication, null);
  const [picked, setPicked] = useState<string[]>([]);
  if (state?.ok) return <div className="mt-6"><FormMessage state={state} /></div>;
  return (
    <form action={action} className="card relative mt-6 grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="lang" value={lang} />
      <SpamGuard />
      <label><span className="label">{f.companyName} *</span><input name="companyName" required className="input" maxLength={160} /></label>
      <label><span className="label">{f.contactName} *</span><input name="contactName" required className="input" maxLength={120} /></label>
      <label><span className="label">{d.quote.email} *</span><input name="email" type="email" required className="input" /></label>
      <label><span className="label">{d.quote.phone}</span><input name="phone" className="input" maxLength={40} /></label>
      <label><span className="label">{d.companies.website}</span><input name="site" type="text" inputMode="url" autoComplete="url" placeholder="www.tuempresa.com" className="input" maxLength={300} /></label>
      <label><span className="label">{d.common.country} *</span>
        <select name="country" className="input" defaultValue={LOCALE_META[lang].defaultCountry}>{countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}</select>
      </label>
      <fieldset className="sm:col-span-2"><legend className="label">{f.categories}</legend>
        <div className="grid items-start gap-2 sm:grid-cols-2">{groups.map((g) => {
          const n = g.items.filter((c) => picked.includes(c.id)).length;
          return (
            <details key={g.title} className="group rounded-xl border-2 border-sand-300 bg-white open:border-leaf">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-3 text-sm marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex-1 font-semibold text-forest">{g.title}</span>
                {n > 0 && <span className="rounded-full bg-forest px-2 py-0.5 text-xs font-semibold text-white">{n}</span>}
                <svg viewBox="0 0 12 12" aria-hidden className="size-3 text-forest transition-transform group-open:rotate-180"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </summary>
              <div className="grid gap-1 border-t border-sand-200 p-2">{g.items.map((c) => (
                <label key={c.id} className="flex cursor-pointer items-start gap-2 rounded-lg p-2 text-sm hover:bg-leaf-100">
                  <input type="checkbox" name="categories" value={c.id} className="mt-0.5 accent-forest"
                    onChange={(e) => setPicked((p) => (e.target.checked ? [...p, c.id] : p.filter((x) => x !== c.id)))} />
                  <span>{c.label}</span>
                </label>
              ))}</div>
            </details>
          );
        })}</div>
      </fieldset>
      <fieldset className="sm:col-span-2"><legend className="label">{f.interest}</legend>
        <div className="grid gap-3 sm:grid-cols-2">{f.plans.map((p, i) => (
          <label key={p.id} className="lift group relative flex cursor-pointer items-start gap-3 rounded-xl border-2 border-sand-300 bg-white p-4 transition-colors hover:border-leaf has-[:checked]:border-forest has-[:checked]:bg-leaf-100 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest">
            <input type="radio" name="interest" value={p.id} defaultChecked={p.id === plan} className="peer sr-only" />
            <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-sand-300 bg-white transition-colors peer-checked:border-forest peer-checked:bg-forest">
              <svg viewBox="0 0 12 12" className="size-3 text-white opacity-0 transition-opacity group-has-[:checked]:opacity-100"><path d="M2.5 6.2l2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span>
              <span className="block font-display text-[17px] font-semibold text-forest">{p.name}</span>
              <span className="mt-1 block text-sm leading-5 text-ink-muted">{p.desc}</span>
            </span>
          </label>
        ))}</div>
      </fieldset>
      <label className="sm:col-span-2"><span className="label">{f.message}</span><textarea name="message" rows={4} className="input" maxLength={3000} /></label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2"><input type="checkbox" name="consent" required className="mt-1 accent-forest" />{f.consent}</label>
      <div className="sm:col-span-2"><FormMessage state={state} /></div>
      <button className="btn-primary sm:col-span-2" disabled={pending}>{pending ? d.common.sending : f.submit}</button>
    </form>
  );
}
