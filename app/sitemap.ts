import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS, SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    ...FEATURED_PROJECTS.map(({ slug }) => ({ url: `${SITE_URL}/work/${slug}` })),
  ];
}
