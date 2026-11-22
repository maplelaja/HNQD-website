import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import { practicalGuides, practicalGuidePath } from '@/lib/practical-guides';

export const metadata = pageMetadata('/resources', { title: '越南企业实务清单：用工资料与合同争议准备', description: '面向在越南经营的中国企业，提供用工资料、劳动内规及合同争议证据准备清单，并连接税法、证券知识库与相关法律服务。' });
export default function ResourcesPage() {
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: '越南企业实务清单', url: `${SITE_ORIGIN}/resources`, inLanguage: 'zh-CN', mainEntity: { '@type': 'ItemList', itemListElement: practicalGuides.map((guide, index) => ({ '@type': 'ListItem', position: index + 1, name: guide.title, url: `${SITE_ORIGIN}${practicalGuidePath(guide.slug)}` })) } }} />
    <PageHero eyebrow="企业实务 · 资料准备" title="把问题整理清楚，再决定下一步" lead="从人员、文件和真实交易出发，把散落的信息整理成可以讨论的事实。清单帮助团队准备，不替代对具体事项的专业判断。" />
    <section className="content-section"><div className="container audience-content">
      <nav aria-label="面包屑"><Link href="/">首页</Link> / <Link href="/insights">法律洞察</Link> / <span aria-current="page">实务清单</span></nav>
      <h2>按当前任务选择清单</h2>
      {practicalGuides.map(guide => <section key={guide.slug}><h3><Link href={practicalGuidePath(guide.slug)}>{guide.title} →</Link></h3><p>{guide.description}</p><p>{guide.audience}</p></section>)}
      <h2>如何使用</h2>
      <ol><li>先确定涉及的公司、地点、期间、人员与业务安排，避免将不同事项混在同一份材料中。</li><li>按清单建立资料索引，记录原件位置、文件版本、负责人、已知事实与待确认问题。</li><li>首次咨询只说明概况，完成利益冲突核对并确认接收方式后，再提供机密资料。</li></ol>
      <p>本页更新于2026年11月22日。各清单说明其适用范围和参考来源；清单完成不代表已经通过行政审批、完成合规审查或能够取得特定争议结果。</p>
      <h2>继续查阅法律知识库</h2>
      <ul><li><Link href="/insights/vietnam-tax">越南税法：按交易、税种与工作任务阅读</Link></li><li><Link href="/insights/vietnam-securities">越南证券与资本市场：融资、交易与争议</Link></li><li><Link href="/contact">查看联系方式与首次接洽流程</Link></li></ul>
    </div></section>
  </>;
}
