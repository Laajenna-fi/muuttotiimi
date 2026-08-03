import { CheckCircle2 } from "lucide-react";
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
            perustettu vuonna 2018 helpottamaan tavallisten ihmisten arkea. Emme
            myy hifistelyä — myymme rehellistä muuttotyötä reiluun hintaan.
            Tiimimme koostuu kokeneista muuttomiehistä ja ‑naisista, jotka
            tietävät miten hauras kaappi nostetaan portaissa kolhuitta.
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <CheckCircle2 className={styles.listIcon} /> Yli 2 000
              onnistunutta muuttoa pääkaupunkiseudulla
            </li>
            <li className={styles.listItem}>
              <CheckCircle2 className={styles.listIcon} /> Keskiarvio 4,9/5
              asiakasarvioissa
            </li>
            <li className={styles.listItem}>
              <CheckCircle2 className={styles.listIcon} /> Vastuuvakuutus ja
              kotitalousvähennys aina mukana
            </li>
          </ul>
        </div>
        <div className={styles.statsGrid}>
          {[
            { n: "1 000+", l: "Muuttoa" },
            { n: "4,9★", l: "Arvio" },
            { n: "6 v", l: "Kokemusta" },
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
