import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/handbook";
import { SITE_URL } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/handbook/", ...GUIDES.map((g) => `/handbook/${g.slug}/`)].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
