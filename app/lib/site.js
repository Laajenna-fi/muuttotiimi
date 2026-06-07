// Central place for business / SEO constants so metadata, structured data,
// sitemap, robots and the visible UI all stay in sync.

export const SITE_URL = "https://www.muuttotiimi.fi";

export const site = {
  name: "Muuttotiimi",
  legalName: "Renovim Oy",
  url: SITE_URL,
  // Short, keyword-rich tagline used across metadata.
  tagline: "Edullinen ja luotettava muuttopalvelu pääkaupunkiseudulla",
  description:
    "Muuttotiimi on edullinen ja luotettava muuttopalvelu pääkaupunkiseudulla. " +
    "Hoidamme kotimuutot, yritysmuutot, pakkauspalvelun ja muuttokuljetukset " +
    "Helsingissä, Espoossa ja Vantaalla – kiinteällä hinnalla ja kotitalousvähennyksellä.",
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
    "Kauniainen",
    "Kirkkonummi",
    "Sipoo",
    "Tuusula",
    "Järvenpää",
  ],
  ogImage: "/hero-background.jpg",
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
    "muutto pääkaupunkiseutu",
    "kotitalousvähennys muutto",
    "avaimet käteen muutto",
  ],
};
