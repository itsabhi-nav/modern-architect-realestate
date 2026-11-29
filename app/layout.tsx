import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins } from "next/font/google";
import { Cursor } from "@/components/cursor";
import { FloatingActions } from "@/components/floating-actions";
import { RevealObserver } from "@/components/reveal-observer";
import { RouteTop } from "@/components/route-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/content";
import "./globals.css";

const display = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-montserrat", display: "swap" });
const body = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Modern Architects | Architecture, interiors and construction in Bareilly", template: "%s | Modern Architects" },
  description:
    "Modern Architects is a Bareilly studio for architecture, interior design, construction and building materials. Start a project brief online.",
  openGraph: {
    title: "Modern Architects | Architecture in Bareilly",
    description: "Architecture, interiors, construction and materials from one studio in Bareilly, Uttar Pradesh.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/indian-home.jpg", width: 1920, height: 1280, alt: "Contemporary residence in India" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#161616", colorScheme: "dark light" };

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: "Architecture, interior design, construction and building materials.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "In front of Indian Oil Petrol Pump, Pilibhit Road, Peer Bahora, Sun City Vistaar",
    addressLocality: "Bareilly",
    addressRegion: "Uttar Pradesh",
    postalCode: "243122",
    addressCountry: "IN",
  },
  areaServed: "Bareilly",
  hasMap: site.mapsUrl,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FloatingActions />
        <RouteTop />
        <RevealObserver />
        <Cursor />
      </body>
    </html>
  );
}
