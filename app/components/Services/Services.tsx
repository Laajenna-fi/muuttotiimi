import { Home, Truck, Boxes, PackageCheck } from "lucide-react";
import styles from "../Section/Section.module.css";

const items = [
  {
    icon: Home,
    title: "Kotimuutot",
    text: "Yksiöistä omakotitaloihin pääkaupunkiseudulla.",
  },
  {
    icon: Truck,
    title: "Yritysmuutot",
    text: "Toimisto- ja liiketilamuutot ilta- ja viikonloppuaikoina.",
  },
  {
    icon: Boxes,
    title: "Pakkauspalvelu",
    text: "Pakkaamme tavarasi turvallisesti ja merkitsemme laatikot.",
  },
  {
    icon: PackageCheck,
    title: "Purkupalvelu",
    text: "Purkamme tavarat uudessa kodissa haluttuihin paikkoihin.",
  },
];

export function Services() {
  return (
    <section id="palvelut" className={styles.tinted}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Palvelut</h2>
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
