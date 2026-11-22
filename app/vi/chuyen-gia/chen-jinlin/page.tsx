import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/vi/chuyen-gia/chen-jinlin", {
  title: {
    absolute: "Luật sư Trần Kim Lâm | Đầu tư, lao động và tranh chấp tại Việt Nam",
  },
  description:
    "Luật sư Trần Kim Lâm là Giám đốc, thành viên hợp danh cấp cao của HNQD Việt Nam, có năng lực làm việc bằng tiếng Trung và tiếng Việt, tập trung vào đầu tư, lao động, bí mật kinh doanh, xây dựng và tranh chấp.",
  alternates: {
    canonical: "/vi/chuyen-gia/chen-jinlin",
    languages: {
      "zh-CN": "/professionals/chen-jinlin",
      vi: "/vi/chuyen-gia/chen-jinlin",
    },
  },
});

export default function ChenJinlinVietnamesePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: "vi",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/chen-jinlin/#person",
      name: "Trần Kim Lâm",
      alternateName: ["陈金林", "Chen Jinlin"],
      image: "/images/chen-jinlin-portrait.webp",
      worksFor: {
        "@type": "LegalService",
        "@id": "/#organization",
        name: "Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam",
      },
    },
  };

  return (
    <div lang="vi">
      <JsonLd data={schema} />
      <section className="profile-hero">
        <div className="container profile-hero__grid">
          <SiteImage loading="eager" fetchPriority="high" src="/images/chen-jinlin-portrait.webp" alt="Luật sư Trần Kim Lâm" />
          <div>
            <p className="eyebrow eyebrow--light">TRẦN KIM LÂM · 陈金林</p>
            <h1>
              <span>GIÁM ĐỐC · THÀNH VIÊN HỢP DANH CẤP CAO</span>
              Luật sư Trần Kim Lâm
            </h1>
            <p className="profile-hero__lead">
              Có tư cách hành nghề luật sư tại Trung Quốc và giấy phép hành nghề tại Việt Nam do Bộ Tư pháp Việt Nam cấp; làm việc thường xuyên tại Việt Nam và có thể trao đổi trực tiếp bằng tiếng Trung và tiếng Việt.
            </p>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-grid">
          <div className="content-grid__aside">
            <p className="eyebrow">LĨNH VỰC TRỌNG TÂM</p>
            <h2>Pháp luật Việt Nam gắn với khả năng triển khai</h2>
          </div>
          <div className="content-grid__body">
            <p>
              Luật sư Trần Kim Lâm bắt đầu hành nghề độc lập từ năm 2008 và tập trung nghiên cứu, làm việc với thị trường Việt Nam từ năm 2019. Kinh nghiệm của ông bao gồm đầu tư Trung Quốc – Việt Nam, lao động và nhân sự, bí mật kinh doanh, quản trị hành vi nội bộ, dự án xây dựng và giải quyết tranh chấp.
            </p>
            <ul>
              <li>Đầu tư, thành lập và vận hành doanh nghiệp tại Việt Nam;</li>
              <li>Lao động, nhân sự, người lao động nước ngoài và điều tra nội bộ;</li>
              <li>Bí mật kinh doanh, hợp đồng và quản trị rủi ro;</li>
              <li>Dự án xây dựng, đàm phán thương mại và giải quyết tranh chấp.</li>
            </ul>
            <h2>Chức vụ xã hội và ghi nhận chuyên môn</h2>
            <ul>
              <li>Trọng tài viên của Trung tâm Trọng tài Thương mại Quốc tế Việt–Trung (VCITAC);</li>
              <li>Ủy viên Hội đồng của Hội Nghiên cứu Luật Xã hội thuộc Hội Luật học tỉnh Chiết Giang, nhiệm kỳ hiện tại đến tháng 12/2026;</li>
              <li>Được tuyển chọn vào nhóm chuyên gia về bí mật kinh doanh của thành phố Ninh Ba;</li>
              <li>Từng được bổ nhiệm làm Trọng tài viên khóa VI của Ủy ban Trọng tài Ninh Ba;</li>
              <li>Từng là chuyên gia của Mạng lưới tư vấn chuyên gia kiểm sát dân sự và hành chính thuộc Viện Kiểm sát Nhân dân Tối cao Trung Quốc (2021–2023);</li>
              <li>Từng là Phó Chủ nhiệm Ủy ban chuyên môn về Lao động và An sinh xã hội thuộc Đoàn Luật sư tỉnh Chiết Giang (2020–2024);</li>
              <li>Từng là chuyên viên pháp lý phục vụ nhân tài cấp cao của thành phố Ninh Ba (2020–2023).</li>
            </ul>
            <p>Chức danh hiện tại và trước đây được phân biệt theo thời hạn trên hồ sơ hiện có; nếu có quyết định tái bổ nhiệm, thông tin mới nhất sẽ được cập nhật.</p>
            <p><Link href="/vi/thong-tin-phap-ly#chen-vietnam">Xem giấy phép hành nghề và cách đối chiếu</Link></p>
            <Link className="button button--dark" href="/vi/lien-he">
              Liên hệ đội ngũ <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
