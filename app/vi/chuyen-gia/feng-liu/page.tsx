import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Luật sư Franc Liu | Pháp lý, tài chính và quản trị xuyên biên giới",
  },
  description:
    "Franc Liu là Luật sư thành viên cao cấp và Đồng Luật sư điều hành, có nền tảng công nghệ, lãnh đạo CFO/COO, kiểm toán Big Four, PE/VC và pháp lý xuyên biên giới.",
  alternates: {
    canonical: "/vi/chuyen-gia/feng-liu",
    languages: {
      "zh-CN": "/professionals/feng-liu",
      vi: "/vi/chuyen-gia/feng-liu",
    },
  },
};

export default function FengLiuVietnamesePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: "vi",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/feng-liu/#person",
      name: "Franc Liu",
      alternateName: ["刘锋"],
      affiliation: {
        "@type": "LegalService",
        "@id": "/#organization",
        name: "HNQD Vietnam Law Firm",
      },
    },
  };

  return (
    <div lang="vi">
      <JsonLd data={schema} />
      <section className="profile-hero">
        <div className="container profile-hero__grid">
          <img src="/images/franc-liu-speaking.webp" alt="Luật sư Franc Liu phát biểu tại một sự kiện về mở rộng kinh doanh quốc tế" />
          <div>
            <p className="eyebrow eyebrow--light">FRANC LIU · 刘锋</p>
            <h1>
              <span>LUẬT SƯ THÀNH VIÊN CAO CẤP · ĐỒNG LUẬT SƯ ĐIỀU HÀNH</span>
              Luật sư Franc Liu
            </h1>
            <p className="profile-hero__lead">
              Kết nối pháp lý, tài chính, vốn và vận hành để hỗ trợ ban lãnh đạo ra quyết định tại Việt Nam và trong các giao dịch xuyên biên giới.
            </p>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-grid">
          <aside className="content-grid__aside">
            <p className="eyebrow">HỒ SƠ CHUYÊN MÔN</p>
            <h2>Góc nhìn của nhà quản lý đối với tư vấn pháp lý</h2>
          </aside>
          <div className="content-grid__body">
            <p>
              Từ tháng 5/2024, Franc Liu chủ yếu làm việc tại Hà Nội, đồng thời duy trì quan hệ hành nghề luật Trung Quốc với Shanghai Winglobal Law Firm. Ông có nền tảng công nghệ, nhiều năm kinh nghiệm ở các vị trí lãnh đạo cốt lõi của doanh nghiệp, bao gồm CFO/COO, kiểm toán Big Four, PE/VC, pháp lý xuyên biên giới và triển khai AI.
            </p>
            <p>
              Franc Liu là Luật sư thành viên cao cấp và Đồng Luật sư điều hành của HNQD Việt Nam. Ông có giấy phép hành nghề tại Việt Nam do Bộ Tư pháp Việt Nam cấp và là U.S. CPA (AICPA). Tại công ty luật, ông tập trung vào khách hàng sử dụng tiếng Anh, tài chính, M&A, quyết định của ban lãnh đạo, dữ liệu và quản trị AI. Dịch vụ pháp lý cụ thể được cung cấp thông qua đúng chủ thể và người có đủ điều kiện theo hợp đồng chính thức.
            </p>
            <Link className="button button--dark" href="/contact">
              Liên hệ đội ngũ <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
