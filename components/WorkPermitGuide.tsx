import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { SITE_ORIGIN } from '@/lib/seo';
import { workPermitGuide as guide, workPermitPath, workPermitSources } from '@/lib/work-permit-guide';
import shareImage from '@/lib/share-image.json';
import './work-permit-guide.css';

export function WorkPermitTeaser() {
  return <section className="content-section content-section--sand"><div className="container audience-content"><p className="eyebrow">CHUYÊN ĐỀ MỚI · 8 PHẦN</p><h2>Thị thực và giấy phép lao động Trung Quốc</h2><p>Dành cho công dân Việt Nam và doanh nghiệp tuyển dụng: phân loại A/B/C, hồ sơ, trình tự, Apostille, thời hạn và rủi ro. Tài liệu gốc cập nhật ngày 19/11/2026.</p><Link className="button button--dark" href={guide.basePath}>Đọc hướng dẫn theo từng phần</Link></div></section>;
}

export function WorkPermitPage({ slug }: { slug?: string }) {
  const chapter = guide.chapters.find(c => c.slug === slug);
  const path = chapter ? workPermitPath(chapter.slug) : guide.basePath;
  const title = chapter?.title || guide.title;
  const index = chapter ? guide.chapters.indexOf(chapter) : -1;
  return <>
    <JsonLd data={[
      { '@context':'https://schema.org', '@type': chapter ? 'Article' : 'CollectionPage', '@id': SITE_ORIGIN+path+'#content', url: SITE_ORIGIN+path, headline: title, name: title, inLanguage: 'vi', datePublished: guide.published, dateModified: guide.published, image: SITE_ORIGIN+shareImage.url, ...(chapter ? { author: { '@type':'Organization', name:'HNQD Việt Nam', url:SITE_ORIGIN+'/vi/gioi-thieu' }, mainEntityOfPage: SITE_ORIGIN+path } : {}), publisher: { '@type':'Organization', '@id':SITE_ORIGIN+'/#organization', name:'HNQD Việt Nam' } },
      { '@context':'https://schema.org','@type':'BreadcrumbList', itemListElement: [{ '@type':'ListItem',position:1,name:'Trang chủ',item:SITE_ORIGIN+'/vi' },{ '@type':'ListItem',position:2,name:'Thị thực lao động Trung Quốc',item:SITE_ORIGIN+guide.basePath },...(chapter ? [{ '@type':'ListItem',position:3,name:chapter.title,item:SITE_ORIGIN+path }] : [])] },
    ]} />
    <PageHero eyebrow="CẨM NANG · LÀM VIỆC TẠI TRUNG QUỐC" title={title} lead={chapter ? guide.title : 'Lộ trình dành cho công dân Việt Nam và doanh nghiệp tuyển dụng, từ chuẩn bị hồ sơ đến nhập cảnh, cư trú và quản lý rủi ro.'} meta="Tài liệu gốc: 19/11/2026 · Đăng và hiệu đính trên website: 22/11/2026" />
    <article className="article-shell work-permit-guide">
      <div className="article-meta"><strong>HNQD Việt Nam</strong><p>Đơn vị xuất bản</p><nav aria-label="Mục lục chuyên đề"><Link href={guide.basePath}>Tổng quan chuyên đề</Link><ol>{guide.chapters.map(c => <li key={c.slug}><Link href={workPermitPath(c.slug)} aria-current={c.slug===slug ? 'page' : undefined}>{c.title}</Link></li>)}</ol></nav></div>
      <div className="article-body">
        <p className="source-note">Thông tin chung, không thay thế việc xác nhận hồ sơ cụ thể với cơ quan tiếp nhận. Các mốc xử lý dự kiến, yêu cầu của hệ thống và thực tiễn địa phương có thể khác nhau; không phải cam kết cấp phép.</p>
        {!chapter ? <>
          {guide.intro.map(p => <p key={p}>{p}</p>)}
          <h2>Chọn phần cần đọc</h2><ol>{guide.chapters.map(c => <li key={c.slug}><Link href={workPermitPath(c.slug)}>{c.title}</Link></li>)}</ol>
          <h2>Ghi chú hiệu đính ngày 22/11/2026</h2><p>Bản đăng website làm rõ ranh giới trên 90 ngày và không quá 90 ngày; công việc ngắn hạn trên 30 ngày; thời điểm xin gia hạn trước khi hết hạn; yêu cầu sức khỏe cho giấy tờ cư trú từ một năm trở lên. Nhận định về giới hạn tuổi theo thực tiễn địa phương đã được thu hẹp để tránh trình bày như quy tắc chung toàn quốc. Phụ lục đối chiếu bản trước được giữ riêng để tiện theo dõi.</p>
        </> : chapter.blocks.map((block, i) => block.type === 'heading' ? <h2 id={`section-${i}`} key={i}>{block.text}</h2> : block.type === 'paragraph' ? <p key={i}>{block.text}</p> : <div className="permit-table-scroll" role="region" aria-label={block.caption} tabIndex={0} key={i}><table><caption>{block.caption}</caption><thead><tr>{block.rows?.[0].map((cell,j)=><th scope="col" key={j}>{cell}</th>)}</tr></thead><tbody>{block.rows?.slice(1).map((row,j)=><tr key={j}>{row.map((cell,k)=><td key={k}>{cell}</td>)}</tr>)}</tbody></table></div>)}
        <section><h2>Nguồn chính thức để đối chiếu</h2><ul>{workPermitSources.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul><p>Các liên kết được đối chiếu ngày 22/11/2026 cho nội dung tương ứng; đây không phải xác nhận toàn bộ thực tiễn tiếp nhận ở mọi địa phương.</p></section>
        {chapter && <nav className="permit-pagination" aria-label="Đọc tiếp chuyên đề">{index > 0 && <Link href={workPermitPath(guide.chapters[index-1].slug)}>Phần trước: {guide.chapters[index-1].title}</Link>}{index < guide.chapters.length-1 && <Link href={workPermitPath(guide.chapters[index+1].slug)}>Phần tiếp: {guide.chapters[index+1].title}</Link>}</nav>}
        <p><Link href="/vi/cam-nang-trung-quoc">Cẩm nang Trung Quốc cho người Việt</Link> · <Link href="/vi/lien-he">Trao đổi về hồ sơ cụ thể</Link></p>
      </div>
    </article>
  </>;
}
