import Image from "next/image";
import Link from "next/link";
import { OutlineLink } from "@/components/ui/outline-button";
import { navigationItems, siteConfig } from "@/config/site";
import { careServices } from "@/features/services/content";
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
            <Image src={siteConfig.logo.src} alt={siteConfig.name} width={siteConfig.logo.width} height={siteConfig.logo.height} />
          </Link>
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
        <Image
          src="/images/avenra-footer-residence.webp"
          alt="Illustration of the Avenra residence surrounded by tropical gardens, with a white passenger van and seniors enjoying the grounds."
          width={1536}
          height={1024}
          sizes="100vw"
          className={styles.sceneImage}
        />
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <span>Care. Connection. Belonging.</span>
      </div>
    </footer>
  );
}
