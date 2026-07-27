import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.SITE_URL || "https://vn-law-firm.hnqd.workers.dev";
  const routes = [
    "",
    "/about",
    "/services",
    "/team",
    "/professionals/chen-jinlin",
    "/professionals/zhang-jianli",
    "/professionals/feng-liu",
    "/vi",
    "/vi/chuyen-gia/chen-jinlin",
    "/vi/chuyen-gia/feng-liu",
    "/insights",
    "/insights/vietnam-market-entry-decision-sequence",
    "/insights/vietnam-data-compliance",
    "/insights/vietnam-foreign-investment-establishment",
    "/insights/vietnam-foreign-employee-permit-residency",
    "/insights/vietnam-internal-labor-regulations",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-07-27"),
    changeFrequency: route.startsWith("/insights") ? "monthly" : "quarterly",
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
