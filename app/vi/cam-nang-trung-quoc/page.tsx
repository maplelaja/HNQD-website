import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import { guide, guidePath } from '@/lib/vietnamese-guide';

const description='Cẩm nang dành cho người Việt đến Trung Quốc: nhập cảnh, làm việc, giao thương, đầu tư, du lịch, học tập và gia đình. 26 bài hướng dẫn có nguồn chính thức.';
export const metadata=pageMetadata(guide.basePath,{title:{absolute:'Cẩm nang Trung Quốc cho người Việt: đời sống và kinh doanh | HNQD'},description});

export default function GuideIndex() {
 const intro=guide.articles[0];
 return <>
  <JsonLd data={[
   {'@context':'https://schema.org','@type':'CollectionPage','@id':`${SITE_ORIGIN}${guide.basePath}#collection`,url:`${SITE_ORIGIN}${guide.basePath}`,name:guide.title,description,inLanguage:'vi',publisher:{'@id':`${SITE_ORIGIN}/#organization`},mainEntity:{'@type':'ItemList',numberOfItems:27,itemListElement:guide.articles.map((a,i)=>({'@type':'ListItem',position:i+1,url:`${SITE_ORIGIN}${guidePath(a.slug)}`,name:a.title}))}},
   {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Khách hàng Việt Nam',item:`${SITE_ORIGIN}/vi`},{'@type':'ListItem',position:2,name:'Góc nhìn',item:`${SITE_ORIGIN}/vi/goc-nhin`},{'@type':'ListItem',position:3,name:'Cẩm nang Trung Quốc',item:`${SITE_ORIGIN}${guide.basePath}`}]}
  ]}/>
  <PageHero eyebrow="CẨM NANG TRUNG QUỐC CHO NGƯỜI VIỆT" title={guide.title} lead="Từ chuyến đi đầu tiên đến một công việc mới, một mái nhà hay một thương vụ: hiểu rõ giấy tờ, quyền lợi và những điều cần kiểm tra để bước đi vững vàng hơn."/>
  <div className="container guide-index">
   <nav className="guide-breadcrumb" aria-label="Đường dẫn"><Link href="/vi">Khách hàng Việt Nam</Link><span aria-hidden="true"> / </span><Link href="/vi/goc-nhin">Góc nhìn</Link><span aria-hidden="true"> / </span><span>Cẩm nang Trung Quốc</span></nav>
   <div className="guide-introduction"><div><p className="eyebrow">LỜI MỞ ĐẦU + 26 BÀI · 7 CHỦ ĐỀ</p><h2>Chọn vấn đề bạn đang quan tâm</h2><p>Dành cho cá nhân, doanh nhân và doanh nghiệp Việt Nam có hoạt động liên quan đến Trung Quốc đại lục. Các trường hợp về Hồng Kông, Ma Cao, Đài Loan và giấy tờ biên giới cần được kiểm tra riêng.</p><p>Đăng ngày <time dateTime={guide.publishedOn}>16/11/2026</time> · Mốc đối chiếu tài liệu: 16/11/2026. Nguồn và giới hạn áp dụng được ghi trong từng bài.</p><Link className="text-link" href={guidePath(intro.slug)}>Đọc lời mở đầu và cách dùng cẩm nang →</Link></div><nav className="guide-topic-nav" aria-label="Chủ đề cẩm nang"><ul>{guide.topics.map((t,i)=><li key={t.id}><a href={`#${t.id}`}><span>0{i+1}</span>{t.title}</a></li>)}</ul></nav></div>
   <section className="guide-business-start"><h2>Đang giao dịch hoặc có tranh chấp với công ty Trung Quốc?</h2><p>Bắt đầu từ <Link href={guidePath(guide.articles[9].slug)}>thẩm tra đối tác</Link>, <Link href={guidePath(guide.articles[10].slug)}>hợp đồng</Link>, <Link href={guidePath(guide.articles[11].slug)}>kiểm tra chuyển tiền</Link> hoặc <Link href={guidePath(guide.articles[26].slug)}>chuẩn bị hồ sơ tranh chấp</Link>. Khi cần hỗ trợ cho vụ việc cụ thể, xem <Link href="/vi/dich-vu">phạm vi dịch vụ tại Trung Quốc</Link>.</p></section>
   {guide.topics.map((topic,i)=><section className="guide-topic" id={topic.id} key={topic.id}><div className="guide-topic-heading"><p className="eyebrow">CHỦ ĐỀ 0{i+1}</p><h2>{topic.title}</h2><p>{topic.description}</p></div><ol className="guide-cards" start={topic.from}>{guide.articles.filter(a=>a.topic===topic.id).map(a=><li key={a.id}><article><p className="guide-card-meta">Bài {a.id} · Khoảng {a.readingMinutes} phút đọc</p><h3><Link href={guidePath(a.slug)}>{a.title}<span aria-hidden="true"> ↗</span></Link></h3><p>{a.description}</p></article></li>)}</ol></section>)}
   <aside className="guide-contact"><h2>Trao đổi bằng tiếng Việt về nhu cầu của bạn</h2><p>Luật sư Phong / Franc Liu là đầu mối tiếp nhận bằng tiếng Việt. Công việc tại Trung Quốc được xác định theo địa phương, chuyên môn, điều kiện hành nghề và thỏa thuận với luật sư thực hiện. Lần liên hệ đầu chỉ cần mô tả ngắn; chưa gửi tài liệu mật.</p><Link className="button button--dark" href="/vi/lien-he">Liên hệ Luật sư Phong →</Link><p>Thông tin trong cẩm nang không thay thế ý kiến pháp lý cho một trường hợp cụ thể. Thủ tục và chính sách có thể thay đổi; hãy đối chiếu nguồn chính thức trước khi thực hiện.</p></aside>
  </div>
 </>;
}
