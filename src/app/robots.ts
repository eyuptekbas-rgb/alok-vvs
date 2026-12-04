import type { MetadataRoute } from "next";
import { getCompany } from "@/content";

export default function robots(): MetadataRoute.Robots {
  const base = getCompany().siteUrl;
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
