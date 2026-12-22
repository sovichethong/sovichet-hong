import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/handbook";
import { SITE_URL } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/handbook/", ...GUIDES.flatMap((g) => [`/handbook/${g.slug}/`, ...g.entries.map((e) => `/handbook/${g.slug}/${e.id}/`)])].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
