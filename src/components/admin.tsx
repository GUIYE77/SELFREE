import Link from "next/link";

export function AdminPage({ title, action, children, notice }: { title: string; action?: React.ReactNode; children: React.ReactNode; notice?: string | null }) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold">{title}</h1>
        {action}
      </div>
      {notice && <p className="mt-4 rounded-xl bg-leaf-100 px-4 py-2.5 text-sm text-forest">{notice}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function Table({ head, rows, empty = "Sin registros." }: { head: string[]; rows: React.ReactNode[][]; empty?: string }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-sand-200 text-left text-xs uppercase tracking-wide text-ink-muted">
            {head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={head.length} className="px-4 py-8 text-center text-ink-muted">{empty}</td></tr>}
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-sand-200/70 last:border-0 hover:bg-sand/40">
              {r.map((c, j) => <td key={j} className="px-4 py-3 align-top">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function F({ label, name, defaultValue, type = "text", required, help, rows, placeholder, className = "" }: {
  label: string; name: string; defaultValue?: string | number | null; type?: string; required?: boolean; help?: string; rows?: number; placeholder?: string; className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="label">{label}{required && " *"}</span>
      {rows ? (
        <textarea name={name} defaultValue={defaultValue ?? ""} rows={rows} required={required} placeholder={placeholder} className="input font-mono text-[13px]" />
      ) : (
        <input name={name} type={type} defaultValue={defaultValue ?? ""} required={required} placeholder={placeholder} step={type === "number" ? "any" : undefined} className="input" />
      )}
      {help && <span className="help block">{help}</span>}
    </label>
  );
}

export function Check({ label, name, defaultChecked, value }: { label: string; name: string; defaultChecked?: boolean; value?: string }) {
  return (
    <label className="flex items-center gap-2 text-sm font-medium">
      <input type="checkbox" name={name} value={value} defaultChecked={defaultChecked} className="h-4 w-4 accent-forest" /> {label}
    </label>
  );
}

export function Sel({ label, name, defaultValue, options }: { label: string; name: string; defaultValue?: string | null; options: [string, string][] }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select name={name} defaultValue={defaultValue ?? ""} className="input">
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

export function Box({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card p-6 ${className}`}>
      {title && <h2 className="mb-4 text-base font-bold">{title}</h2>}
      {children}
    </section>
  );
}

export function Stat({ label, value, href }: { label: string; value: React.ReactNode; href?: string }) {
  const inner = (
    <>
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{label}</p>
      <p className="mt-2 font-display text-3xl font-extrabold text-forest tabular-nums">{value}</p>
    </>
  );
  return href ? <Link href={href} className="card block p-5 hover:shadow-lift">{inner}</Link> : <div className="card p-5">{inner}</div>;
}

export const Badge = ({ children, tone = "sand" }: { children: React.ReactNode; tone?: "sand" | "green" | "amber" | "rose" | "sky" }) => {
  const c = { sand: "bg-sand text-forest", green: "bg-leaf-100 text-forest", amber: "bg-amber-50 text-amber-800", rose: "bg-rose-50 text-rose-700", sky: "bg-sky-50 text-sky-800" }[tone];
  return <span className={`chip ${c}`}>{children}</span>;
};
