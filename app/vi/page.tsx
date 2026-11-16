import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { chinaServices, chinaServiceBoundary } from "@/lib/china-services";
import { VietnameseGuideTeaser } from '@/components/VietnameseGuideLinks';

export const metadata: Metadata = pageMetadata("/vi", {
  title: {
    absolute: "Luật sư Trung Quốc cho doanh nghiệp Việt Nam | HNQD",
  },
  description:
    "Hỗ trợ doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc: tranh chấp với công ty Trung Quốc, công nợ, hợp đồng và thẩm tra đối tác. Trao đổi bằng tiếng Việt.",
  alternates: {
    canonical: "/vi",
    languages: {
      "zh-CN": "/",
      vi: "/vi",
    },
  },
});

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
            <p className="eyebrow eyebrow--light">DOANH NGHIỆP VIỆT NAM · LUẬT SƯ TRUNG QUỐC</p>
            <h1>Luật sư Trung Quốc cho doanh nghiệp và doanh nhân Việt Nam.</h1>
            <p className="eyebrow eyebrow--light">THÀNH VIÊN CỦA WINGLOBAL LAW FIRM ALLIANCE</p>
            <p className="language-hero__lead">
              Khi giao dịch với công ty Trung Quốc hoặc phát sinh tranh chấp về tiền hàng, đặt cọc, giao hàng hay chất lượng, chúng tôi hỗ trợ Quý khách làm rõ vấn đề, chuẩn bị thông tin và phối hợp luật sư có đủ điều kiện tại Trung Quốc. Quý khách có thể trao đổi ban đầu bằng tiếng Việt.
            </p>
            <p className="language-hero__lead">Thông qua mạng lưới gần 500 hãng luật hợp tác tại Trung Quốc, trải rộng ở các thành phố lớn và vừa, chúng tôi có thể phối hợp dịch vụ pháp lý tại nhiều địa phương trên toàn Trung Quốc cho khách hàng Việt Nam.</p>
            <Link className="button button--gold" href="/vi/lien-he">
              Trao đổi vụ việc <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="language-person-pair">
            <article>
              <SiteImage loading="eager" sizes="(max-width: 768px) 42vw, 180px" src="/images/chen-jinlin-portrait.webp" alt="Luật sư Trần Kim Lâm" />
              <p>LUẬT SƯ LÀM VIỆC THƯỜNG XUYÊN TẠI VIỆT NAM</p>
              <h2>Trần Kim Lâm</h2>
              <Link href="/vi/chuyen-gia/chen-jinlin">Xem hồ sơ →</Link>
            </article>
            <article>
              <SiteImage loading="eager" sizes="(max-width: 768px) 42vw, 180px" src="/images/franc-liu-speaking.webp" alt="Luật sư Franc Liu" />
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
            <h2>Trao đổi tại Việt Nam, phối hợp luật sư tại Trung Quốc</h2>
          </div>
          <p>
            Luật sư Trần Kim Lâm tập trung vào đầu tư, lao động, tuân thủ và triển khai tại chỗ. Luật sư Franc Liu bổ sung nhiều năm kinh nghiệm ở các vị trí lãnh đạo cốt lõi, bao gồm CFO/COO, kiểm toán Big Four, PE/VC, tài chính và quản trị AI. Phạm vi công việc cụ thể được xác định theo pháp luật áp dụng, điều kiện hành nghề và hợp đồng chính thức.
          </p>
        </div>
        <div className="container proof-grid">
          {[
            ...chinaServices.map(item => [item.title, item.description]),
          ].map(([title, text], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Link className="text-link" href={`/vi/dich-vu/${chinaServices[index].slug}`}>Tìm hiểu phạm vi hỗ trợ →</Link>
            </article>
          ))}
        </div>
      </section>
      <VietnameseGuideTeaser />
      <section className="content-section content-section--sand"><div className="container audience-content"><h2>Doanh nghiệp Việt Nam cần luật sư Trung Quốc khi nào?</h2><p>Khi cần kiểm tra đối tác trước khi chuyển tiền, rà soát hợp đồng tiếng Trung, giải quyết tranh chấp mua bán hoặc đánh giá khoản công nợ, Quý khách có thể bắt đầu bằng một bản mô tả ngắn về giao dịch và mục tiêu cần hỗ trợ.</p><h2>Ai thực hiện công việc tại Trung Quốc?</h2><p>{chinaServiceBoundary}</p><Link className="button button--dark" href="/vi/lien-he">Trao đổi bằng tiếng Việt với Luật sư Phong →</Link></div></section>
    </div>
  );
}
