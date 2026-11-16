import Link from 'next/link';
import { guide, guideArticle, guidePath } from '@/lib/vietnamese-guide';

export function VietnameseGuideTeaser() {
  return <section className="content-section content-section--sand"><div className="container audience-content">
    <p className="eyebrow">CẨM NANG TRUNG QUỐC · DÀNH CHO BẠN VIỆT</p>
    <h2>Hiểu rõ hơn trước khi đến Trung Quốc và làm việc với đối tác Trung Quốc.</h2>
    <p>26 bài hướng dẫn về nhập cảnh, công việc, giao thương, đầu tư, đời sống và gia đình. Mỗi bài nêu việc cần kiểm tra, tài liệu nên chuẩn bị và nguồn chính thức để đối chiếu.</p>
    <ul>{['09','10','26'].map(id => { const a=guideArticle(id)!; return <li key={id}><Link href={guidePath(a.slug)}>{a.title}</Link></li>; })}</ul>
    <Link className="button button--dark" href={guide.basePath}>Xem toàn bộ cẩm nang Trung Quốc →</Link>
  </div></section>;
}

export function VietnameseServiceReading({slug}:{slug:string}) {
  const articles=guide.articles.filter(a=>a.services.includes(slug));
  if(!articles.length)return null;
  return <section><h2>Đọc thêm trước khi trao đổi với luật sư</h2><ul>{articles.map(a=><li key={a.id}><Link href={guidePath(a.slug)}>{a.title}</Link></li>)}</ul><Link className="text-link" href={guide.basePath}>Toàn bộ cẩm nang dành cho người Việt →</Link></section>;
}
