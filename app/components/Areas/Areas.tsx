import Link from "next/link";
import { MapPin } from "lucide-react";
import { areas } from "../../lib/areas";
import section from "../Section/Section.module.css";
import styles from "./Areas.module.css";

/** Links to the city landing pages; pass `exclude` to leave out the current one. */
export function Areas({
  heading,
  exclude,
}: Readonly<{ heading: string; exclude?: string }>) {
  return (
    <section id="alueet" className={section.tinted}>
      <div className={section.container}>
        <h2 className={section.heading}>{heading}</h2>
        <div className={section.cards4}>
          {areas
            .filter((a) => a.slug !== exclude)
            .map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}`}
                className={`${section.card} ${styles.link}`}
              >
                <MapPin className={section.icon} />
                <h3 className={section.cardTitle}>Muuttopalvelu {a.city}</h3>
                <p className={section.cardText}>
                  {a.districts.slice(0, 4).join(", ")} ja muut alueet.
                </p>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
