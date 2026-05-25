import { ClipboardList, CalendarCheck, Boxes, Home } from "lucide-react";
import styles from "../Section/Section.module.css";

const steps = [
  {
    icon: ClipboardList,
    title: "1. Tarjous",
    text: "Kerro muuton tiedot, lähetämme kiinteän hinnan.",
  },
  {
    icon: CalendarCheck,
    title: "2. Sovitaan aika",
    text: "Valitset sopivan päivän kalenterista.",
  },
  {
    icon: Boxes,
    title: "3. Pakkaus & kuljetus",
    text: "Hoidamme kaiken huolellisesti puolestasi.",
  },
  {
    icon: Home,
    title: "4. Uusi koti",
    text: "Tavarat paikoillaan ja avaimet käteen.",
  },
];

export function Process() {
  return (
    <section id="prosessi" className={styles.tinted}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Näin muutto etenee</h2>
        <div className={styles.cards4}>
          {steps.map((s) => (
            <div key={s.title} className={styles.card}>
              <s.icon className={styles.icon} />
              <div className={styles.cardTitle}>{s.title}</div>
              <p className={styles.cardText}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
