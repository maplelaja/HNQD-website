const fs=require('fs');const path=require('path');
const root=path.resolve(__dirname,'../vietnamlawyers-site/.sites-checkout');
function edit(file,old,value){const p=path.join(root,file);let s=fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');if(!s.includes(old)){if(s.includes(value))return;throw Error('Missing text in '+file+': '+old.slice(0,60));}fs.writeFileSync(p,s.replace(old,value));}
function write(file,s){fs.writeFileSync(path.join(root,file),s);}

edit('app/page.tsx','title: "企业家的越南拓展顾问"','title: "在越南的中国企业法律顾问｜投资经营与争议解决"');
edit('app/page.tsx','越南和义观达律师事务所立足河内，作为企业家的越南拓展顾问，连接法律、交易、财税、治理与本地执行资源。','越南和义观达律师事务所立足河内，为在越南的中国公司和中国企业家提供投资、合同、劳动用工、合规、融资与争议解决法律支持，协同中越律师处理经营中的具体问题。');
edit('app/page.tsx','企业家的\n              <br />\n              <span>越南拓展顾问。</span>','在越南的中国企业\n              <br />\n              <span>身边的法律顾问。</span>');
edit('app/page.tsx','从一个真实机会开始，我们协助企业管理层识别越南市场机会、设计交易与落地路径，并协调法律、财税、治理和本地执行问题。','面向在越南经营的中国公司和中国企业家，我们协助处理投资设立、合同交易、劳动用工、合规经营、融资担保与争议解决。由理解中国企业的中方律师与越南律师协同，衔接企业决策与本地执行。');
edit('app/page.tsx','VIETNAM EXPANSION ADVISOR','LEGAL SUPPORT FOR CHINESE BUSINESSES IN VIETNAM');
edit('app/page.tsx','围绕企业在越南经营的七大法律服务','围绕中国企业在越南经营的七大法律服务');
edit('lib/site.ts','企业家的越南拓展顾问：立足越南、连接中国资源，以法律、财税、交易、治理与经营视角支持企业拓展越南业务。','立足河内，为在越南的中国公司和中国企业家提供投资经营、合同、劳动、合规、融资及争议解决法律支持。');
edit('app/services/page.tsx','title: "专业服务"','title: "在越中国企业法律服务｜合同、用工、合规与争议"');
edit('app/services/page.tsx','越南投资准入、公司设立、工业地产、并购交易、公司治理、劳动用工、数据合规、融资与争议解决服务。','面向在越南的中国公司和中国企业家，提供投资设立、合同交易、劳动用工、数据合规、融资担保、退出及跨境争议法律服务。');
edit('app/services/page.tsx','从进入越南到退出，每个阶段都围绕企业决策。','中国企业在越南经营，每个阶段都有法律支持。');
edit('app/services/page.tsx','我们不把服务割裂为互不相干的法条问题，而是把许可、治理、财税、合同、人员、数据与交易结果放在同一项目框架中。','服务在越南的中国公司和中国企业家：围绕合同履行、用工管理、经营合规、投融资及争议处理，衔接中国总部决策与越南业务执行，并保留投资设立和退出阶段的支持。');
edit('app/services/page.tsx','import Link from "next/link";','import Link from "next/link";\nimport { JsonLd } from "@/components/JsonLd";\nimport { serviceSchema } from "@/lib/seo";');
edit('app/services/page.tsx','    <>','    <>\n      <JsonLd data={serviceSchema("/services", "在越南的中国企业法律服务", metadata.description || "", false)} />');

edit('app/vi/page.tsx','import { site } from "@/lib/site";','import { site } from "@/lib/site";\nimport { chinaServices, chinaServiceBoundary } from "@/lib/china-services";');
edit('app/vi/page.tsx','HNQD Việt Nam | Dịch vụ pháp lý xuyên biên giới tại Việt Nam','Luật sư Trung Quốc cho doanh nghiệp Việt Nam | HNQD');
edit('app/vi/page.tsx','Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam là thành viên của WinGlobal Law Firm Alliance, hỗ trợ doanh nghiệp về đầu tư, giao dịch, quản trị và giải quyết tranh chấp tại Việt Nam.','Hỗ trợ doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc: tranh chấp với công ty Trung Quốc, công nợ, hợp đồng và thẩm tra đối tác. Trao đổi bằng tiếng Việt.');
edit('app/vi/page.tsx','CỐ VẤN MỞ RỘNG TẠI VIỆT NAM','DOANH NGHIỆP VIỆT NAM · LUẬT SƯ TRUNG QUỐC');
edit('app/vi/page.tsx','Cố vấn mở rộng tại Việt Nam cho doanh nhân.','Luật sư Trung Quốc cho doanh nghiệp và doanh nhân Việt Nam.');
edit('app/vi/page.tsx','Từ một cơ hội kinh doanh thực tế, chúng tôi hỗ trợ ban lãnh đạo nhận diện cơ hội, thiết kế lộ trình giao dịch và triển khai, đồng thời phối hợp pháp lý, tài chính, quản trị và thực thi tại Việt Nam.','Khi giao dịch với công ty Trung Quốc hoặc phát sinh tranh chấp về tiền hàng, đặt cọc, giao hàng hay chất lượng, chúng tôi hỗ trợ Quý khách làm rõ vấn đề, chuẩn bị thông tin và phối hợp luật sư có đủ điều kiện tại Trung Quốc. Quý khách có thể trao đổi ban đầu bằng tiếng Việt.');
edit('app/vi/page.tsx','Luật sư quốc tế và luật sư Việt Nam phối hợp phục vụ doanh nghiệp','Trao đổi tại Việt Nam, phối hợp luật sư tại Trung Quốc');
edit('app/vi/page.tsx','["Đầu tư", "Tiếp cận thị trường, cơ cấu đầu tư, giấy phép và triển khai dự án."],\n            ["Vận hành", "Lao động, hợp đồng, dữ liệu, kiểm soát nội bộ và tuân thủ."],\n            ["Giao dịch", "Thẩm định, M&A, tài chính, quản trị sau giao dịch."],\n            ["Tranh chấp", "Đàm phán, chứng cứ, trọng tài và phối hợp tố tụng tại Việt Nam."],','...chinaServices.map(item => [item.title, item.description]),');
edit('app/vi/page.tsx','              <p>{text}</p>','              <p>{text}</p>\n              <Link className="text-link" href={`/vi/dich-vu/${chinaServices[index].slug}`}>Tìm hiểu phạm vi hỗ trợ →</Link>');
edit('app/vi/page.tsx','    </div>\n  );','      <section className="content-section content-section--sand"><div className="container audience-content"><h2>Doanh nghiệp Việt Nam cần luật sư Trung Quốc khi nào?</h2><p>Khi cần kiểm tra đối tác trước khi chuyển tiền, rà soát hợp đồng tiếng Trung, giải quyết tranh chấp mua bán hoặc đánh giá khoản công nợ, Quý khách có thể bắt đầu bằng một bản mô tả ngắn về giao dịch và mục tiêu cần hỗ trợ.</p><h2>Ai thực hiện công việc tại Trung Quốc?</h2><p>{chinaServiceBoundary}</p><Link className="button button--dark" href="/vi/lien-he">Trao đổi bằng tiếng Việt với Luật sư Phong →</Link></div></section>\n    </div>\n  );');

edit('app/vi/gioi-thieu/page.tsx','Giới thiệu HNQD Việt Nam | Hiện diện địa phương và phối hợp xuyên biên giới','HNQD Việt Nam | Kết nối luật sư Trung Quốc cho khách hàng Việt Nam');
edit('app/vi/gioi-thieu/page.tsx','Hiện diện tại Việt Nam, hiểu doanh nghiệp xuyên biên giới và tổ chức công việc theo tiêu chuẩn quốc tế.','Hiện diện tại Việt Nam, phối hợp luật sư tại Trung Quốc.');
edit('app/vi/gioi-thieu/page.tsx','Đầu tư, giấy phép, vốn, thuế, lao động, dữ liệu, hợp đồng và chuỗi cung ứng thường xuất hiện cùng lúc. Vai trò của công ty luật là giúp ban lãnh đạo xác định thứ tự quyết định, trách nhiệm, tài liệu và lộ trình thực hiện.','HNQD Việt Nam hỗ trợ doanh nghiệp và doanh nhân Việt Nam cần dịch vụ pháp lý tại Trung Quốc: xác định vấn đề trong giao dịch, hợp đồng hoặc tranh chấp, trao đổi bằng tiếng Việt và phối hợp luật sư phù hợp với từng địa phương, chuyên môn.');
edit('app/vi/doi-ngu/page.tsx','Luật sư quốc tế và luật sư Việt Nam phối hợp về đầu tư, lao động, giao dịch, tranh chấp, tài chính và quản trị AI.','Tìm hiểu đội ngũ HNQD Việt Nam và cách phối hợp luật sư Trung Quốc để hỗ trợ doanh nghiệp Việt Nam về hợp đồng, giao dịch, công nợ và tranh chấp.');
edit('app/vi/doi-ngu/page.tsx','Nền tảng khác nhau, cùng chịu trách nhiệm về một phương án có thể thực hiện.','Đội ngũ hỗ trợ khách hàng Việt Nam kết nối luật sư Trung Quốc.');
edit('app/vi/lien-he/page.tsx','Liên hệ HNQD Việt Nam','Liên hệ luật sư về giao dịch và tranh chấp tại Trung Quốc | HNQD');
edit('app/vi/lien-he/page.tsx','Liên hệ Luật sư Phong qua email, điện thoại hoặc Zalo để trao đổi về dịch vụ pháp lý tại Việt Nam và phối hợp tại Trung Quốc.','Doanh nghiệp Việt Nam liên hệ Luật sư Phong bằng tiếng Việt qua email, điện thoại hoặc Zalo để trao đổi về hợp đồng, công nợ và tranh chấp với công ty Trung Quốc.');
edit('app/vi/lien-he/page.tsx','Trao đổi về nhu cầu pháp lý của doanh nghiệp tại Việt Nam và Trung Quốc qua email, điện thoại hoặc Zalo.','Doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc có thể trao đổi bằng tiếng Việt về hợp đồng, công nợ, hàng hóa hoặc tranh chấp với công ty Trung Quốc qua email, điện thoại hoặc Zalo.');
edit('app/vi/chuyen-gia/feng-liu/page.tsx','Kết nối pháp lý, tài chính, vốn và vận hành để hỗ trợ ban lãnh đạo ra quyết định tại Việt Nam và trong các giao dịch xuyên biên giới.','Hỗ trợ doanh nghiệp và doanh nhân Việt Nam làm rõ nhu cầu pháp lý khi giao dịch hoặc có tranh chấp với đối tác Trung Quốc; kết nối kinh nghiệm pháp lý, tài chính và vận hành để phối hợp nguồn lực phù hợp.');
edit('components/SiteFooter.tsx','Cố vấn mở rộng tại Việt Nam cho doanh nhân, kết nối pháp lý, giao dịch, tài chính, quản trị và triển khai tại chỗ.','Hỗ trợ doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc về hợp đồng, công nợ, thẩm tra đối tác và tranh chấp. Trao đổi bằng tiếng Việt, phối hợp theo từng vụ việc.');
edit('components/SiteFooter.tsx','企业家的越南拓展顾问：扎根越南、理解中国企业，以国际化视野处理法律、交易、财税、治理与经营问题。','扎根河内，为在越南的中国公司和中国企业家提供合同、用工、合规、投融资及争议解决法律支持。');
edit('components/SiteFooter.tsx','className="brand brand--light" href="/"','className="brand brand--light" href={isVietnamese ? "/vi" : "/"}');

write('app/vi/goc-nhin/page.tsx',`import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { chinaServices } from "@/lib/china-services";
export const metadata = pageMetadata("/vi/goc-nhin", { title: { absolute: "Giao dịch và tranh chấp với công ty Trung Quốc | HNQD" }, description: "Thông tin dành cho doanh nghiệp Việt Nam cần luật sư Trung Quốc: chuẩn bị hồ sơ tranh chấp, công nợ, hợp đồng và thẩm tra đối tác trước giao dịch." });
export default function VietnameseInsightsPage() {
 return <><PageHero eyebrow="GÓC NHÌN CHO DOANH NGHIỆP VIỆT NAM" title="Chuẩn bị tốt hơn khi giao dịch hoặc có tranh chấp với công ty Trung Quốc." lead="Bắt đầu từ vấn đề doanh nghiệp đang gặp: đối tác là ai, thỏa thuận gì, đã thực hiện đến đâu và cần bảo vệ quyền lợi nào. Các hướng dẫn dưới đây giúp chuẩn bị thông tin trước khi trao đổi với luật sư." />
 <section className="content-section"><div className="container insight-list">{chinaServices.map(s => <Link className="insight-list__item" href={'/vi/dich-vu/'+s.slug} key={s.slug}><span>HƯỚNG DẪN TIẾP NHẬN</span><div><h2>{s.title}</h2><p>{s.summary}</p></div><span aria-hidden="true">→</span></Link>)}</div></section>
 <section className="content-section content-section--sand"><div className="container audience-content"><h2>Thông tin chung và ý kiến cho vụ việc cụ thể</h2><p>Các trang này giới thiệu tình huống, phạm vi hỗ trợ và thông tin cần chuẩn bị; không thay thế việc rà soát hợp đồng, chứng cứ và quy định áp dụng cho vụ việc cụ thể. Ngày cập nhật nội dung không phải là xác nhận mọi quy định pháp luật đã được kiểm chứng vào ngày đó.</p><Link href="/vi/lien-he" className="button button--dark">Trao đổi về vụ việc của doanh nghiệp →</Link></div></section></>;
}
`);

// Normalize every existing static page's social metadata and true alternates.
function walk(dir){for(const d of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,d.name);if(d.isDirectory())walk(p);else if(d.name==='page.tsx'){let s=fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');if(!s.includes('export const metadata: Metadata = {'))continue;const route='/'+path.relative(path.join(root,'app'),path.dirname(p)).split(path.sep).join('/');s=s.replace(/export const metadata: Metadata = \{([\s\S]*?)\n\};/,(_,body)=>`export const metadata: Metadata = pageMetadata(${JSON.stringify(route)}, {${body}\n});`);s='import { pageMetadata } from "@/lib/seo";\n'+s;fs.writeFileSync(p,s);}}}walk(path.join(root,'app'));

for(const file of ['app/insights/[series]/page.tsx','app/insights/[series]/[slug]/page.tsx']){let s=fs.readFileSync(path.join(root,file),'utf8');s='import { pageMetadata } from "@/lib/seo";\n'+s;if(file.includes('[slug]'))s=s.replace("return a?{title:a.title,description:a.description,alternates:{canonical:\x60/insights/${series}/${slug}\x60},openGraph:{type:'article',title:a.title,description:a.description}}:{};","return a?pageMetadata(\x60/insights/${series}/${slug}\x60,{title:a.title,description:a.description,openGraph:{type:'article'}}):{};");else s=s.replace("return item?{title:item.title+'法律连载',description:item.description,alternates:{canonical:\x60/insights/${series}\x60}}:{};","return item?pageMetadata(\x60/insights/${series}\x60,{title:item.title+'法律连载',description:item.description}):{};");fs.writeFileSync(path.join(root,file),s);}

edit('app/layout.tsx','import type { Metadata } from "next";','import type { Metadata } from "next";\nimport { headers } from "next/headers";\nimport { LanguageContext } from "@/components/LanguageContext";');
edit('app/layout.tsx','export default function RootLayout','export default async function RootLayout');
edit('app/layout.tsx','  return (\n    <html lang="zh-CN">','  const language = (await headers()).get("x-site-language") === "vi" ? "vi" : "zh-CN";\n  return (\n    <html lang={language}>');
edit('app/layout.tsx','        <a className="skip-link" href="#main-content">\n          跳至主要内容\n        </a>','        <LanguageContext />');
// Remove irrelevant inherited Chinese keyword metadata from Vietnamese pages.
let layout=fs.readFileSync(path.join(root,'app/layout.tsx'),'utf8').replace(/    keywords: \[[\s\S]*?    \],\n/,'');write('app/layout.tsx',layout);
edit('worker/index.ts','    return handler.fetch(request, env, ctx);','    // Always derive locale from the URL, never from a caller-supplied header.\n    const localeHeaders = new Headers(request.headers);\n    localeHeaders.set("x-site-language", /^\\/vi(?:\\/|\\.rsc$|$)/.test(url.pathname) ? "vi" : "zh-CN");\n    return handler.fetch(new Request(request, { headers: localeHeaders }), env, ctx);');

edit('app/sitemap.ts','import seriesData from "@/content/legal-series.json";','import seriesData from "@/content/legal-series.json";\nimport { chinaServices } from "@/lib/china-services";');
edit('app/sitemap.ts','    "/vi/dich-vu",','    "/vi/dich-vu",\n    ...chinaServices.map(s => `/vi/dich-vu/${s.slug}`),');
edit('app/sitemap.ts','lastModified: new Date(','lastModified: new Date(route.startsWith("/vi") || route === "" || route === "/services" ? "2026-11-16" : ');

// Only layout changes directly supporting new content, accessible navigation and existing observed overflow.
fs.appendFileSync(path.join(root,'app/globals.css'),`\n/* Audience landing pages and readable language navigation. */
.audience-content { max-width: 960px; overflow-wrap: anywhere; }
.audience-content h2 { margin: 2rem 0 1rem; font-size: clamp(1.4rem, 1rem + 1vw, 2rem); }
.audience-content h3 { margin: 1.5rem 0 .5rem; font-size: 1.15rem; }
.audience-content ul,.audience-content ol { padding-left: 1.5rem; }
.audience-content li { margin: .6rem 0; }
.audience-content a:not(.button) { text-decoration: underline; text-underline-offset: .2em; }
.language-nav a { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; }
.personal-feature { overflow: clip; }
.contact-card { min-width: 0; }
.contact-list a,.contact-list strong { overflow-wrap: anywhere; }
@media (max-width: 480px) { .contact-card { padding: 24px; } .contact-list>div { grid-template-columns: minmax(0,72px) minmax(0,1fr); } }
`);
console.log('Audience content and metadata updated.');
