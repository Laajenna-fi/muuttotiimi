import Link from "next/link";
import { Truck } from "lucide-react";
import styles from "./Navbar.module.css";

export function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark}>
            <Truck className={styles.brandIcon} />
          </span>
          Muuttotiimi
        </Link>
        <nav className={styles.nav}>
          <Link href="/#prosessi">Prosessi</Link>
          <Link href="/#meista">Meistä</Link>
          <Link href="/#palvelut">Palvelut</Link>
          <Link href="/#alueet">Alueet</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
        <a href="#lomake" className={styles.cta}>
          Pyydä tarjous
        </a>
      </div>
    </header>
  );
}
