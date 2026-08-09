import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Dịch vụ pháp lý tại Việt Nam | Đầu tư, tuân thủ, giao dịch và tranh chấp" },
  description: "Dịch vụ cho doanh nghiệp đầu tư và hoạt động tại Việt Nam: gia nhập thị trường, tư vấn thường xuyên, tuân thủ, lao động, dữ liệu, giao dịch và tranh chấp.",
  alternates: { canonical: "/vi/dich-vu", languages: { "zh-CN": "/services", vi: "/vi/dich-vu" } },
};

const services = [
  ["Gia nhập thị trường", "Điều kiện đầu tư, cấu trúc, thành lập doanh nghiệp, địa điểm, giấy phép, M&A và khởi động dự án."],
  ["Vận hành thường xuyên", "Tư vấn pháp lý thường xuyên, hợp đồng, lao động, quản trị, dữ liệu, bí mật kinh doanh, chuỗi cung ứng và lịch tuân thủ."],
  ["Giao dịch và tài chính", "Thẩm định, M&A, vay, bảo đảm, tài trợ vốn, tái cấu trúc và quản trị sau giao dịch."],
  ["Lao động và nhân sự", "Nội quy, tuyển dụng, người lao động nước ngoài, chấm dứt, điều tra nội bộ và quản lý chứng cứ."],
  ["Dữ liệu và quản trị AI", "Dữ liệu cá nhân, hợp đồng nhà cung cấp, chính sách sử dụng AI, rà soát của con người và trách nhiệm quản lý."],
  ["Tranh chấp và rút lui", "Điều tra nội bộ, thương lượng, trọng tài, tố tụng, thi hành, thanh lý và chấm dứt hoạt động."],
];

export default function VietnameseServicesPage() {
  return <div lang="vi"><PageHero eyebrow="DỊCH VỤ" title="Từ gia nhập thị trường đến vận hành, giao dịch, rủi ro và rút lui." lead="Mỗi phạm vi công việc được xác định theo mục tiêu kinh doanh, hệ thống pháp luật, chủ thể cung cấp dịch vụ và người có đủ điều kiện hành nghề." /><section className="content-section"><div className="container service-detail-grid">{services.map(([title, text], index) => <article className="service-detail-card" key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{text}</p></article>)}</div></section></div>;
}
