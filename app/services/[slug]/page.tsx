import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata, serviceSchema, SITE_ORIGIN } from "@/lib/seo";
import { vietnamServices, vietnamServicePath } from "@/lib/vietnam-services";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = vietnamServices.find((item) => item.slug === slug);
  if (!service) return {};
  return pageMetadata(vietnamServicePath(slug), {
    title: service.searchTitle,
    description: service.description,
  });
}

export default async function VietnamServicePage({ params }: Props) {
  const { slug } = await params;
  const service = vietnamServices.find((item) => item.slug === slug);
  if (!service) notFound();
  const route = vietnamServicePath(slug);
  const breadcrumbs = [
    { name: "首页", href: "/" },
    { name: "专业服务", href: "/services" },
    { name: service.title, href: route },
  ];

  return (
    <>
      <JsonLd data={[
        serviceSchema(route, service.title, service.description, false),
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_ORIGIN}${item.href}`,
          })),
        },
      ]} />
      <PageHero
        eyebrow="在越中国企业 · 专业法律服务"
        title={service.title}
        lead={service.summary}
      />
      <section className="content-section">
        <article className="container audience-content">
          <nav aria-label="面包屑">
            <Link href="/">首页</Link> / <Link href="/services">专业服务</Link> / <span aria-current="page">{service.title}</span>
          </nav>
          <p className="source-note">服务范围说明 · 面向在越南投资经营的中国公司与企业家 · 更新日期：2026年11月21日</p>
          <p><Link className="button button--dark" href="/contact">联系陈金林律师说明事项</Link></p>

          <h2>哪些情况下可以联系律师？</h2>
          <ul>{service.situations.map((item) => <li key={item}>{item}</li>)}</ul>

          <h2>可以提供哪些支持与交付？</h2>
          <p>以下内容用于讨论委托范围，并非每个项目都包含全部工作。具体文件、程序参与和交付方式须经事实审查与书面确认。</p>
          {service.deliverables.map((item) => (
            <section key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </section>
          ))}

          <h2>企业可以先准备哪些信息？</h2>
          <p>以下清单供企业内部整理。首次接洽只需说明概况；在完成利益冲突审查并确认接收方式前，请勿发送机密文件或个人敏感信息。</p>
          <ul>{service.documents.map((item) => <li key={item}>{item}</li>)}</ul>

          <h2>工作如何推进？</h2>
          <ol>{service.steps.map((item) => <li key={item.title}><strong>{item.title}：</strong>{item.text}</li>)}</ol>

          <h2>由谁沟通与协同？</h2>
          <p>{service.team}</p>
          <p><Link href="/professionals/chen-jinlin">了解陈金林律师的专业背景</Link></p>

          <h2>常见问题</h2>
          {service.faqs.map((item) => (
            <section key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </section>
          ))}

          <h2>开始讨论您的事项</h2>
          <p>{service.initialContact}</p>
          <p>初次联系不自动建立律师—客户关系。正式服务须完成利益冲突审查、范围确认与书面委托。是否受理、参与人员及时间安排须按具体事项确认；本页不构成针对具体项目的法律意见或结果承诺。</p>
          <p><Link href="/contact" className="button button--dark">查看联系方式与接洽说明</Link></p>

          <h2>相关实务阅读</h2>
          <ul>{service.relatedArticles.map((item) => <li key={item.href}><Link href={item.href}>{item.title}</Link></li>)}</ul>

          <h2>相关法律服务</h2>
          <ul>
            {vietnamServices.filter((item) => item.slug !== slug).map((item) => <li key={item.slug}><Link href={vietnamServicePath(item.slug)}>{item.title}</Link></li>)}
            <li><Link href="/services">查看全部七大法律服务</Link></li>
          </ul>
        </article>
      </section>
    </>
  );
}
