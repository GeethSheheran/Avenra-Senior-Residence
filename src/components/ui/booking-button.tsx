import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "./icons";
import styles from "./booking-button.module.css";

export function BookingButton() {
  return (
    <a className={styles.button} href={siteConfig.bookingUrl} target="_blank" rel="noreferrer" aria-label="Book your stay">
      <span className={styles.full}>BOOK YOUR STAY</span><span className={styles.short}>BOOK</span>
      <span className={styles.icon}><ArrowUpRight /></span>
    </a>
  );
}
