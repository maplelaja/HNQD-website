import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "TS. Liao Xiaoying | Luật so sánh Trung Quốc–Việt Nam" },
  description:
    "TS. Liao Xiaoying có bằng tiến sĩ luật của Đại học Chính pháp Hoa Đông và là học giả thỉnh giảng tại Trường Đại học Luật thuộc Đại học Quốc gia Hà Nội, tập trung vào luật so sánh, thương mại quốc tế và tuân thủ đầu tư.",
  alternates: {
    canonical: "/vi/chuyen-gia/liao-xiaoying",
    languages: {
      "zh-CN": "/professionals/liao-xiaoying",
      vi: "/vi/chuyen-gia/liao-xiaoying",
    },
  },
};

export default function LiaoXiaoyingVietnamesePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: "vi",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/liao-xiaoying/#person",
      name: "Liao Xiaoying",
      alternateName: ["廖晓颖"],
      affiliation: {
        "@type": "LegalService",
        "@id": "/#organization",
        name: "Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam",
      },
    },
  };

  return (
    <div lang="vi">
      <JsonLd data={schema} />
      <section className="profile-hero profile-hero--monogram">
        <div className="container profile-hero__grid">
          <div className="profile-monogram" aria-hidden="true">廖</div>
          <div>
            <p className="eyebrow eyebrow--light">LIAO XIAOYING · 廖晓颖</p>
            <h1>
              <span>LUẬT SO SÁNH · NGHIÊN CỨU XUYÊN BIÊN GIỚI</span>
              TS. Liao Xiaoying
            </h1>
            <p className="profile-hero__lead">
              Kết nối bối cảnh pháp luật Trung Quốc và Việt Nam để hỗ trợ nhận diện khác biệt về khái niệm, thể chế và lộ trình thực hiện trong các dự án xuyên biên giới.
            </p>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-grid">
          <aside className="content-grid__aside">
            <p className="eyebrow">HỒ SƠ HỌC THUẬT</p>
            <h2>Đặt hai bối cảnh pháp luật trên cùng một bản đồ vấn đề</h2>
          </aside>
          <div className="content-grid__body">
            <p>
              TS. Liao Xiaoying có bằng tiến sĩ luật của Đại học Chính pháp Hoa Đông và hiện là học giả thỉnh giảng tại Trường Đại học Luật thuộc Đại học Quốc gia Hà Nội.
            </p>
            <p>
              Nghiên cứu của bà tập trung vào luật so sánh Trung Quốc–Việt Nam, dịch vụ pháp lý xuyên biên giới, thương mại quốc tế và tuân thủ đầu tư.
            </p>
            <ul>
              <li>Luật so sánh Trung Quốc–Việt Nam;</li>
              <li>Kết nối quy tắc trong dịch vụ pháp lý xuyên biên giới;</li>
              <li>Pháp luật thương mại quốc tế;</li>
              <li>Tuân thủ đầu tư và vận hành xuyên biên giới.</li>
            </ul>
            <Link className="button button--dark" href="/vi/lien-he">
              Liên hệ đội ngũ <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
