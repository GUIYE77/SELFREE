// Sin dependencias de servidor: se usa también en componentes cliente.
/* Placas de estado del dato, como las placas de estado de un sendero: forma + icono + texto, nunca solo color. */
const STATUS_STYLE = {
  verified: "bg-forest text-sand",
  estimate: "bg-[#fbecc8] text-[#6b4a06] ring-1 ring-inset ring-[#d9b25e]",
  user: "bg-[#dcebf5] text-[#174a6b] ring-1 ring-inset ring-[#8fbad6]",
  missing: "bg-white text-[#9b2c2c] border-[1.5px] border-dashed border-[#c75a5a]",
  assumption: "bg-sand-200 text-ink-muted ring-1 ring-inset ring-sand-300",
} as const;
const STATUS_PATH = {
  verified: "M4 8.5l2.6 2.6L12 5.5",
  estimate: "M3.5 6.5c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0M3.5 10.5c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0",
  user: "M10.6 3.4l2 2L6 12H4v-2l6.6-6.6Z",
  missing: "M8 4.2v4.6M8 11.6v.2",
  assumption: "M8 7.4v4.2M8 4.6v.2",
} as const;
export function StatusIcon({ status, className = "h-3.5 w-3.5" }: { status: keyof typeof STATUS_PATH; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={STATUS_PATH[status]} />
    </svg>
  );
}
export function DataBadge({ status, label }: { status: keyof typeof STATUS_STYLE; label: string }) {
  return (
    <span className={`chip font-display !text-[13px] ${STATUS_STYLE[status]}`}>
      <StatusIcon status={status} /> {label}
    </span>
  );
}

