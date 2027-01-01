import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { priceFromText } from "../../lib/site";
import styles from "./FAQ.module.css";

type FaqItem = { q: string; a: string };

const generalFaqs: FaqItem[] = [
  {
    q: "Paljonko muutto maksaa?",
    a: `Muutot ${priceFromText}. Lopullinen hinta riippuu asunnon koosta, tavaroiden määrästä, kerroksista, hissistä ja välimatkasta. Saat kiinteän hinnan etukäteen, kun lähetät tarjouspyynnön tai soitat meille.`,
  },
  {
    q: "Millä alueilla teette muuttoja?",
    a: "Teemme kotimuuttoja ja yritysmuuttoja Helsingissä, Espoossa, Vantaalla, Kirkkonummella ja Kauniaisissa sekä lähikunnissa, kuten Sipoossa, Tuusulassa ja Järvenpäässä. Myös pidemmät kotimaan muutot onnistuvat sopimuksen mukaan – kysy edullinen muuttopalvelu omalle reitillesi.",
  },
  {
    q: "Saako muuttopalvelusta kotitalousvähennyksen?",
    a: "Muuttotyöstä ei saa kotitalousvähennystä. Verohallinnon ohjeen mukaan tavaroiden kantaminen ja kuljettaminen sekä vanhojen huonekalujen purkaminen ja kokoaminen muuton yhteydessä eivät ole vähennyskelpoisia. Vanhan ja uuden asunnon siivouksesta vähennyksen voi sen sijaan saada. Tarkista ajantasaiset ehdot osoitteesta vero.fi.",
  },
  {
    q: "Mitä eri maksutapoja tarjoamme?",
    a: "Maksutapoina on muun muassa MobilePay tai lasku. Laskulla maksaminen edellyttää kunnossa olevia luottotietoja, koska luottotiedot tarkistetaan. Jos muuton tilaaja on yritys, tarvitsemme y-tunnuksen sekä tarkat laskutustiedot.",
  },
  {
    q: "Miten tavarat pitää valmistella?",
    a: "Pakkaat tavarat itse ennen muuttopäivää. Tärkeintä on, että irtaimisto on pakattu esimerkiksi muuttolaatikoihin, banaanilaatikoihin tai säkkeihin, jotta tavarat on helppo siirtää. Kaikki siirrettävät huonekalut pitää olla tyhjennettyjä ja siirtovalmiita, ellei purkamisesta ole erikseen sovittu. Suosittelemme pakkaamaan tavarat kestäviin ja pinottaviin muuttolaatikoihin sekä suojaamaan herkästi vaurioituvat esineet, kuten television tai vaalean sohvan. Jos huonekalun pystyy purkamaan osiin, se nopeuttaa ja helpottaa muuttoa.",
  },
  {
    q: "Mitä emme muuta?",
    a: "Emme muuta irtaimiston turvallisuuden vuoksi esimerkiksi akustisia pianoja, flyygeleitä, isoja kassakaappeja, isoja asekaappeja, porealtaita, paljuja, erityisen suuria terraarioita tai akvaarioita, yli 150 kg painavia tavaroita tai huonekasveja pitkillä matkoilla talvilämpötiloissa. Suosittelemme näille omatoimista kuljetusta tai erikoiskuljetuksiin erikoistunutta palveluntarjoajaa. Epävarmoissa tilanteissa kannattaa olla yhteydessä.",
  },
  {
    q: "Voinko matkustaa kohteiden välin muuttoauton kyydissä?",
    a: "Jokaisessa muuttoajoneuvossa on kolme istumapaikkaa. Mikäli ajoneuvossa on tilaa, voit kulkea siirtymän muuttoautomme kyydissä.",
  },
  {
    q: "Tarjoammeko urakkahintaa?",
    a: "Kyllä tarjoamme. Sovimme jokaisen urakan erikseen. Voit pyytää hintatarjouksen lomakkeen kautta.",
  },
];

export function FAQ({
  heading = "Usein kysyttyä muuttopalvelusta",
  items = generalFaqs,
}: Readonly<{ heading?: string; items?: FaqItem[] }>) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{heading}</h2>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <Accordion type="single" collapsible>
          {items.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
