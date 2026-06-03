import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, site } from "./lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** @type {import("next").Metadata} */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} – ${site.tagline}`,
    template: `%s | ${site.name} – Muuttopalvelu pääkaupunkiseudulla`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.legalName, url: SITE_URL }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "Muuttopalvelut",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fi_FI",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} – ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 675,
        alt: "Muuttotiimi – edullinen muuttopalvelu pääkaupunkiseudulla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} – ${site.tagline}`,
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  // Local SEO hints for the capital region.
  other: {
    "geo.region": "FI-18",
    "geo.placename": "Helsinki",
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
  },
};

/** @type {import("next").Viewport} */
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: site.themeColor,
};

// Structured data (schema.org) so Google can show rich results for the
// moving company: name, service area, contact details and reviews.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "@id": `${SITE_URL}/#muuttotiimi`,
  name: site.legalName,
  alternateName: site.name,
  url: SITE_URL,
  image: `${SITE_URL}${site.ogImage}`,
  description: site.description,
  telephone: site.phone,
  email: site.email,
  priceRange: site.priceRange,
  vatID: `FI${site.businessId.replace("-", "")}`,
  taxID: site.businessId,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Helsinki",
    addressRegion: "Uusimaa",
    addressCountry: "FI",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "08:00",
    closes: "20:00",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2000",
    bestRating: "5",
  },
  knowsAbout: [
    "Kotimuutto",
    "Yritysmuutto",
    "Toimistomuutto",
    "Pakkauspalvelu",
    "Purkupalvelu",
    "Muuttokuljetus",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fi" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
