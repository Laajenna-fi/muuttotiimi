import { CheckCircle2 } from "lucide-react";
import { PRICE_FROM, companyAge, foundedYear } from "../../lib/site";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="meista" className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h2 className={styles.heading}>
            Meistä — muuttofirma pääkaupunkiseudulla
          </h2>
          <p className={styles.text}>
            Muuttotiimi on pääkaupunkiseudulla toimiva muuttofirma, joka on
            perustettu vuonna {foundedYear} helpottamaan tavallisten ihmisten arkea. Emme
            myy hifistelyä — myymme rehellistä muuttotyötä reiluun hintaan.
            Tiimimme koostuu kokeneista muuttomiehistä ja ‑naisista, jotka
            tietävät miten hauras kaappi nostetaan portaissa kolhuitta.
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <CheckCircle2 className={styles.listIcon} /> Yli 1 000
              onnistunutta muuttoa pääkaupunkiseudulla
            </li>
            <li className={styles.listItem}>
              <CheckCircle2 className={styles.listIcon} /> Vastuuvakuutus
              aina mukana
            </li>
          </ul>
        </div>
        <div className={styles.statsGrid}>
          {[
            { n: "1 000+", l: "Muuttoa" },
            { n: `${PRICE_FROM}\u00A0€`, l: "Muutot alkaen" },
            { n: `${companyAge()}\u00A0v`, l: "Kokemusta" },
          ].map((s) => (
            <div key={s.l} className={styles.statCard}>
              <div className={styles.statValue}>{s.n}</div>
              <div className={styles.statLabel}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
