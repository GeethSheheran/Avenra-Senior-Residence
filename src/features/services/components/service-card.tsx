import Image from "next/image";
import type { CareService } from "../content";
import styles from "../services.module.css";

export function ServiceCard({ service }: { service: CareService }) {
  return (
    <article id={service.id} className={styles.card} aria-labelledby={`${service.id}-title`}>
      <div className={styles.image}>
        <Image src={service.image} alt="" fill sizes="(max-width: 700px) 86vw, (max-width: 1100px) 43vw, (min-width: 1900px) 520px, 28vw" />
      </div>
      <h3 id={`${service.id}-title`}>{service.title}</h3>
      <p>{service.description}</p>
    </article>
  );
}
