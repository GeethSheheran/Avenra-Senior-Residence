import Image from "next/image";
import Link from "next/link";
import type { RefObject } from "react";
import { siteConfig } from "@/config/site";
import { BookingButton } from "@/components/ui/booking-button";
import styles from "./site-navigation.module.css";

type Props = {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

export function SiteHeader({ open, onToggle, onClose, toggleRef }: Props) {
  return (
    <header className={styles.header} data-menu-open={open}>
      <button ref={toggleRef} className={styles.toggle} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={onToggle}>
        <span /><span />
      </button>
      <Link href="/" className={styles.brand} aria-label={`${siteConfig.name} home`} onClick={onClose}>
        <Image src={siteConfig.logo.src} alt={siteConfig.name} width={siteConfig.logo.width} height={siteConfig.logo.height} preload />
      </Link>
      <BookingButton />
    </header>
  );
}
