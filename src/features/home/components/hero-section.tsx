import Image from "next/image";
import { ArrowDown } from "@/components/ui/icons";
import styles from "../home.module.css";

export function HeroSection() {
  return (
<section className={styles["hero"]} aria-label="Aya Sophia Villa Garden Hotel">
          <div className={styles["hero-background"]}><Image src="/images/hero-pool.webp" alt="An infinity pool overlooking the ocean at sunset at Aya Sophia Villa" fill sizes="100vw" preload /></div>
          <div className={styles["hero-shade"]} />


          <div className={styles["hero-title"]}><h1><span className={styles["title-aya"]}>AVENRA</span><span className={styles["title-sophia"]}>Senior Residence</span></h1></div>
          <div className={styles["hero-footer"]}>
            <a className={styles["scroll-link"]} href="#discover"><span className={styles["arrow-circle"]}><ArrowDown /></span><span>SCROLL DOWN</span></a>
            <p>Welcome to Aya Sophia, a luxury hotel offering you a unique experience with nature.</p>
          </div>
        </section>
  );
}
