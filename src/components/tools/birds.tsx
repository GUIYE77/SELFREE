/** Retratos de una gallina y un pato para la calculadora de huevos (dibujos propios, no los de las áreas). */
const INK = "#292E2B";
const SUN = "#d99a2b";
const RED = "#c8553d";

export function HenIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
      <ellipse cx="60" cy="101" rx="40" ry="5" fill="#183D32" opacity="0.12" />
      {/* cola */}
      <path d="M24 58 C10 44 12 22 26 18 C26 32 32 42 40 48Z" fill="#7a3f1d" />
      <path d="M30 60 C18 50 20 32 32 28 C32 40 38 48 46 52Z" fill="#9b5426" />
      {/* cuerpo */}
      <path d="M26 60 C26 42 44 36 62 40 C70 30 74 22 80 20 C92 18 98 28 96 42 C94 54 92 70 80 80 C68 90 44 90 34 82 C28 76 26 68 26 60Z" fill="#b5652c" />
      {/* pecho más claro */}
      <path d="M80 44 C92 46 92 64 84 74 C80 66 78 56 80 44Z" fill="#c97a3c" />
      {/* ala */}
      <path d="M40 58 C48 50 66 50 72 60 C66 72 50 76 40 68 C38 64 38 61 40 58Z" fill="#8f4a22" />
      <path d="M46 64 C54 62 62 62 68 64 M46 69 C52 68 58 68 64 69" stroke="#b5652c" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* cresta y barbilla */}
      <path d="M76 22 C74 14 80 12 82 18 C82 10 90 10 89 18 C92 12 98 16 94 22Z" fill={RED} />
      <path d="M96 38 C100 42 100 48 95 48 C92 46 92 42 94 38Z" fill={RED} />
      {/* ojo y pico */}
      <circle cx="88" cy="30" r="3" fill={INK} />
      <circle cx="89" cy="29" r="1" fill="#fff" />
      <path d="M96 32 L108 36 L96 40Z" fill={SUN} />
      {/* patas */}
      <path d="M54 86 V98 M50 99 H60 M68 86 V98 M64 99 H74" stroke={SUN} strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}

export function DuckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
      <ellipse cx="58" cy="101" rx="40" ry="5" fill="#183D32" opacity="0.12" />
      {/* cuerpo */}
      <path d="M18 62 C12 54 14 46 22 48 C30 44 44 44 60 48 C70 50 76 54 78 60 C82 74 72 88 52 88 C34 88 20 78 18 62Z" fill="#fbf8ef" />
      {/* cola levantada */}
      <path d="M20 56 C12 52 8 44 12 40 C16 44 22 48 28 50Z" fill="#fbf8ef" />
      <path d="M20 56 C12 52 8 44 12 40 C16 44 22 48 28 50Z" fill="none" stroke="#e3dccb" strokeWidth="1.2" />
      {/* ala */}
      <path d="M32 60 C42 52 60 54 66 64 C58 76 40 78 32 70 C30 66 30 63 32 60Z" fill="#ebe4d2" />
      <path d="M38 66 C46 64 54 64 60 66" stroke="#d6ccb4" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* cuello y cabeza */}
      <path d="M66 58 C64 46 64 34 70 24 C76 14 92 14 96 26 C98 34 92 40 86 42 C82 46 80 54 80 62Z" fill="#fbf8ef" />
      <path d="M66 58 C64 46 64 34 70 24 C76 14 92 14 96 26 C98 34 92 40 86 42 C82 46 80 54 80 62" fill="none" stroke="#e3dccb" strokeWidth="1.2" />
      {/* ojo y pico */}
      <circle cx="86" cy="26" r="3" fill={INK} />
      <circle cx="87" cy="25" r="1" fill="#fff" />
      <path d="M94 28 C104 26 112 28 112 32 C110 36 100 36 94 34Z" fill="#e8892c" />
      <path d="M96 32 C102 33 108 33 111 32" stroke="#b8651c" strokeWidth="1" fill="none" />
      {/* patas palmeadas */}
      <path d="M46 86 V96 M58 86 V96" stroke="#e8892c" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M40 99 L46 95 L52 99Z M52 99 L58 95 L64 99Z" fill="#e8892c" />
    </svg>
  );
}
