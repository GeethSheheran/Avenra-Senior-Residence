import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "./icons";
import styles from "./contact-button.module.css";

export function ContactButton() {
  return (
    <a className={styles.button} href={siteConfig.contactUrl} target="_blank" rel="noreferrer" aria-label="Contact Us">
      <span className={styles.label}>Contact Us</span>
      <span className={styles.icon}><ArrowUpRight /></span>
    </a>
  );
}
