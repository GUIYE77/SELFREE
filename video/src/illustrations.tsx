/**
 * Ilustraciones vectoriales de marca. Se usan como respaldo hasta que el
 * administrador configure fotografías con licencia en Ajustes → Imágenes.
 */
type P = { className?: string; title?: string };
/** Retardo de una pieza animada de las ilustraciones de área (solo se anima dentro de .area-reveal). */
const dl = (s: number) => ({ ["--d" as string]: `${s}s` }) as React.CSSProperties;

export function HeroScene({ className, title }: P) {
  return (
    <svg viewBox="0 0 800 600" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdf6e3" />
          <stop offset="1" stopColor="#f4f1e8" />
        </linearGradient>
        <radialGradient id="hs-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd36b" />
          <stop offset="1" stopColor="#e8a530" />
        </radialGradient>
        <linearGradient id="hs-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6fa8" />
          <stop offset="1" stopColor="#173f66" />
        </linearGradient>
        <linearGradient id="hs-water" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5fb6e3" />
          <stop offset="1" stopColor="#2f8fc4" />
        </linearGradient>
        <clipPath id="hs-clip"><rect width="800" height="600" rx="36" /></clipPath>
      </defs>
      <g clipPath="url(#hs-clip)">
        <rect width="800" height="600" fill="url(#hs-sky)" />
        <circle cx="600" cy="150" r="120" fill="#ffd36b" opacity="0.18" />
        <circle cx="600" cy="150" r="70" fill="url(#hs-sun)" />
        {/* montañas */}
        <path d="M0 330 L160 200 L260 280 L380 170 L520 300 L640 220 L800 320 L800 600 L0 600Z" fill="#9fc2a6" opacity="0.55" />
        <path d="M0 380 C150 320 260 360 400 330 C540 300 650 340 800 310 L800 600 L0 600Z" fill="#5b8c65" />
        {/* campos */}
        <path d="M0 450 C180 390 330 420 470 400 C610 380 700 410 800 395 L800 600 L0 600Z" fill="#3f7552" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${-40 + i * 70} 600 C ${60 + i * 60} 520, ${120 + i * 55} 470, ${230 + i * 50} 440`} stroke="#6fa878" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.9" />
        ))}
        {/* casa */}
        <g transform="translate(330 215)">
          <rect x="20" y="95" width="230" height="135" fill="#f8f3e6" />
          <rect x="20" y="95" width="230" height="135" fill="#183d32" opacity="0.06" />
          <path d="M0 105 L135 10 L270 105Z" fill="#183d32" />
          <path d="M40 92 L135 25 L230 92Z" fill="url(#hs-panel)" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => (
              <line key={`${r}-${c}`} x1={62 + c * 30 - r * 6} y1={78 - r * 14} x2={62 + c * 30 - r * 6 + 24} y2={78 - r * 14} stroke="#8fc3ef" strokeWidth="1" opacity="0.5" />
            )),
          )}
          <rect x="190" y="0" width="22" height="40" fill="#292e2b" />
          <rect x="45" y="130" width="60" height="55" rx="4" fill="#ffd36b" />
          <rect x="45" y="130" width="60" height="55" rx="4" fill="none" stroke="#183d32" strokeWidth="4" />
          <line x1="75" y1="130" x2="75" y2="185" stroke="#183d32" strokeWidth="3" />
          <rect x="125" y="150" width="40" height="80" rx="3" fill="#183d32" />
          <rect x="185" y="130" width="45" height="45" rx="4" fill="#ffd36b" />
          <rect x="185" y="130" width="45" height="45" rx="4" fill="none" stroke="#183d32" strokeWidth="4" />
        </g>
        {/* depósito de agua */}
        <g transform="translate(615 330)">
          <rect x="0" y="0" width="70" height="90" rx="10" fill="#e9f4fa" stroke="#2f8fc4" strokeWidth="4" />
          <rect x="4" y="38" width="62" height="48" rx="6" fill="url(#hs-water)" opacity="0.9" />
          <path d="M-20 -10 L0 10" stroke="#2f8fc4" strokeWidth="5" strokeLinecap="round" />
        </g>
        {/* árbol */}
        <g transform="translate(205 250)">
          <rect x="34" y="80" width="14" height="90" rx="5" fill="#5a4630" />
          <circle cx="40" cy="60" r="55" fill="#4f8f57" />
          <circle cx="15" cy="45" r="35" fill="#6fae6b" />
          <circle cx="70" cy="40" r="32" fill="#5fa05f" />
        </g>
        {/* río */}
        <path d="M0 560 C150 520 260 580 420 545 C560 515 680 560 800 530 L800 600 L0 600Z" fill="url(#hs-water)" />
        <path d="M60 575 C170 545 260 590 400 565" stroke="#bfe3f5" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>
  );
}

const frame = (children: React.ReactNode, bg: string, title?: string, className?: string) => (
  <svg viewBox="0 0 400 260" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="260" fill={bg} />
    {children}
  </svg>
);

export function EnergyArt({ className, title }: P) {
  return frame(
    <>
      <g className="ar-sun" style={dl(0.25)}>
        <circle cx="320" cy="70" r="60" fill="#e8a530" opacity="0.15" className="ar-glow" />
        <circle cx="320" cy="70" r="38" fill="#e8a530" />
      </g>
      <path className="ar-ground" style={dl(0.1)} d="M0 210 C120 180 260 200 400 180 L400 260 L0 260Z" fill="#5b8c65" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="ar-drop" style={dl(0.55 + i * 0.18)}>
        <g transform={`translate(${40 + i * 95} ${120 + i * 6}) skewX(-18)`}>
          <rect width="85" height="58" rx="4" fill="#1f4f80" />
          {[1, 2, 3].map((c) => <line key={c} x1={c * 21} y1="0" x2={c * 21} y2="58" stroke="#8fc3ef" strokeWidth="1.2" opacity="0.6" />)}
          <line x1="0" y1="29" x2="85" y2="29" stroke="#8fc3ef" strokeWidth="1.2" opacity="0.6" />
          <rect x="38" y="58" width="6" height="30" fill="#292e2b" />
        </g>
        </g>
      ))}
    </>,
    "#f6efdc",
    title,
    className,
  );
}

export function WaterArt({ className, title }: P) {
  return frame(
    <>
      <path className="ar-ground" style={dl(0.1)} d="M0 190 C100 165 200 210 300 185 C350 172 380 180 400 176 L400 260 L0 260Z" fill="#2f8fc4" />
      <path className="ar-ground ar-wave" style={dl(0.25)} d="M-20 218 C110 195 220 235 420 203 L420 260 L-20 260Z" fill="#5fb6e3" />
      <g className="ar-fall" style={dl(0.45)}>
        <path d="M200 40 C200 40 150 105 150 135 C150 163 172 185 200 185 C228 185 250 163 250 135 C250 105 200 40 200 40Z" fill="#2f8fc4" />
        <path d="M180 120 C176 140 186 160 205 165" stroke="#bfe3f5" strokeWidth="7" fill="none" strokeLinecap="round" />
      </g>
      <g className="ar-pop" style={dl(0.7)}>
        <rect x="290" y="95" width="60" height="80" rx="9" fill="#e9f4fa" stroke="#183d32" strokeWidth="4" />
        <rect className="ar-fill" style={dl(1)} x="294" y="130" width="52" height="41" rx="6" fill="#5fb6e3" />
      </g>
    </>,
    "#e6f1ec",
    title,
    className,
  );
}

export function FoodArt({ className, title }: P) {
  return frame(
    <>
      <g className="ar-sun" style={dl(0.25)}><circle cx="330" cy="60" r="30" fill="#e8a530" opacity="0.9" /></g>
      <path className="ar-ground" style={dl(0.1)} d="M0 120 L400 120 L400 260 L0 260Z" fill="#7a5a3a" />
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r} className="ar-ground" style={dl(0.15 + r * 0.05)}>
          <rect x="0" y={130 + r * 26} width="400" height="12" fill="#5c4128" />
          {Array.from({ length: 11 }).map((_, c) => (
            <g key={c} transform={`translate(${18 + c * 36 + (r % 2) * 14} ${130 + r * 26})`}>
              <g className="ar-sprout" style={dl(0.5 + r * 0.12 + c * 0.03)}>
                <path d="M0 0 C-10 -14 -2 -22 0 -22 C2 -22 10 -14 0 0Z" fill="#6fae6b" />
                <path d="M0 0 C-14 -6 -16 -14 -12 -16 C-6 -14 -2 -8 0 0Z" fill="#4f8f57" />
              </g>
            </g>
          ))}
        </g>
      ))}
      <path className="ar-pop" style={dl(0.35)} d="M40 120 L40 70 L100 40 L160 70 L160 120Z" fill="#ffffff" opacity="0.7" stroke="#183d32" strokeWidth="3" />
    </>,
    "#eef3e2",
    title,
    className,
  );
}

export function HousingArt({ className, title }: P) {
  return frame(
    <>
      <path className="ar-ground" style={dl(0.1)} d="M0 200 C120 180 280 205 400 190 L400 260 L0 260Z" fill="#5b8c65" />
      <g transform="translate(110 70)">
        <rect className="ar-sprout" style={dl(0.35)} x="15" y="60" width="160" height="90" fill="#fbf8ef" stroke="#183d32" strokeWidth="4" />
        <g className="ar-fall" style={dl(0.7)}>
          <path d="M0 68 L95 0 L190 68Z" fill="#183d32" />
          <rect x="8" y="58" width="174" height="10" fill="#c08a2e" opacity="0.5" />
        </g>
        <rect className="ar-light" style={dl(1.05)} x="35" y="85" width="40" height="35" rx="3" fill="#ffd36b" stroke="#183d32" strokeWidth="3" />
        <rect className="ar-sprout" style={dl(0.9)} x="115" y="95" width="30" height="55" fill="#5b8c65" />
      </g>
      <g transform="translate(50 120)">
        <g className="ar-sprout" style={dl(0.55)}>
          <rect x="12" y="35" width="8" height="45" fill="#5a4630" />
          <circle cx="16" cy="30" r="26" fill="#4f8f57" />
        </g>
      </g>
      <g transform="translate(320 130)" stroke="#183d32" strokeWidth="4" strokeLinecap="round">
        <g className="ar-pop" style={dl(1.2)}>
          <line x1="0" y1="60" x2="30" y2="0" />
          <line x1="30" y1="0" x2="40" y2="8" />
        </g>
      </g>
    </>,
    "#f4f1e8",
    title,
    className,
  );
}

export const AREA_ART = { energy: EnergyArt, water: WaterArt, food: FoodArt, housing: HousingArt } as const;

export function AreaIcon({ area, className = "h-6 w-6" }: { area: keyof typeof AREA_ART; className?: string }) {
  const common = { className, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };
  if (area === "energy")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  if (area === "water") return <svg {...common}><path d="M12 2.7s-6 7-6 11.3a6 6 0 0 0 12 0C18 9.7 12 2.7 12 2.7Z" /></svg>;
  if (area === "food")
    return (
      <svg {...common}>
        <path d="M12 21V11" />
        <path d="M12 11C12 6 8 3 3 3c0 5 4 8 9 8Z" />
        <path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7Z" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9v12h14V9" />
      <path d="M10 21v-6h4v6" />
    </svg>
  );
}

/**
 * Paisaje de pie de tablero: cordillera lejana, loma media y prado cercano.
 * Formas geométricas planas en los verdes de la marca; se estira en horizontal.
 */
export function TrailLandscape({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden>
      <g className="hidden md:inline">
        <circle cx="1090" cy="78" r="64" fill="#d99a2b" opacity="0.28" />
        <circle cx="1090" cy="78" r="38" fill="#d99a2b" opacity="0.5" />
      </g>
      <path
        fill="#22503F"
        d="M0 118 L110 82 L210 104 L345 46 L455 92 L585 58 L705 98 L850 36 L985 88 L1115 52 L1245 94 L1360 62 L1440 84 V260 H0Z"
      />
      <path fill="#2C5F4B" d="M0 150 C240 112 470 148 720 128 S1180 102 1440 138 V260 H0Z" />
      <g fill="#183D32" className="hidden md:inline">
        <path d="M46 146 l13 -38 l13 38Z M78 142 l10 -30 l10 30Z M58 150 l9 -24 l9 24Z" />
        <path d="M1318 132 l14 -42 l14 42Z M1352 136 l10 -30 l10 30Z M1300 138 l9 -24 l9 24Z M1384 138 l8 -22 l8 22Z" />
      </g>
      <path fill="#5B8C65" d="M0 238 C300 222 600 248 900 232 S1300 226 1440 238 V260 H0Z" />
    </svg>
  );
}

/** Línea de cresta para el borde superior de una sección oscura. */
export function RidgeEdge({ className = "", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden>
      <path fill={fill} d="M0 56 V38 L120 22 L230 34 L380 8 L520 30 L660 16 L800 36 L960 12 L1100 32 L1240 18 L1360 34 L1440 26 V56Z" />
    </svg>
  );
}
