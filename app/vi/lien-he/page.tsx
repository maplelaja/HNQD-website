import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Liên hệ HNQD Việt Nam" },
  description: "Liên hệ đội ngũ Hà Nội về đầu tư, tư vấn thường xuyên, tuân thủ, lao động, giao dịch, dữ liệu, AI hoặc tranh chấp.",
  alternates: { canonical: "/vi/lien-he", languages: { "zh-CN": "/contact", vi: "/vi/lien-he" } },
};

export default function VietnameseContactPage() {
  return <div lang="vi"><PageHero eyebrow="LIÊN HỆ" title="Hãy bắt đầu bằng thông tin về doanh nghiệp và quyết định cần đưa ra." lead="Không gửi tài liệu mật, dữ liệu cá nhân hoặc hồ sơ khách hàng trước khi có hợp đồng và quy trình xử lý dữ liệu được phê duyệt." /><section className="content-section"><div className="container content-grid"><aside className="content-grid__aside"><p className="eyebrow">VĂN PHÒNG HÀ NỘI</p><h2>{site.address}</h2></aside><div className="content-grid__body"><p>Vui lòng cung cấp tên doanh nghiệp, website, ngành nghề, chức danh, email công việc, loại vấn đề, hệ thống pháp luật liên quan, mục tiêu và thời hạn chính.</p><p><a href={`mailto:${site.email}`}>{site.email}</a><br/><a href={`tel:${site.phoneVietnam.replace(/\s/g, "")}`}>{site.phoneVietnam}</a></p><p>Việc gửi yêu cầu không tự động hình thành quan hệ luật sư–khách hàng. Dịch vụ chính thức chỉ được cung cấp sau khi kiểm tra xung đột lợi ích, xác định phạm vi và ký hợp đồng bằng văn bản.</p></div></div></section></div>;
}
