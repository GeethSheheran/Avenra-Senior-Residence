import Image from "next/image";
import Link from "next/link";
import type { RefObject } from "react";
import { siteConfig } from "@/config/site";
import { ContactButton } from "@/components/ui/contact-button";
import styles from "./site-navigation.module.css";

type Props = {
  open: boolean;
  scrolled: boolean;
  onToggle: () => void;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

export function SiteHeader({ open, scrolled, onToggle, onClose, toggleRef }: Props) {
  return (
    <header className={styles.header} data-site-header data-menu-open={open} data-scrolled={scrolled}>
      <button ref={toggleRef} className={styles.toggle} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={onToggle}>
        <span /><span />
      </button>
      <Link href="/" className={styles.brand} aria-label={`${siteConfig.name} home`} onClick={onClose}>
        <Image src={siteConfig.logo.src} alt={siteConfig.name} width={siteConfig.logo.width} height={siteConfig.logo.height} preload />
      </Link>
      <ContactButton onClick={onClose} />
    </header>
  );
}
