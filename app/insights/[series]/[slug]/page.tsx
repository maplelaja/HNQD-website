import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import seriesData from '@/content/legal-series.json';
import './article.css';
type Params=Promise<{series:string;slug:string}>;
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {series,slug}=await params;const a=seriesData.find(s=>s.id===series)?.articles.find(a=>a.slug===slug);
 return a?{title:a.title,description:a.description,alternates:{canonical:`/insights/${series}/${slug}`},openGraph:{type:'article',title:a.title,description:a.description}}:{};
}
export default async function Article({params}:{params:Params}){
 const {series,slug}=await params;const collection=seriesData.find(s=>s.id===series);const index=collection?.articles.findIndex(a=>a.slug===slug)??-1;if(!collection||index<0)notFound();const article=collection.articles[index];
 const schema={'@context':'https://schema.org','@type':'Article',headline:article.title,description:article.description,inLanguage:'zh-CN',isPartOf:{'@type':'CreativeWorkSeries',name:collection.title},mainEntityOfPage:`https://vietnamlawyers.ai/insights/${series}/${slug}`};
 return <section className="content-section"><article className="series-article"><nav aria-label="面包屑"><Link href="/insights">法律洞察</Link> / <Link href={`/insights/${series}`}>{collection.title}</Link></nav><p className="eyebrow">{collection.title} · 法律实务连载</p><h1>{article.title}</h1><p className="series-note">本文按原稿所载法源与时间口径呈现，供一般专业教育与企业管理参考；具体事项应结合交易事实及当期有效规则判断。</p><div className="series-body" dangerouslySetInnerHTML={{__html:article.html}}/><nav className="series-pagination" aria-label="连载阅读导航">{index>0?<Link href={`/insights/${series}/${collection.articles[index-1].slug}`}>上一篇：{collection.articles[index-1].title}</Link>:null}<Link href={`/insights/${series}`}>返回专栏目录</Link>{index<collection.articles.length-1?<Link href={`/insights/${series}/${collection.articles[index+1].slug}`}>下一篇：{collection.articles[index+1].title}</Link>:null}</nav><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></article></section>;
}
