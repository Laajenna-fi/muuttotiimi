import { Truck } from "lucide-react";
import styles from "./Footer.module.css";
import { areas } from "../../lib/areas";
import { site } from "../../lib/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <div className={styles.brandRow}>
            <span className={styles.brandMark}>
              <Truck className={styles.brandIcon} />
            </span>
            Muuttotiimi
          </div>
          <p className={styles.text}>
            Edullinen ja luotettava muuttopalvelu ja muuttoapu
            pääkaupunkiseudulla — Helsinki, Espoo, Vantaa ja
            Kirkkonummi. {site.legalName},
            Y-tunnus {site.businessId}.
          </p>
        </div>
        <div className={styles.textColumn}>
          <div className={styles.label}>Yhteys</div>
          <p className={styles.contactLine}>
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div className={styles.textColumn}>
          <div className={styles.label}>Toimialueet</div>
          <ul className={styles.linkList}>
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.slug}`}>Muuttopalvelu {a.city}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.textColumn}>
          <div className={styles.label}>Maksutavat</div>
          <div className={styles.payments}>
            {["Visa", "Mastercard", "MobilePay", "Lasku", "Käteinen"].map(
              (p) => (
                <span key={p} className={styles.payTag}>
                  {p}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        © {new Date().getFullYear()} {site.name} — {site.legalName} —
        Rakentanut:{" "}
        <Link
          href="https://laajenna.fi"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "underline", color: "blue" }}
        >
          Laajenna.fi
        </Link>
      </div>
    </footer>
  );
}
