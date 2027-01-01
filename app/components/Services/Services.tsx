import { Home, Truck, Boxes, PackageCheck } from "lucide-react";
import styles from "../Section/Section.module.css";

const items = [
  {
    icon: Home,
    title: "Kotimuutot",
    text: "Kotimuutto yksiöistä omakotitaloihin Helsingissä, Espoossa, Vantaalla ja Kirkkonummella.",
  },
  {
    icon: Truck,
    title: "Yritysmuutot",
    text: "Yritys- ja toimistomuutot ilta- ja viikonloppuaikoina ilman katkoja liiketoimintaan.",
  },
  {
    icon: Boxes,
    title: "Pakkauspalvelu",
    text: "Pakkaamme tavarasi turvallisesti muuttolaatikoihin ja merkitsemme laatikot.",
  },
  {
    icon: PackageCheck,
    title: "Purkupalvelu",
    text: "Purkamme ja kuljetamme tavarat uudessa kodissa haluttuihin paikkoihin.",
  },
];

export function Services({
  heading = "Muuttopalvelut pääkaupunkiseudulla",
}: Readonly<{ heading?: string }>) {
  return (
    <section id="palvelut" className={styles.tinted}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{heading}</h2>
        <div className={styles.cards4}>
          {items.map((i) => (
            <div key={i.title} className={styles.card}>
              <i.icon className={styles.icon} />
              <h3 className={styles.cardTitle}>{i.title}</h3>
              <p className={styles.cardText}>{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
