import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { FirmIdentity } from "@/components/FirmIdentity";

export const metadata: Metadata = pageMetadata("/vi/gioi-thieu", {
  title: { absolute: "HNQD Việt Nam | Kết nối luật sư Trung Quốc cho khách hàng Việt Nam" },
  description: "HNQD Việt Nam là thành viên của WinGlobal Law Firm Alliance. Đội ngũ luật sư quốc tế và Việt Nam phối hợp phục vụ doanh nghiệp tại Hà Nội và trong các dự án xuyên biên giới.",
  alternates: { canonical: "/vi/gioi-thieu", languages: { "zh-CN": "/about", vi: "/vi/gioi-thieu" } },
});

export default function VietnameseAboutPage() {
  return (
    <div lang="vi">
      <JsonLd data={{'@context':'https://schema.org','@type':'LegalService','@id':'https://vietnamlawyers.ai/#organization',name:'Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam',memberOf:{'@type':'Organization',name:'WinGlobal Law Firm Alliance'}}} />
      <PageHero eyebrow="GIỚI THIỆU" title="Hiện diện tại Việt Nam, phối hợp luật sư tại Trung Quốc." lead="HNQD Việt Nam hỗ trợ doanh nghiệp và doanh nhân Việt Nam cần dịch vụ pháp lý tại Trung Quốc: xác định vấn đề trong giao dịch, hợp đồng hoặc tranh chấp, trao đổi bằng tiếng Việt và phối hợp luật sư phù hợp với từng địa phương, chuyên môn." />
      <FirmIdentity vietnamese />
      <section className="content-section">
        <div className="container content-grid">
          <div className="content-grid__aside"><p className="eyebrow">PHƯƠNG PHÁP LÀM VIỆC</p><h2>Từ mục tiêu kinh doanh đến phương án có thể thực hiện.</h2></div>
          <div className="content-grid__body">
            <h2>Thành viên của WinGlobal Law Firm Alliance</h2>
            <p>WinGlobal Law Firm Alliance kết nối mạng lưới gần 500 hãng luật hợp tác tại Trung Quốc, hiện diện tại các thành phố lớn và vừa trên cả nước. Nhờ mạng lưới này, HNQD Việt Nam có thể phối hợp nguồn lực pháp lý địa phương để hỗ trợ khách hàng Việt Nam tại nhiều khu vực trên toàn Trung Quốc.</p>
            <h3>Hỗ trợ khách hàng Việt Nam tại Trung Quốc</h3>
            <p>Doanh nghiệp có thể trao đổi với Luật sư Phong tại Việt Nam để xác định nhu cầu về đầu tư, giao dịch thương mại, hợp đồng hoặc tranh chấp tại Trung Quốc. Tùy địa điểm và chuyên môn cần thiết, chúng tôi phối hợp với hãng luật phù hợp trong mạng lưới. Phạm vi công việc và đơn vị cung cấp dịch vụ được xác định riêng cho từng vụ việc.</p>
            <p><a href="https://www.yinghelawyer.com/institution/277.html" target="_blank" rel="noreferrer">Thông tin công bố về mạng lưới hợp tác</a></p>
            <p>Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam là thành viên của WinGlobal Law Firm Alliance, kết hợp sự hiện diện tại Việt Nam với mạng lưới hợp tác pháp lý quốc tế để hỗ trợ doanh nghiệp trong các vấn đề xuyên biên giới.</p>
            <ol>
              <li>Bắt đầu từ mục tiêu kinh doanh của khách hàng;</li>
              <li>Phân biệt quy định, giải thích chuyên môn, thực tiễn và vấn đề cần xác minh;</li>
              <li>Xác định trách nhiệm của luật sư quốc tế, luật sư Việt Nam và chuyên gia liên quan;</li>
              <li>Chuyển kết luận thành danh mục công việc, quy trình, tài liệu và mốc thời gian;</li>
              <li>Thiết lập cơ chế cập nhật và báo cáo đối với vấn đề thường xuyên.</li>
            </ol>
            <h2>Pháp nhân có thể kiểm chứng tại Việt Nam</h2>
            <p>HNQD Việt Nam được Bộ Tư pháp cấp Giấy phép thành lập số 180/BTP/GP ngày 02/08/2024 và được Sở Tư pháp thành phố Hà Nội cấp Giấy đăng ký hoạt động số 44/TP/ĐKHĐ lần đầu ngày 29/08/2024. Đội ngũ luật sư quốc tế và luật sư Việt Nam phối hợp cung cấp dịch vụ; phạm vi cụ thể được xác định theo pháp luật áp dụng, chủ thể ký hợp đồng và điều kiện hành nghề của người thực hiện.</p>
            <h2>Ý nghĩa của hiện diện địa phương</h2>
            <p>Hiện diện địa phương là khả năng xử lý tài liệu tiếng Việt, trao đổi trực tiếp, hiểu thủ tục và môi trường thực thi, đồng thời tổ chức đúng nguồn lực chuyên môn. Khái niệm này không hàm ý ảnh hưởng đặc biệt đối với cơ quan nhà nước, tòa án hoặc trọng tài.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
