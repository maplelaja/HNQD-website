import { SITE_ORIGIN } from "@/lib/seo";
import { site } from "@/lib/site";

// Attribution confirmed by the website owner on 2026-11-21.
// Authorship does not imply a new legal review of the imported manuscripts.
const people = {
  liu: {
    id: `${SITE_ORIGIN}/professionals/feng-liu/#person`,
    zhName: "刘锋律师", viName: "Luật sư Phong (Franc Liu)",
    zhPath: "/professionals/feng-liu", viPath: "/vi/chuyen-gia/feng-liu",
  },
  chen: {
    id: `${SITE_ORIGIN}/professionals/chen-jinlin/#person`,
    zhName: "陈金林律师", viName: "Luật sư Trần Kim Lâm",
    zhPath: "/professionals/chen-jinlin", viPath: "/vi/chuyen-gia/chen-jinlin",
  },
};

export function articleAuthors(series: string, vi = false) {
  const authors = series === "vietnam-tax" ? [people.liu] : [people.liu, people.chen];
  return authors.map(person => ({
    name: vi ? person.viName : person.zhName,
    path: vi ? person.viPath : person.zhPath,
    schema: {
      "@type": "Person", "@id": person.id,
      name: vi ? person.viName : person.zhName,
      url: `${SITE_ORIGIN}${vi ? person.viPath : person.zhPath}`,
    },
  }));
}

export function articlePublisher(vi = false) {
  return {
    "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`,
    name: vi ? site.vietnameseName : site.name,
    url: `${SITE_ORIGIN}${vi ? "/vi" : "/about"}`,
  };
}
