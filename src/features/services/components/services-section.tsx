import { careServices } from "../content";
import { ServiceCard } from "./service-card";
import styles from "../services.module.css";

export function ServicesSection() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className={styles.container}>
        <h2 id="services-title" className={`section-heading ${styles.heading}`}>Care that feels like home</h2>
        <div className={styles.grid}>
          {careServices.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </div>
    </section>
  );
}
