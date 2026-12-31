import { siteConfig } from "@/config/site";
import { OutlineLink } from "./outline-button";
import styles from "./contact-button.module.css";

export function ContactButton({ onClick }: { onClick?: () => void }) {
  return (
    <OutlineLink href={siteConfig.contactUrl} onClick={onClick} aria-label="Contact us" title="Contact us">
      <span className={styles.label}>Contact Us</span>
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 13v-1a8 8 0 0 1 16 0v1M4 12H3v6h4v-6H4Zm16 0h1v6h-4v-6h3Zm0 6v1a2 2 0 0 1-2 2h-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </OutlineLink>
  );
}
