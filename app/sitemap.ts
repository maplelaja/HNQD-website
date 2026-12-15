import { reflectionPairs } from '@/lib/reflection-paths';
import { privacyUpdatedOn } from '@/lib/site-policies';
import { workPermitGuide, workPermitPath } from '@/lib/work-permit-guide';
import type { MetadataRoute } from "next";
import seriesData from "@/content/legal-series.json";
import { chinaServices } from "@/lib/china-services";
import { guide, guidePath } from '@/lib/vietnamese-guide';
import { vietnamServices, vietnamServicePath } from '@/lib/vietnam-services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.SITE_URL || "https://vietnamlawyers.ai";
  const reflections = Object.entries(reflectionPairs).flat();
  const routes = [
    ...reflections,
    "",
    "/about",
    "/credentials",
    "/vi/thong-tin-phap-ly",
    workPermitGuide.basePath,
    ...workPermitGuide.chapters.map(c => workPermitPath(c.slug)),
    "/privacy",
    "/terms",
    "/resources",
    "/resources/vietnam-employment-document-checklist",
    "/resources/vietnam-contract-dispute-evidence",
    "/services",
    "/services/international-guarantees",
    ...vietnamServices.map(service => vietnamServicePath(service.slug)),
    "/team",
    "/professionals/chen-jinlin",
    "/professionals/zhang-jianli",
    "/professionals/feng-liu",
    "/vi",
    "/vi/gioi-thieu",
    "/vi/chinh-sach-bao-mat",
    "/vi/dieu-khoan-su-dung",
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
    lastModified: new Date(
      reflections.includes(route) ? '2026-12-15' :
      ['/privacy', '/vi/chinh-sach-bao-mat'].includes(route) ? privacyUpdatedOn :
      route.startsWith('/insights/vietnam-tax') || route.startsWith('/insights/vietnam-securities') || route.startsWith(guide.basePath + '/') || chinaServices.some(service => route === `/vi/dich-vu/${service.slug}`) || ['', '/vi', '/contact', '/team', '/professionals/feng-liu'].includes(route) ? '2026-11-25' :
      ["/privacy", "/terms", "/vi/chinh-sach-bao-mat", "/vi/dieu-khoan-su-dung", "/resources", "/resources/vietnam-employment-document-checklist", "/resources/vietnam-contract-dispute-evidence", "/insights", "/insights/vietnam-tax", "/insights/vietnam-securities", "/vi", "/vi/goc-nhin", "/about", "/vi/gioi-thieu", "/credentials", "/vi/thong-tin-phap-ly", "/professionals/chen-jinlin", "/professionals/feng-liu", "/vi/chuyen-gia/chen-jinlin", "/vi/chuyen-gia/feng-liu"].includes(route) || route.startsWith(workPermitGuide.basePath) ? "2026-11-22" :
      ["/about", "/vi/gioi-thieu", "/privacy", "/terms", "/vi/chinh-sach-bao-mat", "/vi/dieu-khoan-su-dung", "/insights/vietnam-securities", "/insights/vietnam-tax"].includes(route) || route.startsWith("/resources") ||
      route === "/contact" || route === "/vi/lien-he" || route === "/vi/doi-ngu" || route === "/services" ||
      vietnamServices.some(service => route === vietnamServicePath(service.slug)) ||
      route === "/insights" || route.startsWith("/insights/vietnam-") && route !== "/insights/vietnam-securities" && route !== "/insights/vietnam-tax" ||
      route.startsWith(guide.basePath)
        ? "2026-11-21"
        : route.startsWith("/vi") || route === "" ? "2026-11-16"
        : route === "/insights/vietnam-securities" || route === "/insights/vietnam-tax" ? "2026-11-10" : "2026-11-13"
    ),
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
