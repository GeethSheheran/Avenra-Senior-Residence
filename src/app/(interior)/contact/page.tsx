import { pageMetadata } from "@/lib/seo";
import { ContactSection } from "@/features/contact/contact-section";

export const metadata = pageMetadata("Contact Avenra", "Take the next step with Avenra. Enquire about senior care, accommodation, or arranging a visit.", "/contact");

export default function ContactPage() {
  return <ContactSection headingLevel="h1" background="white" />;
}
