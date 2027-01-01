// Central place for business / SEO constants so metadata, structured data,
// sitemap, robots and the visible UI all stay in sync.

export const SITE_URL = "https://www.muuttotiimi.fi";

// schema.org @id of the company; other structured data refers to it.
export const ORG_ID = `${SITE_URL}/#muuttotiimi`;

export const site = {
  name: "Muuttotiimi",
  legalName: "Renovim Oy",
  url: SITE_URL,
  // Homepage <title>: names the target cities, under ~65 characters.
  title: "Muuttopalvelu Helsinki, Espoo, Vantaa ja Kirkkonummi | Muuttotiimi",
  description:
    "Edullinen muuttopalvelu Helsingissä, Espoossa, Vantaalla ja Kirkkonummella. " +
    "Kotimuutot, yritysmuutot ja pakkaus kiinteällä hinnalla. Pyydä tarjous!",
  phone: "+358449778188",
  phoneDisplay: "+358 44 977 8188",
  email: "info@muuttotiimi.fi",
  businessId: "3209078-4",
  priceRange: "€€",
  // Primary brand colour (matches --primary in globals.css).
  themeColor: "#2f5fd8",
  // Approximate Helsinki city-centre coordinates for local SEO / geo tags.
  geo: { latitude: 60.1699, longitude: 24.9384 },
  // The capital region + neighbouring municipalities we serve.
  areaServed: [
    "Helsinki",
    "Espoo",
    "Vantaa",
    "Kirkkonummi",
    "Kauniainen",
    "Sipoo",
    "Tuusula",
    "Järvenpää",
  ],
  ogImage: {
    url: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "Muuttotiimin muuttajat kantavat muuttolaatikoita pakettiautoon",
  },
  keywords: [
    "muuttopalvelu",
    "muuttofirma",
    "muuttoapu",
    "edullinen muutto",
    "edullinen muuttopalvelu",
    "luotettava muuttopalvelu",
    "kotimuutto",
    "yritysmuutto",
    "toimistomuutto",
    "pakkauspalvelu",
    "purkupalvelu",
    "muuttokuljetus",
    "muuttolaatikot",
    "muuttoauto",
    "muuttopalvelu Helsinki",
    "muuttopalvelu Espoo",
    "muuttopalvelu Vantaa",
    "muuttopalvelu Kirkkonummi",
    "muutto pääkaupunkiseutu",
    "avaimet käteen muutto",
  ],
};
