import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { serviceHref, type CareService } from "../content";
import styles from "../services.module.css";

export function ServiceCard({ service, duplicate = false, layout = "carousel" }: { service: CareService; duplicate?: boolean; layout?: "carousel" | "grid" }) {
  return (
    <article id={duplicate ? undefined : service.id} className={`${styles.card} ${layout === "grid" ? styles.gridCard : ""}`}>
      <Link href={serviceHref(service.id)} className={styles.cardLink} tabIndex={duplicate ? -1 : undefined}>
        <Image src={service.image} alt="" fill sizes={layout === "grid" ? "(max-width: 800px) 86vw, 28vw" : "(max-width: 800px) 86vw, (max-width: 1100px) 44vw, 30vw"} />
        <div className={styles.shade} />
        <span className={styles.mobileArrow} aria-hidden="true"><ArrowUpRight /></span>
        <div className={styles.cardCopy}>
          <h3>{service.title}</h3>
          <div className={styles.reveal}>
            <div>
              <p>{service.description}</p>
              <span className={styles.explore}>Explore care <span aria-hidden="true">↗</span></span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
