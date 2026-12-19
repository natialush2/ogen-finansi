import type { Metadata, Viewport } from "next";
import { asset } from "@/lib/base";
import "./globals.css";
import "./site.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Reveal from "@/components/Reveal";
import Boot from "@/components/Boot";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...(process.env.NEXT_PUBLIC_PREVIEW === "1" ? { robots: { index: false, follow: false } } : {}),
  title: { default: "עוגן פיננסי | ניהול כספים לעסקים, לחברות ולמשפחות", template: "%s | עוגן פיננסי" },
  description:
    "ניהול כספים לעסקים, לחברות ולמשפחות, ומשכנתא ומימון. נתנאל אלוש מלווה בעלי עסקים ומשפחות משנת 2012. משרד בבאר שבע ופגישות בזום.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "he_IL", siteName: SITE.name },
  icons: { icon: asset("/brand/symbol-colour.svg") },
};

export const viewport: Viewport = { themeColor: "#f4f7f1" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: SITE.name,
  founder: { "@type": "Person", name: SITE.owner },
  telephone: "+972-50-214-3837",
  email: SITE.email,
  foundingDate: String(SITE.since),
  address: { "@type": "PostalAddress", streetAddress: "ההסתדרות 96", addressLocality: "באר שבע", addressCountry: "IL" },
  openingHours: "Su-Th 09:00-17:00",
  areaServed: "IL",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning>
      <head>
        {/* marks that JS runs, so reveal states apply only when they can also be undone */}
        {/* doctor-ok: security.inner-html - fixed string written here, no user input */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preload" href={asset("/fonts/ibm-plex-sans-hebrew-hebrew-700.woff2")} as="font" type="font/woff2" crossOrigin="" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">דלגו לתוכן</a>
        <Loader />
        <Header />
        {children}
        <Footer />
        <Reveal />
        <Boot />
      </body>
    </html>
  );
}
