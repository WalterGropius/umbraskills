import type { Metadata, Viewport } from "next";
import { Manrope, Fraunces } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import Motion from "@/components/Motion";

const sans = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
// Fraunces: kontrastní display antikva s čistou českou diakritikou (variabilní, osa opsz
// sama zjemňuje tahy ve velkých velikostech).
const serif = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "umbraskills — malé online skupiny s odborníkem a AI podporou",
    template: "%s · umbraskills",
  },
  description:
    "Uzavřené online skupiny (1–3 účastníci) pro osobní rozvoj, emoční odolnost a zdravé vztahy. Moderátor-odborník a AI jako další člen podpory. Úvodní hovor 15 minut zdarma.",
  openGraph: {
    title: "umbraskills — Síla skupiny. Podpora AI. Skutečná změna.",
    description: "Malé uzavřené online skupiny s moderátorem a AI jako dalším členem podpory.",
    url: site.url,
    siteName: "umbraskills",
    locale: "cs_CZ",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0807" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs" className={`${sans.variable} ${serif.variable}`}>
      <body>
        {children}
        <Motion />
      </body>
    </html>
  );
}
