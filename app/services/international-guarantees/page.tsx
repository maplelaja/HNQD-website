import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';

const url = 'https://vietnamlawyers.ai/services/international-guarantees';
const questions = [
  ['哪些项目适合咨询？', '在越南及其他海外市场参与工程投标、承包建设、设备供应，涉及投标、履约、预付款或质量保修保函的企业，可以就项目要求与开函准备进行咨询。'],
  ['首次沟通需要哪些材料？', '建议准备招标文件或基础合同、业主要求的保函格式、申请主体资料、项目所在地及关键时间节点。团队据此识别文本、流程和跨境协调事项。请通过正式沟通渠道提交敏感文件。'],
  ['律所是否直接开立保函？', '律所提供法律审查与项目协调，谭海东提供保函实务及融资咨询支持。保函由具体承接银行或其他适格机构独立审核和开立，不承诺审批结果、开函时效或融资成功。'],
  ['法律服务与保函实务如何配合？', '法律团队关注基础合同、保函文本、索赔条件、适用规则与争议条款；保函实务顾问协助梳理申请材料及机构沟通。具体服务范围与分工在项目委托中确定。'],
];

export const metadata: Metadata = pageMetadata("/services/international-guarantees", {
  title: '国际工程保函｜投标、履约、预付款与质量保修',
  description: '面向赴越及出海工程企业，提供国际工程保函文本审查、申请准备与跨境协调。谭海东保函实务经验与律所法律服务协同。',
  alternates: { canonical: url },
  openGraph: { title: '国际工程保函', description: '法律审查与保函实务协同，支持企业海外工程项目。', url, images: ['/images/tan-haidong-meeting.jpg'] },
});

export default function GuaranteesPage() {
  return <>
    <JsonLd data={[
      { '@context':'https://schema.org', '@type':'Service', '@id':url+'#service', name:'国际工程保函法律与实务支持', url, serviceType:'工程保函文本审查与项目协调', provider:{'@id':'https://vietnamlawyers.ai/#organization'}, areaServed:'Vietnam' },
      { '@context':'https://schema.org', '@type':'Person', '@id':url+'#tan-haidong', name:'谭海东', jobTitle:'资深保函专家｜融资高级顾问', image:'https://vietnamlawyers.ai/images/tan-haidong.jpg', description:'具有银行与融资担保机构从业经验，重点从事工程保函业务。' },
      { '@context':'https://schema.org', '@type':'FAQPage', mainEntity:questions.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}})) },
      { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[['首页','/'],['专业服务','/services'],['国际工程保函','/services/international-guarantees']].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:'https://vietnamlawyers.ai'+path})) },
    ]} />
    <PageHero eyebrow="INTERNATIONAL PROJECT GUARANTEES" title="国际工程保函" lead="把保函实务与法律审查放在同一项目框架中，支持中国企业赴越及海外工程项目的投标、履约和交付。" />
    <section className="content-section"><div className="container">
      <p><Link href="/services">专业服务</Link> / 企业信贷与融资IPO / 国际工程保函</p>
      <h2>围绕工程项目的四类保函需求</h2>
      <div className="proof-grid">{[['投标保函','梳理招标要求、投标主体与保函格式，衔接投标时间节点。'],['履约保函','结合基础合同审查履约义务、索赔条件、有效期及解除安排。'],['预付款保函','关注预付款支付、扣回机制与保函金额递减安排的衔接。'],['质量保修保函','关注验收、缺陷责任与保修期限，梳理保函释放条件。']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
    </div></section>
    <section className="content-section content-section--sand"><div className="container content-grid">
      <div><SiteImage src="/images/tan-haidong.jpg" alt="谭海东工作照" style={{width:'100%',height:'auto'}} loading="lazy" /><h2>谭海东</h2><p>资深保函专家｜融资高级顾问</p></div>
      <div className="content-grid__body"><h2>银行与融资担保的双重实务视角</h2><p>谭海东深耕金融行业三十余年，具有银行和融资担保机构从业经历，近七年主要从事工程保函业务，涉及投标、履约、预付款及质量保修等场景。</p><p>在国际项目中，重点协助企业梳理开函需求、准备材料、协调机构沟通，并关注国别风险、转开结构、适用规则与语言文本的衔接。</p><p>保函实务咨询与律所法律服务按项目协同；具体承接主体及职责以正式约定为准。</p><SiteImage src="/images/tan-haidong-meeting.jpg" alt="谭海东参与业务交流" loading="lazy" style={{width:'100%',height:'auto'}} /></div>
    </div></section>
    <section className="content-section"><div className="container content-grid"><div><h2>从需求到项目执行</h2></div><div className="content-grid__body"><ol><li>确认项目、申请主体、受益人要求和关键节点。</li><li>审阅基础合同与保函格式，列明待澄清条款。</li><li>梳理申请材料，协调承接机构评估与沟通。</li><li>跟进文本确认、交付、变更及到期管理。</li></ol><h2>常见问题</h2>{questions.map(([q,a])=><section key={q}><h3>{q}</h3><p>{a}</p></section>)}<h2>相关专业内容</h2><p><Link href="/insights/vietnam-securities">越南证券与资本市场法律连载</Link> · <Link href="/insights/vietnam-tax">越南税法连载</Link> · <Link href="/professionals/feng-liu">刘锋律师｜高级合伙人</Link></p><Link className="button button--dark" href="/contact">咨询国际工程保函事项 →</Link></div></div></section>
  </>;
}
