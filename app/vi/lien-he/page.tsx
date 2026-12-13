import { contactAction } from "@/lib/a7s-events";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { VietnameseContact } from '@/components/VietnameseContact';
import { JsonLd } from '@/components/JsonLd';
import { vietnameseContact as contact } from '@/lib/vietnamese-contact';
import './vi-contact.css';

export const metadata: Metadata = pageMetadata("/vi/lien-he", {
  title: { absolute: "Liên hệ luật sư về giao dịch và tranh chấp tại Trung Quốc | HNQD" },
  description: "Doanh nghiệp Việt Nam cần luật sư Trung Quốc: gọi Luật sư Trần Kim Lâm, gửi email hoặc Zalo cho Luật sư Phong để trao đổi về hợp đồng, công nợ và tranh chấp.",
  alternates: { canonical: "/vi/lien-he", languages: { "zh-CN": "/contact", vi: "/vi/lien-he" } },
});

export default function VietnameseContactPage() {
  return <div lang="vi" className="vi-contact-page">
    <JsonLd data={{'@context':'https://schema.org','@type':'ContactPage',url:'https://vietnamlawyers.ai/vi/lien-he',inLanguage:'vi',mainEntity:[{'@type':'Person','@id':'https://vietnamlawyers.ai/professionals/chen-jinlin/#person',name:'Trần Kim Lâm',alternateName:'Chen Jinlin',telephone:contact.telephone},{'@type':'Person','@id':'https://vietnamlawyers.ai/professionals/feng-liu/#person',name:'Franc Liu',alternateName:'Luật sư Phong',email:contact.email}]}} />
    <section className="vi-contact-hero">
      <div className="container">
        <p className="eyebrow">LIÊN HỆ</p>
        <h1>Liên hệ luật sư</h1>
        <p className="vi-contact-hero__identity">Điện thoại: {contact.phoneName}. Email và Zalo: {contact.name} (Franc Liu).</p>
        <nav className="vi-contact-actions" aria-label="Cách liên hệ">
          <a {...contactAction('vi', 'phone')} className="button button--dark" href={`tel:${contact.telephone}`}>Gọi Luật sư Trần Kim Lâm: {contact.phoneLocal}</a>
          <a {...contactAction('vi', 'email')} className="button vi-contact-actions__secondary" href={`mailto:${contact.email}`}>Gửi email</a>
          <a {...contactAction('vi', 'zalo')} className="button vi-contact-actions__secondary" href="#zalo-contact">Liên hệ qua Zalo</a>
        </nav>
        <p className="vi-contact-hero__lead">Doanh nghiệp và doanh nhân Việt Nam có thể trao đổi bằng tiếng Việt về hợp đồng, công nợ, hàng hóa hoặc tranh chấp với công ty Trung Quốc.</p>
        <p className="vi-contact-hero__notice">Lần liên hệ đầu chỉ cần mô tả ngắn; chưa gửi hồ sơ mật hoặc dữ liệu cá nhân nhạy cảm.</p>
      </div>
    </section>
    <section className="content-section">
      <div className="container content-grid">
        <div className="content-grid__aside"><p className="eyebrow">VĂN PHÒNG HÀ NỘI</p><h2>{site.address}</h2></div>
        <div className="content-grid__body">
          <div id="zalo-contact" className="vi-contact-details" tabIndex={-1}><VietnameseContact trackContact /></div>
          <p>Vui lòng giới thiệu doanh nghiệp, loại vấn đề, địa điểm và thời hạn cần hỗ trợ. Không gửi tài liệu mật hoặc dữ liệu cá nhân nhạy cảm trước khi thống nhất quy trình tiếp nhận.</p>
          <h2>Trước khi bắt đầu dịch vụ</h2>
          <ol><li>Kiểm tra xung đột lợi ích.</li><li>Xác định phạm vi công việc.</li><li>Ký hợp đồng bằng văn bản.</li></ol>
          <p>Việc gửi yêu cầu không tự động hình thành quan hệ luật sư–khách hàng. Dịch vụ chính thức chỉ được cung cấp sau khi hoàn tất các bước trên.</p>
        </div>
      </div>
    </section>
  </div>;
}
