import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getProductSlugs } from "@/lib/products";
import { publishedInsights as insights } from "@/lib/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/products", "/work", "/insights", "/services", "/websites", "/digital-health", "/starlink", "/security-solutions", "/pricing", "/care-plans", "/hosting", "/roadmap", "/about", "/contact", "/book"];
  const productRoutes = getProductSlugs().map((slug) => `/products/${slug}`);
  const insightRoutes = insights.map((post) => `/insights/${post.slug}`);

  return [...staticRoutes, ...productRoutes, ...insightRoutes].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/services" ? 0.9 : 0.8,
  }));
}
