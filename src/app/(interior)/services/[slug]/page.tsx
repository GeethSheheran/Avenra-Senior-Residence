import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { careServices, serviceHref } from "@/features/services/content";
import { serviceDetails } from "@/features/services/service-details";
import { OutlineLink } from "@/components/ui/outline-button";
import { StructuredData } from "@/components/seo/structured-data";
import { absoluteUrl, pageMetadata, siteUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import buttonStyles from "@/components/ui/outline-button.module.css";
import styles from "@/features/services/service-detail.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return careServices.map(({ id }) => ({ slug: id })); }
function findService(slug: string) {
  const service = careServices.find(({ id }) => id === slug);
  if (!service) notFound();
  return service;
}
export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  return pageMetadata(serviceDetails[service.id].heading, service.description, serviceHref(service.id), service.image);
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  const detail = serviceDetails[service.id];
  const related = detail.related.map((id) => careServices.find((item) => item.id === id)!);
  const url = absoluteUrl(serviceHref(service.id));

  return <>
    {siteUrl && <StructuredData data={{
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Service", "@id": `${url}#service`, name: detail.heading, description: service.description, url, image: absoluteUrl(service.image), provider: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteConfig.name, url: siteUrl } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Care & services", item: absoluteUrl("/services") },
          { "@type": "ListItem", position: 3, name: detail.heading, item: url },
        ] },
      ],
    }} />}
    <div className={styles.detailPage}>
    <div className={`${styles.container} ${styles.heroPanel}`}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <ol><li><Link href="/">Home</Link></li><li><Link href="/services">Care & services</Link></li><li aria-current="page">{service.title}</li></ol>
      </nav>
      <header className={styles.hero}>
        <div>
          <h1>{detail.heading}</h1>
          <p className={styles.lead}>{detail.introduction}</p>
          <OutlineLink href="/contact">Discuss your care needs</OutlineLink>
        </div>
        <div className={styles.heroImage}><Image src={service.image} alt={`Illustrative photograph for ${service.title.toLowerCase()}`} fill preload sizes="(max-width: 800px) 86vw, 44vw" /></div>
      </header>
    </div>
    <div className={styles.bodyPanel}>
    <div className={styles.container}>
      <nav className={styles.contents} aria-label="On this page"><a href="#overview">Overview</a><a href="#support">Support</a><a href="#planning">Planning a stay</a><a href="#questions">Questions</a></nav>
      <section id="overview" className={styles.overview} aria-labelledby="overview-title">
        <h2 id="overview-title" className="section-heading">Support around the person</h2>
        <p>{detail.overview}</p>
      </section>
      <section id="support" className={styles.section} aria-labelledby="support-title">
        <h2 id="support-title" className="section-heading">What to discuss with us</h2>
        <div className={styles.supportGrid}>{detail.support.map((item, index) => <article key={item.title} className={styles.supportCard}><span className={styles.number} aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>
      <section id="planning" className={styles.planning} aria-labelledby="planning-title">
        <div><h2 id="planning-title" className="section-heading">Planning the next step</h2><p>Start with a conversation about the person’s needs. Confirm suitability, availability, and fees with Avenra before arranging a stay.</p></div>
        <ol>{detail.planning.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>
      <section id="questions" className={styles.section} aria-labelledby="questions-title">
        <h2 id="questions-title" className="section-heading">Your questions, answered</h2>
        <div className={styles.faq}>{detail.questions.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </section>
      <section className={styles.section} aria-labelledby="related-title">
        <div className={styles.relatedHeading}><h2 id="related-title" className="section-heading">Related care and support</h2><OutlineLink href="/services">View all services</OutlineLink></div>
        <div className={styles.relatedGrid}>{related.map((item) => <Link key={item.id} href={serviceHref(item.id)} className={styles.relatedCard}><div className={styles.relatedImage}><Image src={item.image} alt="" fill sizes="(max-width: 800px) 86vw, 28vw" /></div><div className={styles.relatedCopy}><h3>{item.title}</h3><p>{item.description}</p><span className={`${buttonStyles.button} ${styles.textLink}`}>Explore this service <span aria-hidden="true">↗</span></span></div></Link>)}</div>
      </section>
    </div>
    <section className={styles.contact} aria-labelledby="contact-title"><h2 id="contact-title" className="section-heading">Let’s talk about your needs</h2><p>Tell us about the support you are looking for and what matters to your family.</p><OutlineLink href="/contact">Contact Avenra</OutlineLink></section>
    </div>
    </div>
  </>;
}
