import type { Metadata } from "next";
import "./globals.css";
import { indexable, pageMetadata, siteUrl } from "@/lib/seo";
import { StructuredData } from "@/components/seo/structured-data";
import { siteConfig } from "@/config/site";
import { SiteShell } from "@/components/layout/site-shell";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  ...pageMetadata("Senior care and residential living", "Explore senior living and care at Avenra, from long-term residence and nursing to short stays, recovery support, and everyday companionship.", "/"),
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  robots: { index: indexable, follow: true },
  icons: {
    icon: [
      { url: "/images/favicon_io/favicon.ico" },
      { url: "/images/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/images/favicon_io/apple-touch-icon.png",
  },
  manifest: "/images/favicon_io/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{siteUrl && <StructuredData data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteConfig.name, url: siteUrl, logo: `${siteUrl}${siteConfig.logo.src}` },
        { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: siteConfig.name, url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` } },
      ] }} />}<SiteShell>{children}<SiteFooter /></SiteShell></body>
    </html>
  );
}
