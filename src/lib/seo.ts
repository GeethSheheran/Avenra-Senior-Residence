import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

// User-confirmed production origin; override at build time for a domain migration.
const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim() || siteConfig.url;
function readSiteUrl(): string | undefined {
  if (!configuredOrigin) return undefined;
  const url = new URL(configuredOrigin);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a public HTTPS origin without a path, query, or credentials.");
  }
  return url.origin;
}
export const siteUrl = readSiteUrl();
export const indexable = Boolean(siteUrl) && process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview" && process.env.SITE_NOINDEX !== "true";
export const absoluteUrl = (path: string) => siteUrl ? new URL(path, `${siteUrl}/`).toString() : undefined;

export function pageMetadata(title: string, description: string, path: string, image = "/images/services/community.jpg"): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${siteConfig.name}`;
  const imageUrl = absoluteUrl(image);
  return {
    title: fullTitle,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website", title: fullTitle, description, siteName: siteConfig.name, url,
      images: imageUrl ? [{ url: imageUrl, alt: title }] : undefined,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: imageUrl ? [imageUrl] : undefined },
  };
}
