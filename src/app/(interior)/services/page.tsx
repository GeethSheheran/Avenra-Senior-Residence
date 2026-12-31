import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { careServices, serviceHref } from "@/features/services/content";
import { ServicesReveal } from "@/features/services/components/services-reveal";
import { ServicePreviews } from "@/features/services/components/service-previews";
import { ServicesHeroScroll } from "@/features/services/components/services-hero-scroll";
import { OutlineLink } from "@/components/ui/outline-button";
import { FaqSection } from "@/features/faq/faq-section";
import { ContactSection } from "@/features/contact/contact-section";
import { ChatDemo } from "@/features/faq/chat-demo";
import pageStyles from "@/features/services/services-page.module.css";

export const metadata = pageMetadata("Senior care services", "Explore residential care, nursing, rehabilitation, respite, and daily living support at Avenra.", "/services");

export default function ServicesPage() {
  return <ServicesReveal>
    <ServicesHeroScroll>
    <header className={pageStyles.hero}>
      <div className={pageStyles.heroContent} data-hero-content>
        <h1><span className={pageStyles.heroTitle}>Thoughtful care.</span><span className={pageStyles.heroSubtitle}>Every step of the way.</span></h1>
        <div className={pageStyles.heroBottom}>
          <p><span className={pageStyles.descriptionLine}>From everyday assistance to more dedicated support,</span>{" "}<span className={pageStyles.descriptionLine}>explore care that respects individual routines,</span>{" "}<span className={pageStyles.descriptionLine}>preferences, and needs.</span></p>
          <OutlineLink href="/contact" className={pageStyles.heroButton}>Discuss your needs</OutlineLink>
        </div>
        <ServicePreviews />
      </div>
      <div className={pageStyles.heroMedia}>
        <Image src="/images/services/companionship.jpg" alt="Older adults enjoying time together" fill preload sizes="100vw" className={pageStyles.heroImage} />
      </div>
    </header>
    </ServicesHeroScroll>
    <div className={pageStyles.overHero}>
    <section id="services" className={pageStyles.services} aria-labelledby="services-title">
      <div className={pageStyles.container}>
        <h2 id="services-title" data-scroll-reveal>Care that feels like home</h2>
        <div className={pageStyles.grid}>
          {careServices.map((service) => (
            <article id={service.id} key={service.id} className={pageStyles.card} data-scroll-reveal>
              <div className={pageStyles.cardImage}>
                <Image src={service.image} alt={service.title} fill sizes="(max-width: 650px) 86vw, (max-width: 1050px) 43vw, 28vw" />
              </div>
              <div className={pageStyles.cardContent}>
                <h3><Link href={serviceHref(service.id)}>{service.title}</Link></h3>
                <p>{service.description}</p>
                <OutlineLink href={serviceHref(service.id)} className={pageStyles.serviceLink}>Explore service <span aria-hidden="true">↗</span></OutlineLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className={pageStyles.support} aria-labelledby="support-title">
      <div className={pageStyles.supportInner}>
        <div className={pageStyles.supportCopy}>
          <h2 id="support-title" className="section-heading">Let’s find the right support</h2>
          <p>Tell us what matters to you and your family. We can discuss care needs, accommodation, and the next steps together.</p>
          <OutlineLink href="/contact">Contact us</OutlineLink>
        </div>
        <div className={pageStyles.phoneCrop}>
          <div className={pageStyles.phone}>
            <div className={pageStyles.phoneStatus} aria-hidden="true"><span>9:41</span><span className={pageStyles.phoneIsland} /><span>▮▮▮ ▰</span></div>
            <ChatDemo phone />
          </div>
        </div>
      </div>
    </section>
    <FaqSection />
    <ContactSection />
    </div>
  </ServicesReveal>;
}
