import { notFound } from 'next/navigation';
import { WorkPermitPage } from '@/components/WorkPermitGuide';
import { pageMetadata } from '@/lib/seo';
import { workPermitGuide, workPermitPath } from '@/lib/work-permit-guide';
export function generateStaticParams() { return workPermitGuide.chapters.map(c=>({slug:c.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const chapter=workPermitGuide.chapters.find(c=>c.slug===slug); return chapter ? pageMetadata(workPermitPath(slug), {title: chapter.title+' | HNQD', description: chapter.title+'. Chuyên đề thị thực và giấy phép lao động Trung Quốc cho công dân Việt Nam, tài liệu ngày 19/11/2026.', openGraph:{type:'article',publishedTime:workPermitGuide.published,modifiedTime:workPermitGuide.published}}) : {}; }
export default async function Page({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; if(!workPermitGuide.chapters.some(c=>c.slug===slug)) notFound(); return <WorkPermitPage slug={slug}/>; }
