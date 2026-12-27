import type { MetadataRoute } from "next";
import { getInsights } from "@/lib/insights";
import { SITE_URL, STATIC_ROUTES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "/insights" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
  const articles: MetadataRoute.Sitemap = getInsights().map((i) => ({
    url: `${SITE_URL}/insights/${i.slug}`,
    lastModified: new Date(`${i.updated ?? i.date}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...articles];
}
