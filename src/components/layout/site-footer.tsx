import Image from "next/image";
import Link from "next/link";
import { OutlineLink } from "@/components/ui/outline-button";
import { navigationItems, siteConfig } from "@/config/site";
import { careServices } from "@/features/services/content";
import { FooterSocials } from "./footer-socials";
import { FooterVideo } from "./footer-video";
import styles from "./site-footer.module.css";

const footerGroups = [
  { title: "Avenra", links: navigationItems },
  {
    title: "Care & support",
    links: careServices.slice(0, 4).map((service) => ({
      label: service.title,
      href: `/services#${service.id}`,
    })),
  },
  {
    title: "Everyday living",
    links: careServices.slice(8).map((service) => ({
      label: service.title,
      href: `/services#${service.id}`,
    })),
  },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.identity}>
          <Link href="/" className={styles.brand} aria-label={`${siteConfig.name} home`}>
            <Image src="/images/footerSVG.svg" alt={siteConfig.name} width={siteConfig.logo.width} height={siteConfig.logo.height} />
          </Link>
          <FooterSocials />
        </div>
        <div className={styles.details}>
          <section className={styles.invitation} aria-labelledby="footer-invitation">
            <h2 id="footer-invitation">Your next chapter starts here.</h2>
            <p>Let’s talk about what matters to you and your family.</p>
            <OutlineLink href={siteConfig.contactUrl}>Start a conversation</OutlineLink>
          </section>
          <div className={styles.directory}>
            {footerGroups.map((group) => (
              <nav key={group.title} aria-label={`Footer: ${group.title}`} className={styles.group}>
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.scene}>
        <FooterVideo />
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <span>Care. Connection. Belonging.</span>
      </div>
    </footer>
  );
}
