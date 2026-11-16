import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { chinaServices, chinaServiceBoundary } from "@/lib/china-services";
import { pageMetadata, serviceSchema, SITE_ORIGIN } from "@/lib/seo";
import { VietnameseServiceReading } from '@/components/VietnameseGuideLinks';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = chinaServices.find(s => s.slug === slug);
  if (!item) return {};
  return pageMetadata(`/vi/dich-vu/${slug}`, { title: { absolute: item.searchTitle }, description: item.description });
}

export default async function ChinaServicePage({ params }: Props) {
  const { slug } = await params;
  const item = chinaServices.find(s => s.slug === slug);
  if (!item) notFound();
  const path = `/vi/dich-vu/${slug}`;
  return <>
    <JsonLd data={[serviceSchema(path, item.title, item.description, true), {
      "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Dành cho khách hàng Việt Nam", item: `${SITE_ORIGIN}/vi` },
        { "@type": "ListItem", position: 2, name: "Dịch vụ tại Trung Quốc", item: `${SITE_ORIGIN}/vi/dich-vu` },
        { "@type": "ListItem", position: 3, name: item.title, item: `${SITE_ORIGIN}${path}` },
      ],
    }]} />
    <PageHero eyebrow="DOANH NGHIỆP VIỆT NAM · LUẬT SƯ TRUNG QUỐC" title={item.title} lead={item.summary} />
    <section className="content-section"><article className="container audience-content">
      <nav aria-label="Đường dẫn"><Link href="/vi">Khách hàng Việt Nam</Link> / <Link href="/vi/dich-vu">Dịch vụ tại Trung Quốc</Link></nav>
      <p className="source-note">Dành cho doanh nghiệp và doanh nhân Việt Nam · Trung Quốc đại lục · Nội dung giới thiệu dịch vụ, cập nhật ngày 16/11/2026.</p>
      <h2>Khi nào doanh nghiệp cần hỗ trợ?</h2><ul>{item.situations.map(t => <li key={t}>{t}</li>)}</ul>
      <h2>Chúng tôi có thể hỗ trợ những công việc nào?</h2><ol>{item.work.map(t => <li key={t}>{t}</li>)}</ol>
      <h2>Nên chuẩn bị thông tin gì?</h2><p>Danh mục dưới đây giúp Quý khách chuẩn bị nội bộ. Lần liên hệ đầu chỉ cần mô tả ngắn; không gửi hồ sơ mật hoặc dữ liệu cá nhân nhạy cảm trước khi thống nhất cách tiếp nhận.</p><ul>{item.documents.map(t => <li key={t}>{t}</li>)}</ul>
      <h2>Câu hỏi thường gặp</h2>{item.faqs.map(f => <section key={f.q}><h3>{f.q}</h3><p>{f.a}</p></section>)}
      <h2>Phạm vi phối hợp và tiếp nhận</h2><p>{chinaServiceBoundary}</p><p>Việc liên hệ không tự động tạo quan hệ luật sư–khách hàng. Dịch vụ chỉ bắt đầu sau khi kiểm tra xung đột lợi ích, xác định phạm vi và có thỏa thuận bằng văn bản.</p>
      <Link href="/vi/lien-he" className="button button--dark">Trao đổi bằng tiếng Việt với Luật sư Phong →</Link>
      <VietnameseServiceReading slug={slug} />
      <h2>Nhu cầu liên quan</h2><ul>{chinaServices.filter(s => s.slug !== slug).map(s => <li key={s.slug}><Link href={`/vi/dich-vu/${s.slug}`}>{s.title}</Link></li>)}</ul>
    </article></section>
  </>;
}
