import { consultationLink } from "@/lib/a7s-events";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { chinaServices, chinaServiceBoundary } from "@/lib/china-services";

export const metadata = pageMetadata("/vi/dich-vu", {
  title: { absolute: "Luật sư Trung Quốc và bảo vệ quyền lợi cho doanh nghiệp Việt Nam | HNQD" },
  description: "Dịch vụ pháp lý tại Trung Quốc cho doanh nghiệp Việt Nam: tranh chấp với công ty Trung Quốc, thu hồi công nợ, hợp đồng và thẩm tra đối tác. Trao đổi bằng tiếng Việt.",
});

export default function VietnameseServicesPage() {
  return <>
    <JsonLd data={serviceSchema("/vi/dich-vu", "Dịch vụ pháp lý tại Trung Quốc cho doanh nghiệp Việt Nam", metadata.description || "", true)} />
    <PageHero eyebrow="DỊCH VỤ TẠI TRUNG QUỐC" title="Luật sư Trung Quốc hỗ trợ doanh nghiệp và doanh nhân Việt Nam." lead="Từ kiểm tra đối tác, rà soát hợp đồng đến xử lý tranh chấp và công nợ với công ty Trung Quốc. Quý khách có thể trao đổi bằng tiếng Việt; luật sư và hãng luật thực hiện được xác định theo địa điểm, chuyên môn và điều kiện hành nghề." />
    <section className="content-section"><div className="container service-detail-grid">
      {chinaServices.map((item, i) => <article className="service-detail-card" key={item.slug}><span>0{i + 1}</span><h2><Link href={`/vi/dich-vu/${item.slug}`}>{item.title}</Link></h2><p>{item.description}</p><Link className="text-link" href={`/vi/dich-vu/${item.slug}`}>Phạm vi hỗ trợ và thông tin cần chuẩn bị →</Link></article>)}
    </div></section>
    <section className="content-section content-section--sand"><div className="container audience-content"><h2>Đầu tư và các nhu cầu pháp lý khác tại Trung Quốc</h2><p>Doanh nghiệp Việt Nam chuẩn bị đầu tư, thành lập doanh nghiệp, mua bán doanh nghiệp hoặc bảo vệ nhãn hiệu tại Trung Quốc có thể trao đổi để xác định phạm vi hỗ trợ và chuyên gia phù hợp.</p><h2>Cách bắt đầu</h2><ol><li>Mô tả doanh nghiệp, đối tác, địa điểm và vấn đề cần xử lý.</li><li>Thống nhất thông tin cần bổ sung và kiểm tra xung đột lợi ích.</li><li>Xác định luật sư thực hiện, phạm vi, chi phí và phương thức báo cáo trước khi ký thỏa thuận.</li></ol><p>{chinaServiceBoundary}</p><Link href="/vi/lien-he" {...consultationLink('service', 'vi', 'content')} className="button button--dark">Liên hệ Luật sư Phong →</Link></div></section>
  </>;
}
