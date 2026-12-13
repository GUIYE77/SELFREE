import type { Metadata } from "next";
import { Barlow, Barlow_Semi_Condensed } from "next/font/google";
import "../globals.css";

const barlow = Barlow({ subsets: ["latin"], variable: "--font-barlow", weight: ["400", "500", "600", "700"] });
const barlowSc = Barlow_Semi_Condensed({ subsets: ["latin"], variable: "--font-barlow-sc", weight: ["500", "600", "700"] });

export const metadata: Metadata = { title: "Selfora · Admin", robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${barlow.variable} ${barlowSc.variable}`}>
      <body className="bg-sand/60">{children}</body>
    </html>
  );
}
