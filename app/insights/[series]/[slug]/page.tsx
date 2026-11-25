import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { articleAuthors, articlePublisher } from '@/lib/article-attribution';
import shareImage from '@/lib/share-image.json';
import { legalSeries as seriesData, articleNavigation, seriesEditedOn } from '@/lib/legal-series';
import './article.css';
type Params=Promise<{series:string;slug:string}>;
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {series,slug}=await params;const a=seriesData.find(s=>s.id===series)?.articles.find(a=>a.slug===slug);
 return a?pageMetadata(`/insights/${series}/${slug}`,{title:a.title,description:a.description,openGraph:{type:'article',publishedTime:'2026-11-10',modifiedTime:seriesEditedOn}}):{};
}
export default async function Article({params}:{params:Params}){
 const {series,slug}=await params;const collection=seriesData.find(s=>s.id===series);const index=collection?.articles.findIndex(a=>a.slug===slug)??-1;if(!collection||index<0)notFound();const article=collection.articles[index];
 const authors=articleAuthors(series),url=`${SITE_ORIGIN}/insights/${series}/${slug}`;
 const reading=articleNavigation(article.html);
 const imagePath=article.html.match(/<img\b[^>]*src="([^"]+)"/)?.[1]||shareImage.url;
 const schema={'@context':'https://schema.org','@type':'Article','@id':`${url}#article`,url,headline:article.title,description:article.description,inLanguage:'zh-CN',author:authors.map(a=>a.schema),publisher:articlePublisher(),image:new URL(imagePath,SITE_ORIGIN).href,datePublished:'2026-11-10',dateModified:seriesEditedOn,isPartOf:{'@type':'CreativeWorkSeries',name:collection.title,url:`${SITE_ORIGIN}/insights/${series}`},mainEntityOfPage:{'@type':'WebPage','@id':url}};
 return <section className="content-section"><article className="series-article">
  <JsonLd data={schema}/>
  <nav aria-label="面包屑"><Link href="/insights">法律洞察</Link> / <Link href={`/insights/${series}`}>{collection.title}</Link></nav>
  <p className="eyebrow">{collection.title} · 法律实务连载</p><h1>{article.title}</h1>
  <p className="series-original-title">原稿章节：{article.originalTitle}</p>
  <p className="series-attribution">作者：{authors.map((author,i)=><span key={author.path}>{i>0?'、':''}<Link href={author.path}>{author.name}</Link></span>)}<br/>
   发布单位：<Link href="/about">越南和义观达律师事务所</Link><br/>
   网站发布：<time dateTime="2026-11-10">2026年11月10日</time> · 页面更新：<time dateTime={seriesEditedOn}>2026年11月25日</time>
  </p>
  <p className="series-note">本文按原稿所载法源与时间口径呈现，供一般专业教育与企业管理参考。页面更新日期不等于法律核验日期；各章的法源与核验日期以正文为准，具体事项应结合交易事实及当期有效规则判断。</p>
  <p className="series-reader">适用读者：在越南经营或筹备投资的中国企业家及财务、法务团队。</p>
  {reading.sections.length > 1 && <details className="series-toc"><summary>本篇目录 · {reading.sections.length}个部分</summary><nav aria-label="本篇页内目录"><ol>{reading.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol></nav></details>}
  <div className="series-body" dangerouslySetInnerHTML={{__html:reading.html}}/>
  <nav className="series-pagination" aria-label="连载阅读导航">{index>0?<Link href={`/insights/${series}/${collection.articles[index-1].slug}`}>上一篇：{collection.articles[index-1].title}</Link>:null}<Link href={`/insights/${series}`}>返回专栏目录</Link>{index<collection.articles.length-1?<Link href={`/insights/${series}/${collection.articles[index+1].slug}`}>下一篇：{collection.articles[index+1].title}</Link>:null}</nav>
 </article></section>;
}
