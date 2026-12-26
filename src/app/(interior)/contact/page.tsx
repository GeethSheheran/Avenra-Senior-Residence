import type { Metadata } from "next";
import { EnquiryForm } from "@/features/contact/enquiry-form";
import { contactDetails } from "@/config/site";
import styles from "@/components/sections/interior.module.css";
import contactStyles from "@/features/contact/contact.module.css";

export const metadata: Metadata = { title: "Contact us | Avenra Senior Residence", description: "Take the next step with Avenra. Enquire about senior care, accommodation, or arranging a visit." };

export default function ContactPage() {
  return (
    <div className={styles.container}>
      <div className={contactStyles.layout}>
        <div>
          <h1 className={styles.title}>Let’s start a conversation.</h1>
          <dl className={contactStyles.details}>
            <div className={contactStyles.detail}>
              <dt>Phone</dt>
              <dd>{contactDetails.phone ? <a href={`tel:${contactDetails.phone.replace(/[^+\d]/g, "")}`}>{contactDetails.phone}</a> : <span className={contactStyles.pending}>To be confirmed</span>}</dd>
            </div>
            <div className={contactStyles.detail}>
              <dt>Email</dt>
              <dd>{contactDetails.email ? <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a> : <span className={contactStyles.pending}>To be confirmed</span>}</dd>
            </div>
            <div className={contactStyles.detail}>
              <dt>Address</dt>
              <dd>{contactDetails.address || <span className={contactStyles.pending}>To be confirmed</span>}</dd>
            </div>
          </dl>
        </div>
        <EnquiryForm />
      </div>
    </div>
  );
}
