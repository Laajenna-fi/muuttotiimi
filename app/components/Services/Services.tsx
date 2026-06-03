import { Home, Truck, Boxes, PackageCheck } from "lucide-react";
import styles from "../Section/Section.module.css";

const items = [
  {
    icon: Home,
    title: "Kotimuutot",
    text: "Kotimuutto yksiöistä omakotitaloihin Helsingissä, Espoossa ja Vantaalla.",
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

export function Services() {
  return (
    <section id="palvelut" className={styles.tinted}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Muuttopalvelut pääkaupunkiseudulla</h2>
        <div className={styles.cards4}>
          {items.map((i) => (
            <div key={i.title} className={styles.card}>
              <i.icon className={styles.icon} />
              <div className={styles.cardTitle}>{i.title}</div>
              <p className={styles.cardText}>{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
