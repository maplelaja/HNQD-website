import Link from "next/link";
import { WorkPermitTeaser } from '@/components/WorkPermitGuide';
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { chinaServices } from "@/lib/china-services";
import { VietnameseGuideTeaser } from '@/components/VietnameseGuideLinks';
export const metadata = pageMetadata("/vi/goc-nhin", { title: { absolute: "Góc nhìn pháp lý Trung Quốc cho người Việt và doanh nghiệp | HNQD" }, description: "Cẩm nang Trung Quốc cho người Việt: nhập cảnh, làm việc, đời sống và giao thương; hướng dẫn chuẩn bị hợp đồng, thẩm tra đối tác và hồ sơ tranh chấp." });
export default function VietnameseInsightsPage() {
 return <><PageHero eyebrow="GÓC NHÌN · NGƯỜI VIỆT VÀ DOANH NGHIỆP VIỆT NAM" title="Hiểu rõ pháp lý khi đến Trung Quốc và giao dịch với doanh nghiệp Trung Quốc." lead="Tìm hướng dẫn cho chuyến đi, công việc và đời sống; hoặc bắt đầu từ vấn đề kinh doanh đang gặp: đối tác là ai, đã thỏa thuận gì và cần bảo vệ quyền lợi nào." />
 <WorkPermitTeaser />
 <VietnameseGuideTeaser />
 <section className="content-section"><div className="container insight-list">{chinaServices.map(s => <Link className="insight-list__item" href={'/vi/dich-vu/'+s.slug} key={s.slug}><span>HƯỚNG DẪN TIẾP NHẬN</span><div><h2>{s.title}</h2><p>{s.summary}</p></div><span aria-hidden="true">→</span></Link>)}</div></section>
 <section className="content-section content-section--sand"><div className="container audience-content"><h2>Thông tin chung và ý kiến cho vụ việc cụ thể</h2><p>Các trang này giới thiệu tình huống, phạm vi hỗ trợ và thông tin cần chuẩn bị; không thay thế việc rà soát hợp đồng, chứng cứ và quy định áp dụng cho vụ việc cụ thể. Ngày cập nhật nội dung không phải là xác nhận mọi quy định pháp luật đã được kiểm chứng vào ngày đó.</p><Link href="/vi/lien-he" className="button button--dark">Trao đổi về vụ việc của doanh nghiệp →</Link></div></section></>;
}
