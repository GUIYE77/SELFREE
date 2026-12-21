"use client";
import { useActionState } from "react";
import { submitCompanyApplication } from "@/app/actions";
import { FormMessage, SpamGuard } from "@/components/forms";
import { LOCALE_META, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";

export default function CompanyApplicationForm({ lang, plan = "listing", countries, groups }: { lang: Locale; plan?: string; countries: { code: string; name: string }[]; groups: { title: string; items: { id: string; label: string }[] }[] }) {
  const d = getDict(lang);
  const f = d.forCompanies;
  const [state, action, pending] = useActionState(submitCompanyApplication, null);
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
        <div className="mt-1 grid gap-5">{groups.map((g) => (
          <div key={g.title}>
            <p className="mb-2 font-display text-[15px] font-semibold text-forest">{g.title}</p>
            <div className="grid gap-2 sm:grid-cols-2">{g.items.map((c) => (
              <label key={c.id} className="option !p-3"><input type="checkbox" name="categories" value={c.id} className="mt-0.5 accent-forest" /><span className="text-sm">{c.label}</span></label>
            ))}</div>
          </div>
        ))}</div>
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
