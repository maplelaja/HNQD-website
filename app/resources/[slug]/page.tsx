import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import { practicalGuides, practicalGuidePath, practicalGuideUpdated } from '@/lib/practical-guides';
import '../resources.css';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params; const guide = practicalGuides.find(item => item.slug === slug);
  return guide ? pageMetadata(practicalGuidePath(slug), { title: guide.title, description: guide.description }) : {};
}
export default async function PracticalGuidePage({ params }: Props) {
  const { slug } = await params; const guide = practicalGuides.find(item => item.slug === slug); if (!guide) notFound();
  const route = practicalGuidePath(slug);
  return <>
    <JsonLd data={[
      { '@context': 'https://schema.org', '@type': 'WebPage', name: guide.title, description: guide.description, url: `${SITE_ORIGIN}${route}`, inLanguage: 'zh-CN', datePublished: practicalGuideUpdated, dateModified: practicalGuideUpdated, publisher: { '@id': `${SITE_ORIGIN}/#organization` }, isPartOf: { '@type': 'CollectionPage', url: `${SITE_ORIGIN}/resources` } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: '首页', href: '/' }, { name: '实务清单', href: '/resources' }, { name: guide.title, href: route }].map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${SITE_ORIGIN}${item.href}` })) },
    ]} />
    <PageHero eyebrow="企业实务 · 资料准备清单" title={guide.title} lead={guide.description} meta="发布与页面更新：2026年11月21日" />
    <section className="content-section"><article className="container audience-content practical-guide">
      <nav aria-label="面包屑"><Link href="/">首页</Link> / <Link href="/resources">实务清单</Link> / <span aria-current="page">{guide.title}</span></nav>
      <p>{guide.audience}</p>
      <p className="source-note">本站资料整理指引 · 发布单位：<Link href="/about">越南和义观达律师事务所</Link> · 本页更新不代表已对您的具体事项进行法律审查。</p>
      <nav aria-label="清单目录" className="practical-guide__toc"><h2>本页内容</h2><ol>{guide.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}<li><a href="#completion">整理完成后的复核</a></li><li><a href="#sources">参考入口与使用边界</a></li></ol></nav>
      {guide.sections.map(section => <section key={section.id} id={section.id}><h2>{section.title}</h2>{section.paragraphs.map(text => <p key={text}>{text}</p>)}{section.items && <ul>{section.items.map(text => <li key={text}>{text}</li>)}</ul>}</section>)}
      <section id="completion"><h2>整理完成后的复核</h2><p>可将以下项目复制到企业内部工作底稿，逐项注明“已确认／待核对／缺材料”、负责人和处理记录。</p><ul>{guide.completion.map(text => <li key={text}>{text}</li>)}</ul><p>涉及具体人员、交易或已发生的争议时，请勿仅凭本清单采取处分、终止合同、提出法律主张或向机关提交文件。先核对事实、适用规则与程序，再决定行动。</p></section>
      <section id="sources"><h2>参考入口与使用边界</h2><p>以下为官方资料查阅入口。本清单主要提供内部资料整理方法，不将管理建议写作一律适用的法定义务；具体事项须核对现行文件、适用条件和程序要求。</p><ul>{guide.sources.map(source => <li key={source.href}><a href={source.href}>{source.title}</a><p>{source.note}</p></li>)}</ul></section>
      <h2>相关服务与延伸阅读</h2><ul>{guide.related.map(link => <li key={link.href}><Link href={link.href}>{link.title}</Link></li>)}{practicalGuides.filter(item => item.slug !== slug).map(item => <li key={item.slug}><Link href={practicalGuidePath(item.slug)}>{item.title}</Link></li>)}</ul>
      <h2>需要讨论具体事项</h2><p>先说明主体、事项概况和关键日期。正式服务须经利益冲突审查、范围确认与书面委托；材料接收方式在沟通中另行确认。</p><p><Link className="button button--dark" href="/contact">联系陈金林律师讨论事项</Link></p>
    </article></section>
  </>;
}
