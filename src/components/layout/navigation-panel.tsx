import Link from "next/link";
import { navigationItems } from "@/config/site";
import { ArrowUpRight } from "@/components/ui/icons";
import styles from "./site-navigation.module.css";

export function NavigationPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div id="site-navigation" className={styles.panel} data-open={open} aria-hidden={!open} inert={!open}>
      <div className={styles.content}>
        <nav aria-label="Main navigation" className={styles.links}>
          {navigationItems.map((item, index) => (
            <Link key={item.label} href={item.href} onClick={onClose} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined}>
              <span className={styles.number}>0{index + 1}</span>
              <span>{item.label}</span>
              <span className={styles.linkArrow} aria-hidden="true"><ArrowUpRight /></span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
