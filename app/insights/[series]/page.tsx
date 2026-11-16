import { pageMetadata } from "@/lib/seo";
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/PageHero';
import seriesData from '@/content/legal-series.json';

export async function generateMetadata({params}:{params:Promise<{series:string}>}):Promise<Metadata>{
 const {series}=await params;const item=seriesData.find(s=>s.id===series);
 return item?pageMetadata(`/insights/${series}`,{title:item.title+'法律连载',description:item.description}):{};
}
export default async function SeriesPage({params}:{params:Promise<{series:string}>}){
 const {series}=await params;const item=seriesData.find(s=>s.id===series);if(!item)notFound();
 return <><PageHero eyebrow="LEGAL SERIES" title={item.title} lead={item.description} meta={`${item.articles.length}篇 · 中文法律实务连载`}/><section className="content-section"><div className="container"><Link href="/insights">← 返回法律洞察</Link><div className="insight-list">{item.articles.map((a,index)=><Link className="insight-list__item" href={`/insights/${series}/${a.slug}`} key={a.slug}><span>{String(index+1).padStart(2,'0')}</span><div><h2>{a.title}</h2><p>{a.description}</p></div><span aria-hidden="true">↗</span></Link>)}</div></div></section></>;
}
