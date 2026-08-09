import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "HNQD Việt Nam | Dịch vụ pháp lý xuyên biên giới tại Việt Nam",
  },
  description:
    "Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam hỗ trợ doanh nghiệp đầu tư, giao dịch, quản trị, lao động, dữ liệu và giải quyết tranh chấp tại Việt Nam. Nội dung tiếng Việt giới thiệu luật sư Trần Kim Lâm và Franc Liu.",
  alternates: {
    canonical: "/vi",
    languages: {
      "zh-CN": "/",
      vi: "/vi",
    },
  },
};

export default function VietnameseHomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    inLanguage: "vi",
    about: {
      "@type": "LegalService",
      "@id": "/#organization",
      name: site.vietnameseName,
      alternateName: [site.name, site.englishName],
    },
  };

  return (
    <div lang="vi">
      <JsonLd data={schema} />
      <section className="language-hero language-hero--vi">
        <div className="container language-hero__grid">
          <div>
            <p className="eyebrow eyebrow--light">VIỆT NAM · TRUNG QUỐC · XUYÊN BIÊN GIỚI</p>
            <h1>Tư vấn pháp lý gắn với giao dịch, tài chính và vận hành thực tế.</h1>
            <p className="language-hero__lead">
              Đặt văn phòng tại Hà Nội, chúng tôi hỗ trợ doanh nghiệp Trung Quốc và doanh nghiệp quốc tế đầu tư, vận hành, giao dịch và xử lý tranh chấp tại Việt Nam.
            </p>
            <Link className="button button--gold" href="/contact">
              Trao đổi vụ việc <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="language-person-pair">
            <article>
              <img src="/images/chen-jinlin-portrait.webp" alt="Luật sư Trần Kim Lâm" />
              <p>LUẬT SƯ LÀM VIỆC THƯỜNG XUYÊN TẠI VIỆT NAM</p>
              <h2>Trần Kim Lâm</h2>
              <Link href="/vi/chuyen-gia/chen-jinlin">Xem hồ sơ →</Link>
            </article>
            <article>
              <div className="language-person-mark" aria-hidden="true">刘</div>
              <p>PHÁP LÝ · TÀI CHÍNH · QUẢN TRỊ</p>
              <h2>Franc Liu</h2>
              <Link href="/vi/chuyen-gia/feng-liu">Xem hồ sơ →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container split-heading">
          <div>
            <p className="eyebrow">ĐỘI NGŨ PHỐI HỢP</p>
            <h2>Luật sư quốc tế và luật sư Việt Nam phối hợp phục vụ doanh nghiệp</h2>
          </div>
          <p>
            Luật sư Trần Kim Lâm tập trung vào đầu tư, lao động, tuân thủ và triển khai tại chỗ. Luật sư Franc Liu bổ sung nhiều năm kinh nghiệm ở các vị trí lãnh đạo cốt lõi, bao gồm CFO/COO, kiểm toán Big Four, PE/VC, tài chính và quản trị AI. Phạm vi công việc cụ thể được xác định theo pháp luật áp dụng, điều kiện hành nghề và hợp đồng chính thức.
          </p>
        </div>
        <div className="container proof-grid">
          {[
            ["Đầu tư", "Tiếp cận thị trường, cơ cấu đầu tư, giấy phép và triển khai dự án."],
            ["Vận hành", "Lao động, hợp đồng, dữ liệu, kiểm soát nội bộ và tuân thủ."],
            ["Giao dịch", "Thẩm định, M&A, tài chính, quản trị sau giao dịch."],
            ["Tranh chấp", "Đàm phán, chứng cứ, trọng tài và phối hợp tố tụng tại Việt Nam."],
          ].map(([title, text], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
