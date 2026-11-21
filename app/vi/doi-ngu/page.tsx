import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = pageMetadata("/vi/doi-ngu", {
  title: { absolute: "Đội ngũ luật sư | HNQD Việt Nam" },
  description: "Tìm hiểu đội ngũ HNQD Việt Nam và cách phối hợp luật sư Trung Quốc để hỗ trợ doanh nghiệp Việt Nam về hợp đồng, giao dịch, công nợ và tranh chấp.",
  alternates: { canonical: "/vi/doi-ngu", languages: { "zh-CN": "/team", vi: "/vi/doi-ngu" } },
});

const corePeople = [
  { initials: "Trần", name: "Luật sư Trần Kim Lâm", role: "Giám đốc · Luật sư thành viên cao cấp", text: "Làm việc thường xuyên tại Việt Nam, sử dụng tiếng Trung và tiếng Việt; tập trung vào đầu tư, lao động, bí mật kinh doanh, xây dựng, tuân thủ vận hành và tranh chấp.", portrait: "/images/chen-jinlin-portrait.webp", href: "/vi/chuyen-gia/chen-jinlin" },
  { initials: "Zhang", name: "Luật sư Zhang Jianli", role: "Luật sư thành viên cao cấp", text: "Tập trung vào cấu trúc giao dịch từ phía Trung Quốc, M&A, tài chính, tái cấu trúc, quản trị và dự án thương mại phức tạp; không thường trú tại Việt Nam.", portrait: "/images/zhang-jianli-portrait.webp", href: "/professionals/zhang-jianli", linkLabel: "Xem hồ sơ bằng tiếng Trung" },
  { initials: "Franc", name: "Luật sư Franc Liu", role: "Luật sư thành viên cao cấp", text: "Phụ trách dịch vụ pháp lý bằng tiếng Anh, với 15 năm kinh nghiệm CFO/COO tại doanh nghiệp sản xuất và công nghệ cao, cùng kinh nghiệm kiểm toán Big Four, PE/VC, tài chính, thuế và pháp lý xuyên biên giới.", portrait: "/images/franc-liu-speaking.webp", href: "/vi/chuyen-gia/feng-liu" },
];

export default function VietnameseTeamPage() {
  return <div lang="vi"><PageHero eyebrow="ĐỘI NGŨ" title="Đội ngũ hỗ trợ khách hàng Việt Nam kết nối luật sư Trung Quốc." lead="Luật sư quốc tế và luật sư Việt Nam phối hợp theo hệ thống pháp luật, điều kiện hành nghề và phạm vi ủy quyền của từng vấn đề." /><section className="content-section"><div className="container team-grid">{corePeople.map((person) => <article className="person-card" key={person.name}><SiteImage className="person-card__portrait" src={person.portrait} alt={person.name} /><h2>{person.name}</h2><p className="person-card__role">{person.role}</p><p className="person-card__bio">{person.text}</p><Link href={person.href}>{person.linkLabel || "Xem hồ sơ"} <span aria-hidden="true">↗</span></Link></article>)}</div></section></div>;
}
