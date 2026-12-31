export const siteConfig = {
  name: "Avenra Senior Residence",
  url: "https://avenraseniorcareresidence.com",
  logo: { src: "/images/footerSVG.svg", width: 904, height: 545 },
  contactUrl: "/contact",
};

export const navigationItems = [
  { label: "Home", href: "/", external: false },
  { label: "About us", href: "/about", external: false },
  { label: "Care & services", href: "/services", external: false },
  { label: "Contact us", href: "/contact", external: false },
] as const;

// Populate with verified Avenra contact details before publishing.
export const contactDetails: { phone: string; whatsapp: string; email: string; address: string; mapUrl: string } = {
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  mapUrl: "",
};
