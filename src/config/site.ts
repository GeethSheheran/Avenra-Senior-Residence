export const siteConfig = {
  name: "Avenra Senior Residence",
  logo: { src: "/images/Avenra-white.png", width: 520, height: 206 },
  // Reference destinations retained until Avenra's booking/contact details are supplied.
  bookingUrl: "https://www.swiftbook.io/inst/#home?propertyId=961NOEvcKVpdbgiVKThRzgrKYuBWnWGGb8evHgPr7wfZAFfHtlVSTg0MjI=&JDRN=Y",
};

export const navigationItems = [
  { label: "Welcome", href: "/", external: false },
  { label: "Discover", href: "/#discover", external: false },
  { label: "Book your stay", href: siteConfig.bookingUrl, external: true },
  { label: "Contact", href: "https://ayasophiahotel.co.tz/contact-us/", external: true },
] as const;
