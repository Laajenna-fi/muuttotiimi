import { Truck } from "lucide-react";
import styles from "./Footer.module.css";
import { site } from "../../lib/site";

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
            pääkaupunkiseudulla — Helsinki, Espoo ja Vantaa. {site.legalName},
            Y-tunnus {site.businessId}.
          </p>
        </div>
        <div className={styles.textColumn}>
          <div className={styles.label}>Yhteys</div>
          <p className={styles.contactLine}>040 123 4567</p>
          <p>info@muuttotiimi.fi</p>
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
          <p className={styles.smallText}>
            Kotitalousvähennyskelpoinen muuttopalvelu.
          </p>
        </div>
      </div>
      <div className={styles.copyright}>
        © {new Date().getFullYear()} {site.name} — {site.legalName}
      </div>
    </footer>
  );
}
