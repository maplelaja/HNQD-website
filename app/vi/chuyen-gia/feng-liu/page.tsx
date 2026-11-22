import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { VietnameseContact } from '@/components/VietnameseContact';
import { vietnameseContact } from '@/lib/vietnamese-contact';

export const metadata: Metadata = pageMetadata("/vi/chuyen-gia/feng-liu", {
  title: {
    absolute: "Luật sư Franc Liu | Pháp lý, tài chính và quản trị xuyên biên giới",
  },
  description:
    "Franc Liu là Luật sư thành viên cao cấp, có nền tảng công nghệ, lãnh đạo CFO/COO, kiểm toán Big Four, PE/VC và pháp lý xuyên biên giới.",
  alternates: {
    canonical: "/vi/chuyen-gia/feng-liu",
    languages: {
      "zh-CN": "/professionals/feng-liu",
      vi: "/vi/chuyen-gia/feng-liu",
    },
  },
});

export default function FengLiuVietnamesePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: "vi",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/feng-liu/#person",
      name: "Franc Liu",
      alternateName: ["刘锋", "Luật sư Phong"],
      email: vietnameseContact.email,
      telephone: vietnameseContact.telephone,
      jobTitle: "Luật sư thành viên cao cấp",
      image: "https://vietnamlawyers.ai/images/franc-liu-speaking.webp",
      alumniOf: [{ "@type": "CollegeOrUniversity", name: "Peking University" }, { "@type": "CollegeOrUniversity", name: "University of Southern California" }],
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
          <SiteImage loading="eager" fetchPriority="high" src="/images/franc-liu-speaking.webp" alt="Luật sư Franc Liu phát biểu tại sự kiện về kinh doanh xuyên biên giới" />
          <div>
            <p className="eyebrow eyebrow--light">FRANC LIU · 刘锋</p>
            <h1>
              <span>LUẬT SƯ THÀNH VIÊN CAO CẤP</span>
              Luật sư Franc Liu
            </h1>
            <p className="profile-hero__lead">
              Hỗ trợ doanh nghiệp và doanh nhân Việt Nam làm rõ nhu cầu pháp lý khi giao dịch hoặc có tranh chấp với đối tác Trung Quốc; kết nối kinh nghiệm pháp lý, tài chính và vận hành để phối hợp nguồn lực phù hợp.
            </p>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-grid">
          <div className="content-grid__aside">
            <p className="eyebrow">HỒ SƠ CHUYÊN MÔN</p>
            <h2>Góc nhìn của nhà quản lý đối với tư vấn pháp lý</h2>
          </div>
          <div className="content-grid__body">
            <p>
              Franc Liu có 15 năm kinh nghiệm đảm nhiệm các vị trí CFO/COO tại doanh nghiệp sản xuất và công nghệ cao, cùng kinh nghiệm kiểm toán Big Four và 5 năm trong lĩnh vực PE/VC. Ông am hiểu hoạt động doanh nghiệp từ nghiên cứu và phát triển, quản lý chuỗi cung ứng, sản xuất đến đầu tư và huy động vốn.
            </p>
            <p>
              Franc Liu là Luật sư thành viên cao cấp, phụ trách dịch vụ pháp lý bằng tiếng Anh tại HNQD Việt Nam. Ông có giấy phép hành nghề tại Việt Nam do Bộ Tư pháp Việt Nam cấp. Ông kết hợp kinh nghiệm pháp lý, tài chính, thuế và vận hành để xây dựng phương án phù hợp với thực tế kinh doanh của khách hàng.
            </p>
            <h2>Học vấn và chuyên môn</h2>
            <p>Ông tốt nghiệp Đại học Bắc Kinh và có bằng MBA của Đại học Nam California (University of Southern California). Ông có nền tảng chuyên môn CPA Hoa Kỳ và chuyên môn tư vấn thuế tại Trung Quốc.</p>
            <h2>Lĩnh vực hoạt động</h2>
            <ul><li>Pháp lý và thuế trong hoạt động kinh doanh xuyên biên giới;</li><li>Đầu tư, M&amp;A, huy động vốn và thẩm định giao dịch;</li><li>Quản trị doanh nghiệp, kiểm soát nội bộ và hỗ trợ quyết định của ban lãnh đạo;</li><li>Dữ liệu, quản trị AI và ứng dụng AI trong dịch vụ chuyên môn;</li><li>Dịch vụ pháp lý bằng tiếng Anh và phối hợp dự án quốc tế.</li></ul>
            <h2>Ấn phẩm</h2>
            <p>Cuốn sách tiếng Anh của ông về cải cách tiền tệ Trung Quốc và chính sách bạc của Hoa Kỳ nghiên cứu sự tương tác giữa chính sách tiền tệ hai nước trong thập niên 1930. Sách được bán trên Amazon Hoa Kỳ.</p>
            <p><a href="https://www.amazon.com/dp/3659394726" target="_blank" rel="noreferrer">Xem sách trên Amazon</a></p>
            <p>Dịch vụ pháp lý cụ thể được cung cấp theo phạm vi ủy quyền, điều kiện hành nghề và hợp đồng dịch vụ chính thức.</p>
            <VietnameseContact />
            <p><Link href="/vi/thong-tin-phap-ly#liu-vietnam">Xem giấy phép hành nghề và cách đối chiếu</Link></p>
            <Link className="button button--dark" href="/vi/lien-he">
              Liên hệ đội ngũ <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
