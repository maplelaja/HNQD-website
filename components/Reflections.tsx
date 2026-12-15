import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import essays from "@/content/reflections.json";
import { bases } from "@/lib/reflection-paths";
import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import "./reflections.css";

type Lang = keyof typeof bases;
type Essay = typeof essays[number];
const labels = {
  zh: { title: "随感", line: "关于工作，关于人生", back: "返回随感", read: "阅读全文", lang: "zh-CN" },
  vi: { title: "Tản văn", line: "Chuyện nghề, chuyện đời", back: "Trở về Tản văn", read: "Đọc tiếp", lang: "vi" }
};

function findEssay(slug: string) {
  const essay = essays.find(item => item.slug === slug);
  if (!essay) notFound();
  return essay;
}

function cover(slug: string, width = 1440) {
  return `/images/essay-${slug}-${width}.webp`;
}

export function reflectionMetadata(lang: Lang, slug?: string): Metadata {
  const section = labels[lang];
  const suffix = lang === "vi" ? " | HNQD Việt Nam" : "";
  if (!slug) return pageMetadata(bases[lang], {
    title: section.title + suffix,
    description: section.line + (lang === "vi" ? ". " : "。") + essays.map(e => e[lang].title).join(" · ")
  });
  const essay = findEssay(slug);
  const copy = essay[lang];
  const meta = pageMetadata(bases[lang] + "/" + slug, {
    title: copy.title + " · " + section.title + suffix,
    description: copy.blocks[0].split(/(?<=。|\. )/)[0].trim(),
    authors: [{ name: essay.author }],
    openGraph: { type: "article" }
  });
  const image = { url: SITE_ORIGIN + cover(slug), alt: copy.alt, width: 1440, height: 810 };
  return { ...meta, openGraph: { ...meta.openGraph, images: [image] }, twitter: { ...meta.twitter, images: [image] } };
}

function Cover({ essay, lang, listing = false, first = true }: {
  essay: Essay; lang: Lang; listing?: boolean; first?: boolean;
}) {
  return <img src={cover(essay.slug)} width={1440} height={810}
    srcSet={`${cover(essay.slug,640)} 640w, ${cover(essay.slug)} 1440w`}
    sizes={listing ? "(max-width: 760px) 100vw, 510px" : "(max-width: 950px) 100vw, 900px"}
    decoding="async" fetchPriority={first ? "high" : undefined}
    loading={first ? "eager" : "lazy"} alt={essay[lang].alt} />;
}

export function ReflectionIndex({ lang }: { lang: Lang }) {
  const section = labels[lang];
  return <section className="container essay-index" lang={section.lang}>
    <header><h1>{section.title}</h1><p>{section.line}</p></header>
    {essays.map((essay,i) => <article key={essay.slug}>
      <Link prefetch={false} href={bases[lang] + "/" + essay.slug} className="essay-preview">
        <Cover essay={essay} lang={lang} listing first={i === 0} />
        <div>
          <p className="essay-author" lang="zh-CN">{essay.author}</p>
          <h2>{essay[lang].title}</h2>
          <p>{essay[lang].blocks[0]}</p>
          <span>{section.read}</span>
        </div>
      </Link>
    </article>)}
  </section>;
}

// The manuscripts use only headings, paragraphs and inline bold. Keep the rest as literal text.
function Block({ text }: { text: string }) {
  if (text.startsWith("### ")) return <h3>{text.slice(4)}</h3>;
  if (text.startsWith("## ")) return <h2>{text.slice(3)}</h2>;
  return <p>{text.split("**").map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}</p>;
}

export function Reflection({ lang, slug }: { lang: Lang; slug: string }) {
  const section = labels[lang];
  const essay = findEssay(slug);
  const copy = essay[lang];
  const path = bases[lang] + "/" + slug;
  return <article className="container essay" lang={section.lang}>
    <header>
      <Link href={bases[lang]}>{section.title}</Link>
      <h1>{copy.title}</h1>
      {copy.subtitle && <p>{copy.subtitle}</p>}
      <p className="essay-author" lang="zh-CN">{essay.author}</p>
    </header>
    <Cover essay={essay} lang={lang} />
    <div className="essay-body">
      {copy.blocks.map((text,i) => <Block key={i} text={text} />)}
    </div>
    <nav aria-label={section.title}>
      <Link href={bases[lang]}>{section.back}</Link>
      {essays.filter(other => other.slug !== slug).map(other =>
        <Link key={other.slug} href={bases[lang] + "/" + other.slug}>{other[lang].title}</Link>
      )}
    </nav>
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Article",
      headline: copy.title, articleSection: section.title, inLanguage: section.lang,
      author: { "@type": "Person", name: essay.author },
      image: SITE_ORIGIN + cover(slug), mainEntityOfPage: SITE_ORIGIN + path,
    }} />
  </article>;
}
