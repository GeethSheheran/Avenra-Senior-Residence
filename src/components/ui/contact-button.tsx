import { siteConfig } from "@/config/site";
import { OutlineLink } from "./outline-button";

export function ContactButton({ onClick }: { onClick?: () => void }) {
  return (
    <OutlineLink href={siteConfig.contactUrl} onClick={onClick}>Contact Us</OutlineLink>
  );
}
