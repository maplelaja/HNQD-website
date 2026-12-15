import shareImage from "@/lib/share-image.json";
import { reflectionPairs } from "@/lib/reflection-paths";
import type { Metadata } from "next";

export const SITE_ORIGIN = "https://vietnamlawyers.ai";
// Only pages about the same entity/content are language alternatives.
// The two service hubs, insight hubs and contact journeys serve different needs.
export const equivalentPages: Record<string, string> = {
  ...reflectionPairs,
  "/credentials": "/vi/thong-tin-phap-ly",
  "/about": "/vi/gioi-thieu",
  "/team": "/vi/doi-ngu",
  "/professionals/chen-jinlin": "/vi/chuyen-gia/chen-jinlin",
  "/professionals/feng-liu": "/vi/chuyen-gia/feng-liu",
};

export function pageMetadata(path: string, input: Metadata): Metadata {
  const vi = path === "/vi" || path.startsWith("/vi/");
  const rawTitle = typeof input.title === "string" ? input.title : input.title && "absolute" in input.title ? input.title.absolute : "HNQD Vietnam";
  const title = vi ? rawTitle : `${rawTitle}｜越南和义观达律师事务所`;
  const description = input.description || "";
  const pair = Object.entries(equivalentPages).find(([zh, vn]) => path === zh || path === vn);
  return {
    ...input,
    keywords: [...new Set([...(vi ? ['luật sư Trung Quốc', 'bảo vệ quyền lợi tại Trung Quốc', 'bảo vệ quyền và lợi ích hợp pháp tại Trung Quốc'] : ['越南律师']), ...(Array.isArray(input.keywords) ? input.keywords : input.keywords ? [input.keywords] : [])])],
    title: { absolute: title },
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: `${SITE_ORIGIN}${path}`,
      ...(pair ? { languages: { "zh-CN": `${SITE_ORIGIN}${pair[0]}`, vi: `${SITE_ORIGIN}${pair[1]}` } } : {}),
    },
    openGraph: {
      ...input.openGraph,
      type: input.openGraph && "type" in input.openGraph && input.openGraph.type === "article" ? "article" : "website",
      title, description, url: `${SITE_ORIGIN}${path}`,
      locale: vi ? "vi_VN" : "zh_CN",
      siteName: vi ? "HNQD Việt Nam" : "越南和义观达律师事务所",
      images: [{ url: `${SITE_ORIGIN}${shareImage.url}`, width: 1734, height: 907, alt: vi ? "HNQD Việt Nam – Dịch vụ pháp lý Việt Nam – Trung Quốc" : "越南和义观达律师事务所" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_ORIGIN}${shareImage.url}`] },
  };
}

export function serviceSchema(path: string, name: string, description: string, vi: boolean) {
  return {
    "@context": "https://schema.org", "@type": "Service",
    "@id": `${SITE_ORIGIN}${path}#service`, url: `${SITE_ORIGIN}${path}`,
    name, description, serviceType: name,
    provider: { "@type": "LegalService", "@id": `${SITE_ORIGIN}/#organization`, name: "Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam" },
    audience: { "@type": "Audience", audienceType: vi ? "Doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc" : "在越南经营的中国公司和中国企业家" },
    areaServed: { "@type": "Country", name: vi ? "China" : "Vietnam" },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: `${SITE_ORIGIN}${vi ? "/vi/lien-he" : "/contact"}`, availableLanguage: vi ? ["Vietnamese", "Chinese"] : ["Chinese", "Vietnamese"] },
  };
}
