"use client";

import { useState, type FormEvent } from "react";
import { OutlineButton } from "@/components/ui/outline-button";
import { careServices } from "@/features/services/content";
import styles from "@/components/sections/interior.module.css";

export function EnquiryForm() {
  const [status, setStatus] = useState("");
  async function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const enquiry = `Avenra care enquiry\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nInterest: ${data.get("service")}\n\n${data.get("message")}`;
    try {
      await navigator.clipboard.writeText(enquiry);
      setStatus("Your enquiry has been copied. It has not been sent.");
    } catch { setStatus("Copying is unavailable in this browser. Please select and copy your details manually. Nothing has been sent."); }
  }
  return <form className={styles.form} onSubmit={prepareEnquiry}>
    <h2 className={`section-heading ${styles.heading}`}>Your enquiry</h2>
    <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label>How can we help?<select name="service" defaultValue="General enquiry"><option>General enquiry</option><option>Arrange a visit</option>{careServices.map(service => <option key={service.id}>{service.title}</option>)}</select></label>
    <label>Your message<textarea name="message" rows={5} required maxLength={3000} placeholder="Tell us what you would like to know." /></label>
    <p className={styles.note}>Online enquiries are not open yet. You can prepare and copy your message here. Please do not include private medical information.</p>
    <OutlineButton type="submit">Copy enquiry</OutlineButton>
    <p className={styles.note} role="status">{status}</p>
  </form>;
}
