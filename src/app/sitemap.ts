import type { MetadataRoute } from "next";
import { getCompany, getServices, serviceHref } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getCompany().siteUrl;
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${base}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    ...getServices().map((s) => page(serviceHref(s.slug), 0.8)),
    page("/tilbud", 0.8),
    page("/kontakt", 0.8),
    page("/om-os", 0.6),
    page("/privatliv", 0.2, "yearly"),
    page("/betingelser", 0.2, "yearly"),
    page("/cookies", 0.2, "yearly"),
  ];
}
