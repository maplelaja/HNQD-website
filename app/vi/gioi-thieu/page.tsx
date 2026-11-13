import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "Giới thiệu HNQD Việt Nam | Hiện diện địa phương và phối hợp xuyên biên giới" },
  description: "HNQD Việt Nam là thành viên của WinGlobal Law Firm Alliance. Đội ngũ luật sư quốc tế và Việt Nam phối hợp phục vụ doanh nghiệp tại Hà Nội và trong các dự án xuyên biên giới.",
  alternates: { canonical: "/vi/gioi-thieu", languages: { "zh-CN": "/about", vi: "/vi/gioi-thieu" } },
};

export default function VietnameseAboutPage() {
  return (
    <div lang="vi">
      <JsonLd data={{'@context':'https://schema.org','@type':'LegalService','@id':'https://vietnamlawyers.ai/#organization',name:'Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam',memberOf:{'@type':'Organization',name:'WinGlobal Law Firm Alliance'}}} />
      <PageHero eyebrow="GIỚI THIỆU" title="Hiện diện tại Việt Nam, hiểu doanh nghiệp xuyên biên giới và tổ chức công việc theo tiêu chuẩn quốc tế." lead="Đầu tư, giấy phép, vốn, thuế, lao động, dữ liệu, hợp đồng và chuỗi cung ứng thường xuất hiện cùng lúc. Vai trò của công ty luật là giúp ban lãnh đạo xác định thứ tự quyết định, trách nhiệm, tài liệu và lộ trình thực hiện." />
      <section className="content-section">
        <div className="container content-grid">
          <aside className="content-grid__aside"><p className="eyebrow">PHƯƠNG PHÁP LÀM VIỆC</p><h2>Từ mục tiêu kinh doanh đến phương án có thể thực hiện.</h2></aside>
          <div className="content-grid__body">
            <h2>Thành viên của WinGlobal Law Firm Alliance</h2>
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
