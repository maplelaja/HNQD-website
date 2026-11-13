import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: { absolute: "Đội ngũ luật sư | HNQD Việt Nam" },
  description: "Luật sư quốc tế và luật sư Việt Nam phối hợp về đầu tư, lao động, giao dịch, tranh chấp, tài chính và quản trị AI.",
  alternates: { canonical: "/vi/doi-ngu", languages: { "zh-CN": "/team", vi: "/vi/doi-ngu" } },
};

const corePeople = [
  { initials: "Trần", name: "Luật sư Trần Kim Lâm", role: "Giám đốc · Luật sư thành viên cao cấp", text: "Làm việc thường xuyên tại Việt Nam, sử dụng tiếng Trung và tiếng Việt; tập trung vào đầu tư, lao động, bí mật kinh doanh, xây dựng, tuân thủ vận hành và tranh chấp.", portrait: "/images/chen-jinlin-portrait.webp", href: "/vi/chuyen-gia/chen-jinlin" },
  { initials: "Zhang", name: "Luật sư Zhang Jianli", role: "Luật sư thành viên cao cấp", text: "Tập trung vào cấu trúc giao dịch từ phía Trung Quốc, M&A, tài chính, tái cấu trúc, quản trị và dự án thương mại phức tạp; không định vị là luật sư thường trú tại Việt Nam.", portrait: "/images/zhang-jianli-portrait.webp", href: "/professionals/zhang-jianli" },
  { initials: "Franc", name: "Luật sư Franc Liu", role: "Luật sư thành viên cao cấp", text: "Phụ trách dịch vụ pháp lý bằng tiếng Anh, với 15 năm kinh nghiệm CFO/COO tại doanh nghiệp sản xuất và công nghệ cao, cùng kinh nghiệm kiểm toán Big Four, PE/VC, tài chính, thuế và pháp lý xuyên biên giới.", portrait: "/images/franc-liu-speaking.webp", href: "/vi/chuyen-gia/feng-liu" },
];

export default function VietnameseTeamPage() {
  return <div lang="vi"><PageHero eyebrow="ĐỘI NGŨ" title="Nền tảng khác nhau, cùng chịu trách nhiệm về một phương án có thể thực hiện." lead="Luật sư quốc tế và luật sư Việt Nam phối hợp theo hệ thống pháp luật, điều kiện hành nghề và phạm vi ủy quyền của từng vấn đề." /><section className="content-section"><div className="container team-grid">{corePeople.map((person) => <article className="person-card" key={person.name}><img className="person-card__portrait" src={person.portrait} alt={person.name} /><h2>{person.name}</h2><p className="person-card__role">{person.role}</p><p className="person-card__bio">{person.text}</p><Link href={person.href}>Xem hồ sơ <span aria-hidden="true">↗</span></Link></article>)}</div></section></div>;
}
