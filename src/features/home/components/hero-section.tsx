import { ArrowDown } from "@/components/ui/icons";
import { heroIntroductionLines } from "../content";
import { HeroVideo } from "./hero-video";
import styles from "../home.module.css";

export function HeroSection() {
  return (
<section className={styles["hero"]} aria-label="Avenra Senior Residence">
          <div className={styles["hero-background"]}>
            <HeroVideo />
          </div>
          <div className={styles["hero-shade"]} />


          <div className={styles["hero-title"]}><h1><span className={styles["title-aya"]}>AVENRA</span><span className={styles["title-sophia"]}>Senior Residence</span></h1></div>
          <div className={styles["hero-footer"]}>
            <a className={styles["scroll-link"]} href="#discover"><span className={styles["arrow-circle"]}><ArrowDown /></span><span>SCROLL DOWN</span></a>
            <p>{heroIntroductionLines.map((line, index) => <span key={line}>{index > 0 ? " " : ""}{line}</span>)}</p>
          </div>
        </section>
  );
}
