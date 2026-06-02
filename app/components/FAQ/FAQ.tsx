import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import styles from "./FAQ.module.css";

const faqs = [
  {
    q: "Millä alueilla teette muuttoja?",
    a: "Teemme kotimuuttoja ja yritysmuuttoja koko pääkaupunkiseudulla: Helsinki, Espoo, Vantaa ja Kauniainen sekä lähikunnat kuten Kirkkonummi, Sipoo, Tuusula ja Järvenpää. Myös pidemmät kotimaan muutot onnistuvat sopimuksen mukaan – kysy edullinen muuttopalvelu omalle reitillesi.",
  },
  {
    q: "Saako muuttopalvelusta kotitalousvähennyksen?",
    a: "Kyllä. Muuttopalvelumme työn osuus on kotitalousvähennyskelpoinen, kun muutto tehdään kotitalouteen. Vähennys pienentää muuton lopullista hintaa merkittävästi. Saat laskun erittelyn, josta verottajan edellyttämä työn osuus käy ilmi.",
  },
  {
    q: "Mitä eri maksutapoja tarjoamme?",
    a: "Maksutapoina on muun muassa MobilePay tai lasku. Laskulla maksaminen edellyttää kunnossa olevia luottotietoja, koska luottotiedot tarkistetaan. Jos muuton tilaaja on yritys, tarvitsemme y-tunnuksen sekä tarkat laskutustiedot.",
  },
  {
    q: "Miten tavarat pitää valmistella?",
    a: "Tärkeintä on, että irtaimisto on pakattu esimerkiksi muuttolaatikoihin, banaanilaatikoihin tai säkkeihin, jotta tavarat on helppo siirtää. Kaikki siirrettävät huonekalut pitää olla tyhjennettyjä ja siirtovalmiita, ellei purkamisesta ole erikseen sovittu. Suosittelemme pakkaamaan tavarat kestäviin ja pinottaviin muuttolaatikoihin sekä suojaamaan herkästi vaurioituvat esineet, kuten television tai vaalean sohvan. Jos huonekalun pystyy purkamaan osiin, se nopeuttaa ja helpottaa muuttoa.",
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

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export function FAQ() {
  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Usein kysyttyä muuttopalvelusta</h2>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <Accordion type="single" collapsible>
          {faqs.map((f, i) => (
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
