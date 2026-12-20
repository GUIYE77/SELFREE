import type { Locale } from "@/lib/i18n/config";
import { socialLinks, SOCIAL_NAMES, type SocialNetwork } from "@/lib/social";

function Glyph({ network }: { network: SocialNetwork }) {
  if (network === "instagram")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  if (network === "tiktok")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M16.6 3c.4 2.1 1.8 3.6 3.9 3.9v3.1a7.6 7.6 0 0 1-3.9-1.2v6.3a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v3.2a2.8 2.8 0 1 0 1.9 2.6V3h3.1Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15.2V8.8l5.2 3.2L10 15.2Z" />
    </svg>
  );
}

/** Iconos de Instagram, TikTok y YouTube; llevan a las cuentas del idioma de la página. */
export default function SocialIcons({ lang, label, className = "mt-6" }: { lang: Locale; label?: string; className?: string }) {
  const links = socialLinks(lang);
  if (!links.length) return null;
  return (
    <div className={className}>
      {label && <p className="text-[13px] font-semibold text-sand/60">{label}</p>}
      <ul className={`flex gap-2.5 ${label ? "mt-2.5" : ""}`}>
        {links.map(({ network, href }) => (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={`Selfree · ${SOCIAL_NAMES[network]}`}
              title={SOCIAL_NAMES[network]}
              className="lift-sm grid h-10 w-10 place-items-center rounded-full border border-sand/25 text-sand/80 transition-colors hover:border-leaf-300 hover:bg-sand/10 hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-300"
            >
              <Glyph network={network} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
