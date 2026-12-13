import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SITE_ORIGIN } from "@/lib/seo";
import { site } from "@/lib/site";
import { vietnameseContact } from "@/lib/vietnamese-contact";
import { policyPaths, policyUpdatedOn, privacyUpdatedOn, sitePolicy, type PolicyKind, type PolicyLanguage } from "@/lib/site-policies";

export function PolicyPage({ kind, language }: { kind: PolicyKind; language: PolicyLanguage }) {
  const vi = language === "vi";
  const document = sitePolicy(kind, language);
  const updatedOn = kind === "privacy" ? privacyUpdatedOn : policyUpdatedOn;
  const path = policyPaths[kind][language];
  const home = vi ? "/vi" : "/";
  const contact = vi ? vietnameseContact : { name: "陈金林律师", email: site.email, phone: site.phoneVietnam };
  const otherLanguage = vi ? "zh" : "vi";
  const relatedKind = kind === "privacy" ? "terms" : "privacy";
  const related = sitePolicy(relatedKind, language);

  return <>
    <JsonLd data={[
      {
        "@context": "https://schema.org", "@type": "WebPage", "@id": `${SITE_ORIGIN}${path}#webpage`,
        url: `${SITE_ORIGIN}${path}`, name: document.title, description: document.description,
        inLanguage: vi ? "vi" : "zh-CN", datePublished: policyUpdatedOn, dateModified: updatedOn,
        publisher: { "@id": `${SITE_ORIGIN}/#organization`, "@type": "Organization", name: site.vietnameseName },
      },
      {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: vi ? "Trang chủ" : "首页", item: `${SITE_ORIGIN}${home}` },
          { "@type": "ListItem", position: 2, name: document.title, item: `${SITE_ORIGIN}${path}` },
        ],
      },
    ]} />
    <PageHero eyebrow={vi ? "THÔNG TIN WEBSITE" : "网站信息"} title={document.title} lead={document.lead}
      meta={vi ? "Cập nhật: 22/11/2026" : "更新日期：2026年11月22日"} />
    <article className="article-shell">
      <div className="article-meta">
        <div><span>{vi ? "Cập nhật trang" : "页面更新"}</span><strong>{updatedOn}</strong></div>
        <div><span>{vi ? "Loại nội dung" : "内容类型"}</span><strong>{vi ? "Thông tin website" : "网站信息"}</strong></div>
      </div>
      <div className="article-body">
        <nav aria-label={vi ? "Đường dẫn trang" : "当前位置"}>
          <Link prefetch={false} href={home}>{vi ? "Trang chủ" : "首页"}</Link>
          {" / "}<span aria-current="page">{document.title}</span>
        </nav>
        <p><Link prefetch={false} href={policyPaths[kind][otherLanguage]} lang={vi ? "zh-CN" : "vi"}>
          {vi ? "阅读本页中文版" : "Đọc trang này bằng tiếng Việt"}
        </Link></p>
        <nav aria-label={vi ? "Mục lục chính sách" : "本页目录"}>
          <ul>{document.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ul>
        </nav>
        {document.sections.map(section => <section key={section.id}>
          <h2 id={section.id}>{section.title}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}
          {section.links && <ul>{section.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>}
        </section>)}
        <section aria-labelledby="policy-contact-title">
          <h2 id="policy-contact-title">{vi ? "Liên hệ về nội dung trang này" : "本页事项联系"}</h2>
          <p lang="vi">{site.vietnameseName}</p>
          {!vi && <p>{contact.name}</p>}
          <address>{site.address}</address>
          <ul>
            <li>{vi && `Email: ${vietnameseContact.name} — `}<a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li>{vi && `Điện thoại: ${vietnameseContact.phoneName} — `}<a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>
            <li><Link prefetch={false} href={vi ? "/vi/lien-he" : "/contact"}>{vi ? "Thông tin liên hệ và cách trao đổi ban đầu" : "联系方式与首次接洽说明"}</Link></li>
          </ul>
          <p><Link prefetch={false} href={policyPaths[relatedKind][language]}>{related.title}</Link></p>
        </section>
      </div>
    </article>
  </>;
}
