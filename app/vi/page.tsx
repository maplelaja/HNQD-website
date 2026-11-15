import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "HNQD Việt Nam | Dịch vụ pháp lý xuyên biên giới tại Việt Nam",
  },
  description:
    "Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam là thành viên của WinGlobal Law Firm Alliance, hỗ trợ doanh nghiệp về đầu tư, giao dịch, quản trị và giải quyết tranh chấp tại Việt Nam.",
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
      memberOf: { "@type": "Organization", name: "WinGlobal Law Firm Alliance" },
    },
  };

  return (
    <div lang="vi">
      <JsonLd data={schema} />
      <section className="language-hero language-hero--vi">
        <div className="container language-hero__grid">
          <div>
            <p className="eyebrow eyebrow--light">CỐ VẤN MỞ RỘNG TẠI VIỆT NAM</p>
            <h1>Cố vấn mở rộng tại Việt Nam cho doanh nhân.</h1>
            <p className="eyebrow eyebrow--light">THÀNH VIÊN CỦA WINGLOBAL LAW FIRM ALLIANCE</p>
            <p className="language-hero__lead">
              Từ một cơ hội kinh doanh thực tế, chúng tôi hỗ trợ ban lãnh đạo nhận diện cơ hội, thiết kế lộ trình giao dịch và triển khai, đồng thời phối hợp pháp lý, tài chính, quản trị và thực thi tại Việt Nam.
            </p>
            <p className="language-hero__lead">Thông qua mạng lưới gần 500 hãng luật hợp tác tại Trung Quốc, trải rộng ở các thành phố lớn và vừa, chúng tôi có thể phối hợp dịch vụ pháp lý tại nhiều địa phương trên toàn Trung Quốc cho khách hàng Việt Nam.</p>
            <Link className="button button--gold" href="/vi/lien-he">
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
              <img src="/images/franc-liu-speaking.webp" alt="Luật sư Franc Liu" />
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
