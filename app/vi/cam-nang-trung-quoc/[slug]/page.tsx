import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import { guide, guidePath } from '@/lib/vietnamese-guide';
import { chinaServices } from '@/lib/china-services';
import { site } from '@/lib/site';
import { articleAuthors, articlePublisher } from '@/lib/article-attribution';
import shareImage from '@/lib/share-image.json';

const attributionUpdatedOn = '2026-11-25';
const displayDate = (date: string) => date.split('-').reverse().join('/');

type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props) {
 const {slug}=await params, a=guide.articles.find(a=>a.slug===slug);if(!a)return {};
 return pageMetadata(guidePath(slug),{title:{absolute:`${a.title} | HNQD`},description:a.description,openGraph:{type:'article',publishedTime:guide.publishedOn,modifiedTime:attributionUpdatedOn,section:guide.topics.find(t=>t.id===a.topic)?.title||guide.title}});
}

export default async function GuideArticle({params}:Props) {
 const {slug}=await params,index=guide.articles.findIndex(a=>a.slug===slug);if(index<0)notFound();
 const a=guide.articles[index],topic=guide.topics.find(t=>t.id===a.topic),url=`${SITE_ORIGIN}${guidePath(slug)}`;
 const authors=articleAuthors('vietnamese-guide',true),editedOn=attributionUpdatedOn;
 const crumbs=[{name:'Khách hàng Việt Nam',path:'/vi'},{name:'Cẩm nang Trung Quốc',path:guide.basePath},{name:a.title,path:guidePath(slug)}];
 return <section className="content-section"><div className="container guide-reading">
  <JsonLd data={[
   {'@context':'https://schema.org','@type':'Article','@id':`${url}#article`,url,headline:a.title,description:a.description,inLanguage:'vi',datePublished:guide.publishedOn,dateModified:editedOn,mainEntityOfPage:{'@type':'WebPage','@id':url},author:authors.map(a=>a.schema),publisher:articlePublisher(true),image:`${SITE_ORIGIN}${shareImage.url}`,isPartOf:{'@type':'CreativeWorkSeries',name:guide.title,url:`${SITE_ORIGIN}${guide.basePath}`},articleSection:topic?.title||guide.title,citation:a.citations,spatialCoverage:{'@type':'Place',name:'Trung Quốc đại lục'}},
   {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:`${SITE_ORIGIN}${c.path}`}))}
  ]}/>
  <nav className="guide-breadcrumb" aria-label="Đường dẫn"><Link href="/vi">Khách hàng Việt Nam</Link><span aria-hidden="true"> / </span><Link href={guide.basePath}>Cẩm nang Trung Quốc</Link>{topic&&<><span aria-hidden="true"> / </span><Link href={`${guide.basePath}#${topic.id}`}>{topic.title}</Link></>}</nav>
  <article className="guide-article">
   <header className="guide-article-header"><p className="eyebrow">{guide.title} · {a.id==='00'?'Lời mở đầu':`Bài ${a.id}`}</p><h1>{a.title}</h1><p className="guide-summary">{a.description}</p><p className="guide-byline">Tác giả: {authors.map((author,i)=><span key={author.path}>{i>0?' · ':''}<Link href={author.path}>{author.name}</Link></span>)}<br/>Đơn vị xuất bản: <Link href="/vi/gioi-thieu">{site.vietnameseName}</Link><br/>Đăng ngày <time dateTime={guide.publishedOn}>{displayDate(guide.publishedOn)}</time> · Cập nhật trang: <time dateTime={editedOn}>{displayDate(editedOn)}</time><br/>Mốc đối chiếu tài liệu: 16/11/2026 · Khoảng {a.readingMinutes} phút đọc</p><p className="guide-byline">Ngày cập nhật trang không thay thế mốc đối chiếu tài liệu pháp luật. Cần kiểm tra quy định áp dụng khi xử lý từng trường hợp cụ thể.</p></header>
   <div className="guide-article-layout"><nav className="guide-toc" aria-label="Mục lục bài viết"><p>Trong bài này</p><ol>{a.toc.map(t=><li key={t.id}><a href={`#${t.id}`}>{t.title}</a></li>)}</ol><Link href={guide.basePath}>← Toàn bộ 26 bài hướng dẫn</Link></nav><div><div className="guide-body" dangerouslySetInnerHTML={{__html:a.html}}/>
   <div className="guide-article-help"><h2>{a.services.length ? 'Hỗ trợ doanh nghiệp Việt Nam làm việc với đối tác Trung Quốc' : 'Phạm vi thông tin và nơi cần hỏi thêm'}</h2>{a.services.length ? <><p>Quý khách có thể trao đổi ban đầu bằng tiếng Việt với Luật sư Phong / Franc Liu về giao dịch hoặc tranh chấp của doanh nghiệp. Hãy nêu địa điểm, diễn biến chính, mục tiêu và thời hạn đã biết; chưa gửi hồ sơ mật trước khi thống nhất cách tiếp nhận.</p><ul>{a.services.map(slug=>{const s=chinaServices.find(s=>s.slug===slug)!;return <li key={slug}><Link href={`/vi/dich-vu/${slug}`}>{s.title}</Link></li>;})}</ul><Link className="button button--dark" href="/vi/lien-he">Trao đổi nhu cầu pháp lý của doanh nghiệp</Link></> : <><p>Bài viết cung cấp thông tin tham khảo cho nhu cầu cá nhân. Việc có bài hướng dẫn không có nghĩa công ty luật nhận mọi hồ sơ về thị thực, lao động, y tế, học tập hoặc gia đình. Yêu cầu thủ tục cần được đối chiếu với cơ quan có thẩm quyền và các nguồn chính thức nêu trong bài.</p><p>Nếu muốn hỏi về khả năng hỗ trợ pháp lý, chỉ gửi mô tả khái quát để xác định phạm vi; không gửi hộ chiếu hoặc hồ sơ mật trước khi có hướng dẫn tiếp nhận.</p><Link className="button button--dark" href="/vi/lien-he">Hỏi về phạm vi hỗ trợ trước khi gửi hồ sơ</Link><p>Doanh nghiệp có giao dịch với đối tác Trung Quốc có thể xem <Link href="/vi/dich-vu">các dịch vụ dành cho doanh nghiệp Việt Nam</Link>.</p></>}<p>Phạm vi công việc và luật sư thực hiện cần được xác định theo từng vụ việc; liên hệ ban đầu chưa tạo quan hệ luật sư–khách hàng.</p></div>
   <nav className="guide-pagination" aria-label="Đọc tiếp trong cẩm nang">{index>0&&<Link href={guidePath(guide.articles[index-1].slug)}><span>← Bài trước</span>{guide.articles[index-1].title}</Link>}<Link href={guide.basePath}>Mục lục cẩm nang</Link>{index<guide.articles.length-1&&<Link href={guidePath(guide.articles[index+1].slug)}><span>Bài tiếp theo →</span>{guide.articles[index+1].title}</Link>}</nav>
   </div></div>
  </article>
 </div></section>;
}
