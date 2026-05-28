import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import styles from "./FAQ.module.css";

const faqs = [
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

export function FAQ() {
  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Usein kysyttyä</h2>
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
