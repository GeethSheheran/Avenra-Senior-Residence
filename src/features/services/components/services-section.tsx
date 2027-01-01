import { careServices } from "../content";
import { ServiceCarousel } from "./service-carousel";
import { OutlineLink } from "@/components/ui/outline-button";
import { siteConfig } from "@/config/site";
import styles from "../services.module.css";

export function ServicesSection() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className={styles.introduction}>
        <h2 id="services-title" className={`section-heading ${styles.heading}`}>Care that feels like home</h2>
        <OutlineLink href={siteConfig.contactUrl}>Discuss your care needs</OutlineLink>
      </div>
      <ServiceCarousel services={careServices} />
    </section>
  );
}
