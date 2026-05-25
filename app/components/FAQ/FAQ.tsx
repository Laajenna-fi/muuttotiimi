import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import styles from "./FAQ.module.css";

const faqs = [
  {
    q: "Mihin hinta perustuu?",
    a: "Kiinteä hinta lasketaan asunnon koon, etäisyyden ja lisäpalveluiden mukaan. Ei tuntiveloitusta — tiedät hinnan etukäteen.",
  },
  {
    q: "Onko kuljetus vakuutettu?",
    a: "Kyllä, kuljetuksella on aina vastuuvakuutus.",
  },
  {
    q: "Kuinka aikaisin pitää varata?",
    a: "Mielellään 1–2 viikkoa etukäteen, mutta usein onnistuu lyhyemmälläkin varoitusajalla.",
  },
  {
    q: "Saako laskun verovähennyksenä?",
    a: "Kyllä — olemme ennakkoperintärekisterissä, joten kotitalousvähennys koskee meitä.",
  },
  {
    q: "Hoidatteko jätekuljetukset?",
    a: "Hoidamme myös tarpeettomien tavaroiden poiskuljetuksen erillistä korvausta vastaan.",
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
