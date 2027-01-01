import type { ReactNode } from "react";
import { Phone, CheckCircle2, Mail } from "lucide-react";
import styles from "./Hero.module.css";
import { QuoteForm } from "../QuoteForm/QuoteForm";
import { site } from "../../lib/site";

const defaultTitle = (
  <>
    Edullinen muuttopalvelu pääkaupunkiseudulla ja Kirkkonummella — muutto
    sujuu, kun homman hoitaa <span className={styles.accent}>Muuttotiimi</span>.
  </>
);

const defaultLead =
  "Luotettava ja edullinen muuttopalvelu kotitalouksille ja yrityksille " +
  "Helsingissä, Espoossa, Vantaalla ja Kirkkonummella. Pakkaamme, kannamme ja " +
  "kuljetamme — saat avaimet käteen ‑muuton ilman yllätyksiä.";

export function Hero({
  title = defaultTitle,
  lead = defaultLead,
}: Readonly<{ title?: ReactNode; lead?: string }>) {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.content}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.actions}>
            <a href={`tel:${site.phone}`} className={styles.primaryBtn}>
              <Phone className={styles.actionIcon} /> {"\u00A0"}{" "}
              {site.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.email}`}
              className={styles.secondaryBtn}
            >
              <Mail className={styles.actionIcon} /> {site.email}
            </a>
          </div>
          <div className={styles.benefits}>
            <span className={styles.benefit}>
              <CheckCircle2 className={styles.benefitIcon} /> Vakuutettu
              muuttokuljetus
            </span>
            <span className={styles.benefit}>
              <CheckCircle2 className={styles.benefitIcon} /> Kiinteä hinta, ei
              piilokuluja
            </span>
            <span className={styles.benefit}>
              <CheckCircle2 className={styles.benefitIcon} /> Kotimuutot ja
              yritysmuutot
            </span>
          </div>
        </div>
        <div className={styles.formWrap}>
          <QuoteForm compact={true} />
        </div>
      </div>
    </section>
  );
}
