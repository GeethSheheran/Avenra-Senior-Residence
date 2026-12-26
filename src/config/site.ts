export const siteConfig = {
  name: "Avenra Senior Residence",
  logo: { src: "/images/SVG-logo.svg", width: 904, height: 545 },
  contactUrl: "https://ayasophiahotel.co.tz/contact-us/",
  // Reference destinations retained until Avenra's booking/contact details are supplied.
  bookingUrl: "https://www.swiftbook.io/inst/#home?propertyId=961NOEvcKVpdbgiVKThRzgrKYuBWnWGGb8evHgPr7wfZAFfHtlVSTg0MjI=&JDRN=Y",
};

export const navigationItems = [
  { label: "Welcome", href: "/", external: false },
  { label: "Discover", href: "/#discover", external: false },
  { label: "Book your stay", href: siteConfig.bookingUrl, external: true },
  { label: "Contact", href: siteConfig.contactUrl, external: true },
] as const;
