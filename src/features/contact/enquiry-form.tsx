"use client";

import { useState, type FormEvent } from "react";
import { OutlineButton } from "@/components/ui/outline-button";
import { ServiceSelect } from "./service-select";
import { contactDetails } from "@/config/site";
import styles from "@/components/sections/interior.module.css";
import formStyles from "./enquiry-form.module.css";

export function EnquiryForm({ className = "", showHeading = true }: { className?: string; showHeading?: boolean }) {
  const [status, setStatus] = useState("");
  const whatsappNumber = contactDetails.whatsapp.replace(/\D/g, "");
  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!whatsappNumber) { setStatus("This is a preview. Add the residence’s WhatsApp number to send enquiries."); return; }
    const data = new FormData(event.currentTarget);
    const enquiry = `Avenra care enquiry\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nInterest: ${data.get("service")}\n\n${data.get("message")}`;
    window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`);
  }
  return <form className={`${styles.form} ${formStyles.form} ${className}`} onSubmit={prepareEnquiry} aria-label="Contact enquiry">
    {showHeading && <h2 className={`section-heading ${styles.heading}`}>Your enquiry</h2>}
    <div className={formStyles.row}>
      <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    </div>
    <ServiceSelect />
    <label>Your message<textarea name="message" rows={3} required maxLength={3000} placeholder="Tell us what you would like to know." /></label>
    <OutlineButton type="submit" className={formStyles.whatsapp} title={!whatsappNumber ? "WhatsApp number has not been added yet" : "Continue your enquiry in WhatsApp"}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.6a8.5 8.5 0 1 1 16.1-4.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m8 7 1.4 2.6-1 1c.8 1.8 2 3 3.8 3.8l1-1 2.6 1.4c-.4 1.8-1.6 2-2.6 1.6-3.4-1-5.6-3.2-6.6-6.6C6.2 8.6 6.4 7.4 8 7Z" fill="currentColor"/></svg>
      WhatsApp us
    </OutlineButton>
    {status && <p role="status">{status}</p>}
  </form>;
}
