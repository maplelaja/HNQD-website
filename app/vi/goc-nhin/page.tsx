import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { chinaServices } from "@/lib/china-services";
export const metadata = pageMetadata("/vi/goc-nhin", { title: { absolute: "Giao dịch và tranh chấp với công ty Trung Quốc | HNQD" }, description: "Thông tin dành cho doanh nghiệp Việt Nam cần luật sư Trung Quốc: chuẩn bị hồ sơ tranh chấp, công nợ, hợp đồng và thẩm tra đối tác trước giao dịch." });
export default function VietnameseInsightsPage() {
 return <><PageHero eyebrow="GÓC NHÌN CHO DOANH NGHIỆP VIỆT NAM" title="Chuẩn bị tốt hơn khi giao dịch hoặc có tranh chấp với công ty Trung Quốc." lead="Bắt đầu từ vấn đề doanh nghiệp đang gặp: đối tác là ai, thỏa thuận gì, đã thực hiện đến đâu và cần bảo vệ quyền lợi nào. Các hướng dẫn dưới đây giúp chuẩn bị thông tin trước khi trao đổi với luật sư." />
 <section className="content-section"><div className="container insight-list">{chinaServices.map(s => <Link className="insight-list__item" href={'/vi/dich-vu/'+s.slug} key={s.slug}><span>HƯỚNG DẪN TIẾP NHẬN</span><div><h2>{s.title}</h2><p>{s.summary}</p></div><span aria-hidden="true">→</span></Link>)}</div></section>
 <section className="content-section content-section--sand"><div className="container audience-content"><h2>Thông tin chung và ý kiến cho vụ việc cụ thể</h2><p>Các trang này giới thiệu tình huống, phạm vi hỗ trợ và thông tin cần chuẩn bị; không thay thế việc rà soát hợp đồng, chứng cứ và quy định áp dụng cho vụ việc cụ thể. Ngày cập nhật nội dung không phải là xác nhận mọi quy định pháp luật đã được kiểm chứng vào ngày đó.</p><Link href="/vi/lien-he" className="button button--dark">Trao đổi về vụ việc của doanh nghiệp →</Link></div></section></>;
}
