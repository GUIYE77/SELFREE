"use client";
import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import { submitQuote } from "@/app/actions";
import { FormMessage, SpamGuard } from "@/components/forms";
import type { Locale } from "@/lib/i18n/config";
import { getDict, t } from "@/lib/i18n";

type C = { id: number; name: string; countries: string[]; regions: string[]; categories: string[] };
type K = { code: string; name: string; currency: string; regions: { code: string; name: string }[] };

export default function QuoteForm({
  lang, countries, companies, areaCategories, privacyHref, initial,
}: {
  lang: Locale; countries: K[]; companies: C[]; areaCategories: Record<string, string[]>; privacyHref: string;
  initial: { area: string; country: string; region: string; kwh: string; calc: string; companyIds: number[] };
}) {
  const d = getDict(lang);
  const q = d.quote;
  const [state, action, pending] = useActionState(submitQuote, null);
  const [area, setArea] = useState(initial.area);
  const [country, setCountry] = useState(initial.country);
  const [region, setRegion] = useState(initial.region);
  const [selected, setSelected] = useState<number[]>(initial.companyIds);
  const k = countries.find((c) => c.code === country);
  const regionName = k?.regions.find((r) => r.code === region)?.name;

  const eligible = useMemo(
    () => companies.filter((c) =>
      (c.countries.length === 0 || c.countries.includes(country)) &&
      (!regionName || c.regions.length === 0 || c.regions.some((r) => r.toLowerCase() === regionName.toLowerCase())) &&
      c.categories.some((cat) => areaCategories[area]?.includes(cat))),
    [companies, country, regionName, area, areaCategories],
  );
  const chosen = eligible.filter((c) => selected.includes(c.id));

  if (state?.ok) return <div className="card mx-auto max-w-2xl p-10 text-center"><svg viewBox="0 0 48 48" className="mx-auto h-14 w-14 text-leaf" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="24" cy="24" r="20" /><path d="m15 24.5 6 6 12-13" /></svg><div className="mt-4"><FormMessage state={state} /></div></div>;

  return (
    <form action={action} className="relative mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_360px]">
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="calcResultId" value={initial.calc} />
      <SpamGuard />
      <div className="card space-y-6 p-6 sm:p-8">
        <fieldset>
          <legend className="label">{q.area}</legend>
          <div className="grid gap-2 sm:grid-cols-4">
            {(["energy", "water", "food", "housing"] as const).map((a) => (
              <label key={a} className="option !p-3 items-center">
                <input type="radio" name="area" value={a} checked={area === a} onChange={() => setArea(a)} className="accent-forest" />
                <span className="text-sm font-medium">{d.areas[a].short}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-5 sm:grid-cols-2">
          <label><span className="label">{d.common.country}</span>
            <select name="country" className="input" value={country} onChange={(e) => { setCountry(e.target.value); setRegion(""); }}>
              {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
            </select>
          </label>
          <label><span className="label">{d.common.region}</span>
            {k?.regions.length ? (
              <select name="region" className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
                <option value="">—</option>
                {k.regions.map((r) => <option key={r.code} value={r.code}>{r.name}</option>)}
              </select>
            ) : (
              <input name="region" className="input" value={region} onChange={(e) => setRegion(e.target.value)} maxLength={80} />
            )}
          </label>
          <label><span className="label">{q.housingType}</span>
            <select name="housingType" className="input" defaultValue="house">
              {Object.entries(q.housingTypes).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          {area === "energy" && (
            <label><span className="label">{q.energyKwh}</span>
              <input name="energyKwhMonth" type="number" min={0} className="input" defaultValue={initial.kwh} />
            </label>
          )}
          <label className="sm:col-span-2"><span className="label">{q.installation}</span>
            <input name="installation" className="input" placeholder={q.installationPlaceholder} maxLength={500} />
          </label>
          <label><span className="label">{q.budget} ({k?.currency})</span>
            <input name="budget" type="number" min={0} className="input" />
          </label>
        </div>
        <div className="grid gap-5 border-t border-sand-200 pt-6 sm:grid-cols-2">
          <label><span className="label">{q.name} *</span><input name="name" required minLength={2} maxLength={120} className="input" autoComplete="name" /></label>
          <label><span className="label">{q.email} *</span><input name="email" type="email" required className="input" autoComplete="email" /></label>
          <label><span className="label">{q.phone}</span><input name="phone" type="tel" className="input" autoComplete="tel" maxLength={40} /></label>
          <label className="sm:col-span-2"><span className="label">{q.message}</span><textarea name="message" rows={4} maxLength={3000} className="input" /></label>
        </div>
      </div>

      <aside className="space-y-5">
        <div className="card p-6">
          <h2 className="text-lg font-bold">{q.companies}</h2>
          <p className="help">{q.companiesHelp}</p>
          {eligible.length ? (
            <ul className="mt-4 space-y-2">
              {eligible.map((c) => (
                <li key={c.id}>
                  <label className="option !p-3">
                    <input type="checkbox" name="companyIds" value={c.id} className="mt-0.5 accent-forest" checked={selected.includes(c.id)}
                      onChange={(e) => setSelected((s) => (e.target.checked ? [...s, c.id] : s.filter((x) => x !== c.id)))} />
                    <span className="text-sm font-medium">{c.name}</span>
                  </label>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl bg-sand p-4 text-sm text-ink-muted">{q.noCompanies}</p>
          )}
        </div>
        <div className="card space-y-4 p-6">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="consent" required className="mt-1 accent-forest" />
            <span>{chosen.length ? t(q.consent, { companies: chosen.map((c) => c.name).join(", ") }) : q.consentNoCompanies}{" "}
              <Link href={privacyHref} className="font-semibold text-forest underline" target="_blank">{q.privacy}</Link></span>
          </label>
          <FormMessage state={state} />
          <button className="btn-primary w-full" disabled={pending}>{pending ? d.common.sending : q.submit}</button>
        </div>
      </aside>
    </form>
  );
}
