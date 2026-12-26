import type { Metadata } from "next";
import { ServicesSection } from "@/features/services/components/services-section";
import { OutlineLink } from "@/components/ui/outline-button";
import styles from "@/components/sections/interior.module.css";

export const metadata: Metadata = { title: "Care & services | Avenra Senior Residence", description: "Explore residential care, nursing, rehabilitation, respite, and daily living support at Avenra." };

export default function ServicesPage() {
  return <>
    <header className={styles.container}><div className={styles.intro} style={{ marginBottom: 0 }}><p className={styles.eyebrow}>Our care & services</p><h1 className={styles.title}>Thoughtful care.<br />Every step of the way.</h1><p className={styles.text}>From everyday assistance to more dedicated support, explore care that respects individual routines, preferences, and needs.</p><OutlineLink href="/contact">Discuss your needs</OutlineLink></div></header>
    <ServicesSection />
    <section className={styles.cta}><div className={styles.ctaInner}><h2 className={`section-heading ${styles.heading}`}>Let’s find the right support</h2><p className={styles.text}>Tell us what matters to you and your family. We can discuss care needs, accommodation, and the next steps together.</p><OutlineLink href="/contact">Contact us</OutlineLink></div></section>
  </>;
}
