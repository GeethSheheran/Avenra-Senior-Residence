import type { MetadataRoute } from "next";
import { careServices, serviceHref } from "@/features/services/content";
import { absoluteUrl, indexable } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return ["/", "/about", "/services", ...careServices.map(({ id }) => serviceHref(id)), "/contact"]
    .map((path) => ({ url: absoluteUrl(path)! }));
}
