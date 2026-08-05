import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import ScrollProgress from "@/components/ScrollProgress";
import { business } from "@/lib/business";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

// Used only for the italic emphasis phrase in headlines — one voice, sparingly.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tgmcbengaluru.com"),
  title: {
    default: "TGMC — Water Softeners & Pumping Systems in Bengaluru",
    template: "%s | The General Materials Corporation",
  },
  description:
    "Supplier and installer of water softeners, sand filters, RO systems, heat pumps and pumping equipment across Bengaluru. GST verified, IndiaMART Verified Supplier. Call +91 99647 50573.",
  keywords: [
    "water softener dealers in Bengaluru",
    "RO system installation Bengaluru",
    "sand filter supplier Bengaluru",
    "heat pump water heater Bengaluru",
    "sump motor installation Bengaluru",
  ],
  openGraph: {
    title: "TGMC — Water Softeners & Pumping Systems in Bengaluru",
    description:
      "Supplier and installer of water treatment and pumping equipment across Bengaluru. GST verified, IndiaMART Verified Supplier.",
    url: "https://www.tgmcbengaluru.com",
    siteName: "The General Materials Corporation",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f4ef",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: business.legalName,
  alternateName: business.shortName,
  description:
    "Supplier and installer of water softeners, sand filters, RO systems, heat pumps, pumps and pumping equipment in Bengaluru.",
  telephone: `+${business.phoneE164}`,
  email: business.email,
  taxID: business.gst,
  logo: new URL(business.logoUrl, "https://www.tgmcbengaluru.com").toString(),
  image: new URL(business.logoUrl, "https://www.tgmcbengaluru.com").toString(),
  foundingDate: String(business.establishedYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: "C N Palya",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Bengaluru",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:30",
      closes: "19:00",
    },
  ],
  sameAs: [business.indiamartUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {/* Scroll reveals are server-rendered at opacity:0 and animated in by
            JS. If JS never runs, that content would stay invisible forever —
            unacceptable on a page whose job is to get someone to call. An
            author `!important` rule beats a non-important inline style, so this
            restores everything. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.12em] focus:text-paper"
        >
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileStickyBar />
        </MotionConfig>
      </body>
    </html>
  );
}
