import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "../components/NavBar/Navbar";
import { Hero } from "../components/Hero/Hero";
import { Services } from "../components/Services/Services";
import { Process } from "../components/Process/Process";
import { FAQ } from "../components/FAQ/FAQ";
import { Areas } from "../components/Areas/Areas";
import { Footer } from "../components/Footer/Footer";
import { areas } from "../lib/areas";
import { ORG_ID, PRICE_FROM, SITE_URL, priceFromText, site } from "../lib/site";
import section from "../components/Section/Section.module.css";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

// Only the city pages exist here; any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map(({ slug }) => ({ slug }));
}

async function getArea(params: Props["params"]) {
  const { slug } = await params;
  return areas.find((a) => a.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = await getArea(params);
  const title = `${area.title} | ${site.name}`;

  return {
    title: area.title,
    description: area.description,
    alternates: { canonical: `/${area.slug}` },
    openGraph: {
      type: "website",
      locale: "fi_FI",
      url: `/${area.slug}`,
      siteName: site.name,
      title,
      description: area.description,
      images: [site.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: area.description,
      images: [site.ogImage.url],
    },
  };
}

export default async function AreaPage({ params }: Props) {
  const area = await getArea(params);
  const url = `${SITE_URL}/${area.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#palvelu`,
        name: `Muuttopalvelu ${area.city}`,
        serviceType: "Muuttopalvelu",
        description: area.description,
        url,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: area.city },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: PRICE_FROM,
            priceCurrency: "EUR",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Etusivu",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `Muuttopalvelu ${area.city}`,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero
          title={
            <>
              Muuttopalvelu {area.city} — muutot {priceFromText}
            </>
          }
          lead={area.lead}
        />
        <nav aria-label="Murupolku" className={styles.breadcrumb}>
          <Link href="/">Etusivu</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Muuttopalvelu {area.city}</span>
        </nav>

        <section className={section.tinted}>
          <div className={section.container}>
            <h2 className={section.heading}>Muuttoapu {area.inCity}</h2>
            <p className={styles.text}>{area.districtsIntro}</p>
            <ul className={styles.districts}>
              {area.districts.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </section>

        <Services heading={`Muuttopalvelumme ${area.inCity}`} />

        <section className={section.tinted}>
          <div className={section.container}>
            <h2 className={section.heading}>
              Näin valmistaudut muuttoon {area.inCity}
            </h2>
            <div className={styles.tips}>
              {area.tips.map((t) => (
                <div key={t.title} className={section.card}>
                  <h3 className={section.cardTitle}>{t.title}</h3>
                  <p className={section.cardText}>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Process />
        <FAQ
          heading={`Usein kysyttyä muutoista ${area.inCity}`}
          items={area.faqs}
        />
        <Areas heading="Muuttopalvelu lähialueilla" exclude={area.slug} />
      </main>
      <Footer />
    </div>
  );
}
