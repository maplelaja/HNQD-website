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
  { initials: "Franc", name: "Luật sư Franc Liu", role: "Luật sư thành viên cao cấp · Đồng Luật sư điều hành", text: "Có nền tảng công nghệ, lãnh đạo CFO/COO, kiểm toán Big Four, PE/VC và pháp lý xuyên biên giới; tập trung vào khách hàng sử dụng tiếng Anh, tài chính, giao dịch và quản trị AI.", portrait: "/images/franc-liu-speaking.webp", href: "/vi/chuyen-gia/feng-liu" },
];

const academicSupport = [
  { initials: "张", name: "Luật sư, TS. Zhang Huang'e", role: "Cố vấn pháp luật và học thuật Việt Nam", text: "Giảng viên, người hướng dẫn học viên cao học tại Trường Đại học Luật thuộc Đại học Quốc gia Hà Nội; nghiên cứu chuyên sâu về hệ thống pháp luật Việt Nam, luật dân sự, thương mại và đầu tư.", href: "/vi/chuyen-gia/zhang-huange" },
  { initials: "廖", name: "TS. Liao Xiaoying", role: "Cố vấn nghiên cứu pháp lý xuyên biên giới", text: "Tiến sĩ luật của Đại học Chính pháp Hoa Đông, hiện là học giả thỉnh giảng tại Trường Đại học Luật thuộc Đại học Quốc gia Hà Nội; tập trung vào luật so sánh Trung Quốc–Việt Nam, thương mại quốc tế và tuân thủ đầu tư.", href: "/vi/chuyen-gia/liao-xiaoying" },
];

export default function VietnameseTeamPage() {
  return <div lang="vi"><PageHero eyebrow="ĐỘI NGŨ" title="Nền tảng khác nhau, cùng chịu trách nhiệm về một phương án có thể thực hiện." lead="Luật sư quốc tế và luật sư Việt Nam phối hợp theo hệ thống pháp luật, điều kiện hành nghề và phạm vi ủy quyền của từng vấn đề." /><section className="content-section"><div className="container team-grid">{corePeople.map((person) => <article className="person-card" key={person.name}><img className="person-card__portrait" src={person.portrait} alt={person.name} /><h2>{person.name}</h2><p className="person-card__role">{person.role}</p><p className="person-card__bio">{person.text}</p><Link href={person.href}>Xem hồ sơ <span aria-hidden="true">↗</span></Link></article>)}</div></section><section className="content-section content-section--sand"><div className="container section-heading"><div><p className="eyebrow">HỖ TRỢ HỌC THUẬT</p><h2>Nghiên cứu pháp luật Việt Nam và luật so sánh hỗ trợ chất lượng đánh giá dự án</h2></div><p>Hỗ trợ học thuật tập trung vào nghiên cứu quy tắc, phân tích luật so sánh và kết nối nguồn lực chuyên môn; dịch vụ pháp lý cụ thể được cung cấp theo phạm vi, điều kiện hành nghề và hợp đồng chính thức.</p></div><div className="container team-grid team-grid--academic">{academicSupport.map((person) => <article className="person-card person-card--academic" key={person.name}><div className="person-card__mark" aria-hidden="true">{person.initials}</div><h2>{person.name}</h2><p className="person-card__role">{person.role}</p><p className="person-card__bio">{person.text}</p><Link href={person.href}>Xem hồ sơ học thuật <span aria-hidden="true">↗</span></Link></article>)}</div></section></div>;
}
