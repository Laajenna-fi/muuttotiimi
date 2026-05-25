import { Phone, Truck } from "lucide-react";
import styles from "./Navbar.module.css";

export function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#" className={styles.brand}>
          <span className={styles.brandMark}>
            <Truck className={styles.brandIcon} />
          </span>
          Muuttotiimi
        </a>
        <nav className={styles.nav}>
          <a href="#prosessi">Prosessi</a>
          <a href="#meista">Meistä</a>
          <a href="#palvelut">Palvelut</a>
          <a href="#faq">FAQ</a>
          <a href="#yhteys">Yhteys</a>
        </nav>
        <a href="tel:+358401234567" className={styles.cta}>
          <Phone className={styles.ctaIcon} /> 040 123 4567
        </a>
      </div>
    </header>
  );
}
