import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { SITE } from "@/lib/content";

// Only pages that exist. Inner pages are added as they are built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE.url}/`, changeFrequency: "monthly", priority: 1 }];
}
