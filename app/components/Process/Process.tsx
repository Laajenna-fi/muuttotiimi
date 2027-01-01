import { Fragment } from "react";
import {
  ArrowRight,
  ArrowDown,
  CalendarCheck,
  Truck,
  ClipboardList,
  Home,
} from "lucide-react";
import styles from "./Process.module.css";

const steps = [
  {
    icon: ClipboardList,
    title: "1. Tarjous",
    text: "Kerro muuton tiedot, lähetämme kiinteän hinnan muuttopalvelusta.",
  },
  {
    icon: CalendarCheck,
    title: "2. Sovitaan aika",
    text: "Valitset sopivan muuttopäivän kalenterista.",
  },
  {
    icon: Truck,
    title: "3. Kantaminen & kuljetus",
    text: "Kannamme ja kuljetamme tavarasi huolellisesti perille.",
  },
  {
    icon: Home,
    title: "4. Uusi koti",
    text: "Tavarat ovat paikoillaan uudessa kodissa.",
  },
];

export function Process() {
  return (
    <section id="prosessi" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.kicker}>Prosessi</p>
          <h2 className={styles.heading}>Näin edullinen muutto etenee</h2>
        </div>
        <div className={styles.flow}>
          {steps.map((step, index) => (
            <Fragment key={step.title}>
              <div className={styles.step}>
                <div className={styles.iconWrap}>
                  <step.icon className={styles.icon} />
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.cardTitle}>{step.title}</div>
                  <p className={styles.cardText}>{step.text}</p>
                </div>
              </div>
              {index < steps.length - 1 ? (
                <div className={styles.connector} aria-hidden="true">
                  <ArrowRight className={styles.connectorIconDesktop} />
                  <ArrowDown className={styles.connectorIconMobile} />
                </div>
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
