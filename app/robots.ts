import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { SITE } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  // preview build: keep it out of search engines
  if (process.env.NEXT_PUBLIC_PREVIEW === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/thanks"] }, sitemap: `${SITE.url}/sitemap.xml` };
}
