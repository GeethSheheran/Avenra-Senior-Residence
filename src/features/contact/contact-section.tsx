import { EnquiryForm } from "./enquiry-form";
import { contactDetails } from "@/config/site";
import { ArrowUpRight } from "@/components/ui/icons";
import styles from "./contact-section.module.css";

export function ContactSection({ headingLevel: Heading = "h2", background = "cream", idPrefix = "contact-section" }: { headingLevel?: "h1" | "h2"; background?: "cream" | "white"; idPrefix?: string }) {
  const phone = contactDetails.phone || "+94 00 000 0000";
  const email = contactDetails.email || "hello@avenra.example";
  const address = contactDetails.address || "123 Example Lane, Colombo, Sri Lanka";
  const mapUrl = contactDetails.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactDetails.address || "Colombo, Sri Lanka")}`;
  const contacts = [
    { label: "Call us", value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}`, external: false },
    { label: "Email us", value: email, href: `mailto:${email}`, external: false },
    { label: "Visit us", value: address, href: mapUrl, external: true },
  ];
  return (
    <section id={idPrefix === "contact-section" ? "contact" : `${idPrefix}-section`} className={styles.section} data-background={background} aria-labelledby={`${idPrefix}-title`}>
      <div className={styles.layout}>
        <div className={styles.introduction}>
          <Heading id={`${idPrefix}-title`}>We’re here to help.</Heading>
          {/* <p className={styles.support}>Have a question about care, daily life, or arranging a visit? Our team is here to help you and your family.</p> */}
          <dl className={styles.details}>
            {contacts.map((contact) => (
              <div key={contact.label} className={styles.contactRow}>
                <dt>{contact.label}</dt>
                <dd>
                  <a href={contact.href} target={contact.external ? "_blank" : undefined} rel={contact.external ? "noopener noreferrer" : undefined} aria-label={`${contact.label}: ${contact.value}${contact.external ? " (opens Google Maps in a new tab)" : ""}`}>
                    {contact.value}<ArrowUpRight />
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <div className={styles.location}>
            <iframe title={contactDetails.address ? "Avenra location" : "Sample location: Colombo, Sri Lanka"} src={`https://maps.google.com/maps?q=${encodeURIComponent(contactDetails.address || "Colombo, Sri Lanka")}&z=12&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            {!contactDetails.address && <span className={styles.mapCaption}>Sample location · Colombo</span>}
          </div>
        </div>
        <EnquiryForm className={styles.form} showHeading={false} />
      </div>
    </section>
  );
}
