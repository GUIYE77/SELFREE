"use client";
import { useActionState } from "react";
import { submitCompanyApplication } from "@/app/actions";
import { FormMessage, SpamGuard } from "@/components/forms";
import type { Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";

export default function CompanyApplicationForm({ lang, countries, categories }: { lang: Locale; countries: { code: string; name: string }[]; categories: { id: string; label: string }[] }) {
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
      <label><span className="label">{d.companies.website}</span><input name="site" type="url" placeholder="https://" className="input" /></label>
      <label><span className="label">{d.common.country} *</span>
        <select name="country" className="input" defaultValue={lang === "es" ? "ES" : "US"}>{countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}</select>
      </label>
      <fieldset className="sm:col-span-2"><legend className="label">{f.categories}</legend>
        <div className="grid gap-2 sm:grid-cols-2">{categories.map((c) => (
          <label key={c.id} className="option !p-3"><input type="checkbox" name="categories" value={c.id} className="mt-0.5 accent-forest" /><span className="text-sm">{c.label}</span></label>
        ))}</div>
      </fieldset>
      <label className="sm:col-span-2"><span className="label">{f.interest}</span>
        <select name="interest" className="input">{f.plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
      </label>
      <label className="sm:col-span-2"><span className="label">{f.message}</span><textarea name="message" rows={4} className="input" maxLength={3000} /></label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2"><input type="checkbox" name="consent" required className="mt-1 accent-forest" />{f.consent}</label>
      <div className="sm:col-span-2"><FormMessage state={state} /></div>
      <button className="btn-primary sm:col-span-2" disabled={pending}>{pending ? d.common.sending : f.submit}</button>
    </form>
  );
}
