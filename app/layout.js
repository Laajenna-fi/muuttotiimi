import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ORG_ID, SITE_URL, foundedYear, site } from "./lib/site";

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
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.legalName,
  category: "Muuttopalvelut",
  openGraph: {
    type: "website",
    locale: "fi_FI",
    url: SITE_URL,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [site.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.ogImage.url],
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
// moving company: name, service area and contact details. Do not add
// aggregateRating here: Google does not allow a business to mark up its own
// ratings, and breaking that rule can cost the site its rich results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "@id": ORG_ID,
  name: site.name,
  legalName: site.legalName,
  foundingDate: String(foundedYear),
  url: SITE_URL,
  image: `${SITE_URL}${site.ogImage.url}`,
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
