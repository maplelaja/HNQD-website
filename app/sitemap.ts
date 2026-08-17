import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.SITE_URL || "https://vietnamlawyers.ai";
  const routes = [
    "",
    "/about",
    "/services",
    "/team",
    "/professionals/chen-jinlin",
    "/professionals/zhang-jianli",
    "/professionals/feng-liu",
    "/professionals/zhang-huange",
    "/professionals/liao-xiaoying",
    "/vi",
    "/vi/gioi-thieu",
    "/vi/dich-vu",
    "/vi/doi-ngu",
    "/vi/goc-nhin",
    "/vi/lien-he",
    "/vi/chuyen-gia/chen-jinlin",
    "/vi/chuyen-gia/feng-liu",
    "/vi/chuyen-gia/zhang-huange",
    "/vi/chuyen-gia/liao-xiaoying",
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
    lastModified: new Date("2026-08-17"),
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
