import Image from "next/image";
import { OutlineLink } from "@/components/ui/outline-button";
import { residenceIntroduction } from "../content";
import styles from "./discover-section.module.css";

export function DiscoverSection() {

  return (
    <section id="discover" className={styles.section} aria-labelledby="discover-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="discover-title" className="section-heading">A place to belong.<br />A life to enjoy.</h2>
          <p className={styles.description}>{residenceIntroduction.description}</p>
          <OutlineLink href="/about">Discover more</OutlineLink>
        </div>
        <div className={styles.imagery}>
          <div className={styles.mainImage}>
            <Image src="/images/villa.webp" alt="A white villa surrounded by green lawns and tropical trees" fill sizes="(max-width: 700px) 80vw, 44vw" />
          </div>
          <div className={styles.insetImage}>
            <Image src="/images/garden.webp" alt="A peaceful garden with palm trees and poolside seating" fill sizes="(max-width: 700px) 44vw, 23vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
