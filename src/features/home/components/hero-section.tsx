import { ArrowDown } from "@/components/ui/icons";
import { heroIntroduction } from "../content";
import styles from "../home.module.css";

export function HeroSection() {
  return (
<section className={styles["hero"]} aria-label="Avenra Senior Residence">
          <div className={styles["hero-background"]}>
            <video
              src="/images/Architectural_walkthrough_video_…_c6ec1a99.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          </div>
          <div className={styles["hero-shade"]} />


          <div className={styles["hero-title"]}><h1><span className={styles["title-aya"]}>AVENRA</span><span className={styles["title-sophia"]}>Senior Residence</span></h1></div>
          <div className={styles["hero-footer"]}>
            <a className={styles["scroll-link"]} href="#discover"><span className={styles["arrow-circle"]}><ArrowDown /></span><span>SCROLL DOWN</span></a>
            <p>{heroIntroduction}</p>
          </div>
        </section>
  );
}
