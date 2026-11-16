import type { MetadataRoute } from "next";
import seriesData from "@/content/legal-series.json";
import { chinaServices } from "@/lib/china-services";
import { guide, guidePath } from '@/lib/vietnamese-guide';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.SITE_URL || "https://vietnamlawyers.ai";
  const routes = [
    "",
    "/about",
    "/services",
    "/services/international-guarantees",
    "/team",
    "/professionals/chen-jinlin",
    "/professionals/zhang-jianli",
    "/professionals/feng-liu",
    "/vi",
    "/vi/gioi-thieu",
    "/vi/dich-vu",
    ...chinaServices.map(s => `/vi/dich-vu/${s.slug}`),
    "/vi/doi-ngu",
    "/vi/goc-nhin",
    guide.basePath,
    ...guide.articles.map(a=>guidePath(a.slug)),
    "/vi/lien-he",
    "/vi/chuyen-gia/chen-jinlin",
    "/vi/chuyen-gia/feng-liu",
    "/insights",
    "/insights/vietnam-market-entry-decision-sequence",
    "/insights/vietnam-data-compliance",
    "/insights/vietnam-foreign-investment-establishment",
    "/insights/vietnam-foreign-employee-permit-residency",
    "/insights/vietnam-internal-labor-regulations",
    "/contact",
    ...seriesData.flatMap(s => [`/insights/${s.id}`, ...s.articles.map(a=>`/insights/${s.id}/${a.slug}`)]),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(route.startsWith("/vi") || route === "" || route === "/services" ? "2026-11-16" : route.startsWith('/insights/vietnam-securities') || route.startsWith('/insights/vietnam-tax') ? "2026-11-10" : "2026-11-13"),
    changeFrequency: "monthly",
    priority:
      route === ""
        ? 1
        : ["/professionals/chen-jinlin", "/vi"].includes(route)
          ? 0.9
          : route === "/contact"
            ? 0.8
            : 0.7,
  }));
}
