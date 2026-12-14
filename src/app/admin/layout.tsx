import type { Metadata } from "next";
import { Barlow, Barlow_Semi_Condensed, Young_Serif } from "next/font/google";
import "../globals.css";

const barlow = Barlow({ subsets: ["latin"], variable: "--font-barlow", weight: ["400", "500", "600", "700"] });
const barlowSc = Barlow_Semi_Condensed({ subsets: ["latin"], variable: "--font-barlow-sc", weight: ["500", "600", "700"] });
const youngSerif = Young_Serif({ subsets: ["latin"], variable: "--font-young-serif", weight: "400", display: "swap" });

export const metadata: Metadata = { title: "Selfree · Admin", robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${barlow.variable} ${barlowSc.variable} ${youngSerif.variable}`}>
      <body className="bg-sand/60">{children}</body>
    </html>
  );
}
