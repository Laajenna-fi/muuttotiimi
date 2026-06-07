import { Phone, Sparkles, CheckCircle2, Mail } from "lucide-react";
import styles from "./Hero.module.css";
import { QuoteForm } from "../QuoteForm/QuoteForm";
import { site } from "../../lib/site";

export function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.content}>
          {/* <span className={styles.badge}>
            <Sparkles className={styles.badgeIcon} /> Reilut hinnat, ei
            piilokuluja
          </span> */}
          <h1 className={styles.title}>
            Edullinen muuttopalvelu pääkaupunkiseudulla — muutto sujuu, kun
            homman hoitaa <span className={styles.accent}>Muuttotiimi</span>.
          </h1>
          <p className={styles.lead}>
            Luotettava ja edullinen muuttopalvelu kotitalouksille ja yrityksille
            Helsingissä, Espoossa ja Vantaalla. Pakkaamme, kannamme ja
            kuljetamme — saat avaimet käteen ‑muuton ilman yllätyksiä.
          </p>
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
              <CheckCircle2 className={styles.benefitIcon} /> Kotitalousvähennys
              & Y-tunnus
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
