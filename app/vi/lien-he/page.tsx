import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";
import { VietnameseContact } from '@/components/VietnameseContact';
import { JsonLd } from '@/components/JsonLd';
import { vietnameseContact as contact } from '@/lib/vietnamese-contact';

export const metadata: Metadata = pageMetadata("/vi/lien-he", {
  title: { absolute: "Liên hệ luật sư về giao dịch và tranh chấp tại Trung Quốc | HNQD" },
  description: "Doanh nghiệp Việt Nam liên hệ Luật sư Phong bằng tiếng Việt qua email, điện thoại hoặc Zalo để trao đổi về hợp đồng, công nợ và tranh chấp với công ty Trung Quốc.",
  alternates: { canonical: "/vi/lien-he", languages: { "zh-CN": "/contact", vi: "/vi/lien-he" } },
});

export default function VietnameseContactPage() {
  return <div lang="vi"><JsonLd data={{'@context':'https://schema.org','@type':'ContactPage',url:'https://vietnamlawyers.ai/vi/lien-he',inLanguage:'vi',mainEntity:{'@type':'Person','@id':'https://vietnamlawyers.ai/professionals/feng-liu/#person',name:'Franc Liu',alternateName:'Luật sư Phong',email:contact.email,telephone:contact.telephone}}} /><PageHero eyebrow="LIÊN HỆ" title="Liên hệ Luật sư Phong" lead="Doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc có thể trao đổi bằng tiếng Việt về hợp đồng, công nợ, hàng hóa hoặc tranh chấp với công ty Trung Quốc qua email, điện thoại hoặc Zalo." /><section className="content-section"><div className="container content-grid"><aside className="content-grid__aside"><p className="eyebrow">VĂN PHÒNG HÀ NỘI</p><h2>{site.address}</h2></aside><div className="content-grid__body"><VietnameseContact /><p>Vui lòng giới thiệu doanh nghiệp, loại vấn đề, địa điểm và thời hạn cần hỗ trợ. Không gửi tài liệu mật hoặc dữ liệu cá nhân nhạy cảm trước khi thống nhất quy trình tiếp nhận.</p><p>Việc gửi yêu cầu không tự động hình thành quan hệ luật sư–khách hàng. Dịch vụ chính thức chỉ được cung cấp sau khi kiểm tra xung đột lợi ích, xác định phạm vi và ký hợp đồng bằng văn bản.</p></div></div></section></div>;
}
