import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { SeriesBrowser } from '@/components/SeriesBrowser';
import { seriesTopics } from '@/lib/series-navigation';
import { legalSeries as seriesData } from '@/lib/legal-series';

export async function generateMetadata({params}:{params:Promise<{series:string}>}):Promise<Metadata>{
 const {series}=await params;const item=seriesData.find(s=>s.id===series);
 return item?pageMetadata(`/insights/${series}`,{title:item.title+'知识库与法律连载',description:item.description}):{};
}
export default async function SeriesPage({params}:{params:Promise<{series:string}>}){
 const {series}=await params;const item=seriesData.find(s=>s.id===series);if(!item)notFound();
 const topics=seriesTopics[series]||[];
 return <>
  <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:item.title,url:`${SITE_ORIGIN}/insights/${series}`,inLanguage:'zh-CN',dateModified:'2026-11-25',mainEntity:{'@type':'ItemList',numberOfItems:item.articles.length,itemListElement:item.articles.map((a,index)=>({'@type':'ListItem',position:index+1,name:a.title,url:`${SITE_ORIGIN}/insights/${series}/${a.slug}`}))}}}/>
  <PageHero eyebrow="法律知识库 · 按任务阅读" title={item.title} lead={item.description} meta={`${item.articles.length}篇 · 中文法律实务连载`}/>
  <section className="content-section"><div className="container">
   <Link href="/insights">← 返回法律洞察</Link>
   <div className="series-intro"><h2>先确定要解决的问题，再进入章节</h2><p>您可以按业务任务选读，也可以在完整目录中搜索标题与摘要。各篇保留原章节顺序、摘要和正文；目录中的主题分类只帮助定位，不代替对事实、法源版本及适用条件的核对。</p><p>目录更新：<time dateTime="2026-11-25">2026年11月25日</time>。各文的资料与法律核验时点以正文为准，目录更新不表示已对所有章节重新进行法律复核。</p><p><Link href="/resources">先用实务清单整理资料</Link> · <Link href="#series-directory">进入完整目录</Link></p></div>
   <div className="series-tasks">{topics.map(topic=>{const first=item.articles.find(a=>topic.slugs.includes(a.slug));return <section key={topic.id}><h3>{topic.title}</h3><p>{topic.description}</p>{first&&<Link prefetch={false} href={`/insights/${series}/${first.slug}`}>从《{first.title}》开始 →</Link>}</section>})}</div>
   <h2 id="series-directory" className="series-directory-title" tabIndex={-1}>完整目录与查找</h2>
   <SeriesBrowser series={series} articles={item.articles.map(({slug,title,description})=>({slug,title,description}))} topics={topics}/>
   <div className="series-intro"><h2>把阅读结果转成具体事项</h2><p>先记下涉及的交易主体、地点、日期、已有文件和希望解决的问题。首次联系只需说明概况；确认利益冲突及资料接收方式后，再提供机密或个人材料。</p><p><Link href="/services">查看相关法律服务</Link> · <Link href="/contact">联系陈金林、刘锋律师讨论事项</Link></p></div>
  </div></section>
 </>;
}
