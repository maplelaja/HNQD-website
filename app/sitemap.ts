import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.SITE_URL || "http://localhost:3000";
  const routes = [
    "",
    "/about",
    "/services",
    "/team",
    "/professionals/feng-liu",
    "/insights",
    "/insights/vietnam-market-entry-decision-sequence",
    "/insights/vietnam-data-compliance",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-07-24"),
    changeFrequency: route.startsWith("/insights") ? "monthly" : "quarterly",
    priority: route === "" ? 1 : route === "/contact" ? 0.8 : 0.7,
  }));
}
