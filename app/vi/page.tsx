import { consultationLink } from "@/lib/a7s-events";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { WorkPermitTeaser } from '@/components/WorkPermitGuide';
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { chinaServices, chinaServiceBoundary } from "@/lib/china-services";
import { VietnameseGuideTeaser } from '@/components/VietnameseGuideLinks';
import './business-entry.css';

const businessTasks = [
  { slug: 'tham-tra-cong-ty-trung-quoc', title: 'Kiểm tra đối tác trước khi chuyển tiền', preparation: 'Tên pháp lý của đối tác, địa phương, giao dịch dự kiến và điều Quý khách muốn xác minh.' },
  { slug: 'hop-dong-voi-doi-tac-trung-quoc', title: 'Rà soát hợp đồng trước khi ký', preparation: 'Loại giao dịch, các bên, ngôn ngữ hợp đồng, thời điểm dự kiến ký và điểm còn băn khoăn.' },
  { slug: 'thu-hoi-cong-no-tai-trung-quoc', title: 'Xử lý công nợ hoặc tiền đặt cọc', preparation: 'Bên nhận tiền, mục đích thanh toán, khoảng giá trị, mốc thời gian và phản hồi hiện có.' },
  { slug: 'tranh-chap-voi-cong-ty-trung-quoc', title: 'Giải quyết tranh chấp với công ty Trung Quốc', preparation: 'Diễn biến chính, mục tiêu xử lý và ngày nhận thông báo hoặc giấy tờ thủ tục, nếu có.' },
];

export const metadata: Metadata = pageMetadata("/vi", {
  title: {
    absolute: "Luật sư Trung Quốc · Bảo vệ quyền lợi tại Trung Quốc | HNQD",
  },
  description:
    "Luật sư Trung Quốc hỗ trợ doanh nghiệp Việt Nam bảo vệ quyền lợi tại Trung Quốc: hợp đồng, công nợ, tranh chấp và thẩm tra đối tác. Trao đổi bằng tiếng Việt.",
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
    <div lang="vi" className="vi-business-home">
      <JsonLd data={schema} />
      <section className="language-hero language-hero--vi">
        <div className="container language-hero__grid">
          <div>
            <p className="eyebrow eyebrow--light">DOANH NGHIỆP VIỆT NAM · LUẬT SƯ TRUNG QUỐC</p>
            <h1>Luật sư Trung Quốc cho doanh nghiệp và doanh nhân Việt Nam.</h1>
            <div className="vi-business-actions">
              <a className="button button--gold" href="#business-start">Chọn nhu cầu <span aria-hidden="true">↓</span></a>
              <Link className="button button--outline-light" href="/vi/lien-he" {...consultationLink('home', 'vi', 'hero')}>Liên hệ Luật sư Phong <span aria-hidden="true">↗</span></Link>
            </div>
            <p className="language-hero__lead">
              Trao đổi ban đầu bằng tiếng Việt về đối tác, hợp đồng, tiền hàng và tranh chấp tại Trung Quốc. Chúng tôi hỗ trợ làm rõ vấn đề và phối hợp luật sư có đủ điều kiện theo từng vụ việc.
            </p>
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

      <section className="content-section vi-business-start" id="business-start" tabIndex={-1}>
        <div className="container">
          <div className="audience-content">
            <p className="eyebrow">BẮT ĐẦU TỪ VIỆC CẦN GIẢI QUYẾT</p>
            <h2>Chọn nhu cầu của doanh nghiệp</h2>
            <p>Bốn lối vào dưới đây giúp Quý khách tìm đúng phạm vi hỗ trợ. Chỉ cần chuẩn bị thông tin khái quát cho lần trao đổi đầu tiên; chưa gửi hợp đồng mật, giấy tờ cá nhân hoặc toàn bộ hồ sơ trước khi xác nhận cách tiếp nhận.</p>
          </div>
          <div className="vi-business-task-grid">
            {businessTasks.map((task, index) => {
              const service = chinaServices.find(item => item.slug === task.slug)!;
              return <article key={task.slug}>
                <span className="eyebrow">0{index + 1}</span>
                <h3><Link href={`/vi/dich-vu/${task.slug}`}>{task.title} →</Link></h3>
                <p>{service.description}</p>
                <p><strong>Thông tin ban đầu:</strong> {task.preparation}</p>
              </article>;
            })}
          </div>
          <p className="vi-business-secondary"><Link href="/vi/dich-vu">Xem toàn bộ phạm vi dịch vụ →</Link></p>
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
        <div className="container audience-content">
          <p className="eyebrow">THÀNH VIÊN CỦA WINGLOBAL LAW FIRM ALLIANCE</p>
          <p>Thông qua mạng lưới gần 500 hãng luật hợp tác tại Trung Quốc, trải rộng ở các thành phố lớn và vừa, chúng tôi có thể phối hợp dịch vụ pháp lý tại nhiều địa phương trên toàn Trung Quốc cho khách hàng Việt Nam.</p>
          <p><Link href="/vi/thong-tin-phap-ly">Thông tin pháp lý và căn cứ công khai của hãng luật →</Link></p>
        </div>
      </section>
      <section className="content-section content-section--sand" id="business-process"><div className="container audience-content">
        <h2>Từ trao đổi ban đầu đến phạm vi công việc rõ ràng</h2>
        <ol className="vi-business-steps">
          <li><strong>Nêu vấn đề bằng tiếng Việt.</strong> Cung cấp tên các bên, loại giao dịch, địa phương liên quan, những ngày quan trọng và mục tiêu cần hỗ trợ.</li>
          <li><strong>Kiểm tra khả năng tiếp nhận.</strong> Xác định xung đột lợi ích, thông tin còn thiếu và cách gửi tài liệu phù hợp trước khi xem xét hồ sơ chi tiết.</li>
          <li><strong>Thống nhất công việc và phối hợp.</strong> Xác định luật sư phù hợp tại Trung Quốc, phạm vi, chi phí và cách trao đổi trong thỏa thuận bằng văn bản.</li>
        </ol>
        <h2>Ai thực hiện công việc tại Trung Quốc?</h2><p>{chinaServiceBoundary}</p>
        <p>Trao đổi ban đầu chưa tạo thành quan hệ luật sư – khách hàng. Khả năng tiếp nhận và kết quả phụ thuộc vào vụ việc; không có cam kết thu hồi công nợ hoặc kết quả tranh chấp trước khi đánh giá.</p>
        <Link className="button button--dark" href="/vi/lien-he" {...consultationLink('home', 'vi', 'closing')}>Trao đổi bằng tiếng Việt với Luật sư Phong →</Link>
      </div></section>
      <div className="vi-general-reading"><section className="content-section"><div className="container audience-content"><h2>Bảo vệ quyền lợi tại Trung Quốc</h2><p>Doanh nghiệp Việt Nam cần luật sư Trung Quốc có thể trao đổi bằng tiếng Việt về hợp đồng, công nợ và tranh chấp. Việc bảo vệ quyền và lợi ích hợp pháp tại Trung Quốc cần được đánh giá theo hồ sơ, thời hạn và thẩm quyền của luật sư thực hiện.</p><Link href="/vi/dich-vu">Tìm hiểu phạm vi hỗ trợ pháp lý</Link></div></section>
      <WorkPermitTeaser /><VietnameseGuideTeaser /></div>
    </div>
  );
}
