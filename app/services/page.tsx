import { consultationLink } from "@/lib/a7s-events";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { vietnamServices, vietnamServicePath } from "@/lib/vietnam-services";

export const metadata: Metadata = pageMetadata("/services", {
 alternates: { canonical: "/services", languages: { 'zh-CN': '/services', vi: '/vi/dich-vu' }, },
  title: "越南律师服务｜在越中国企业合同、用工与争议",
  description:
    "面向在越南的中国公司和中国企业家，协同中方律师与越南律师，提供投资设立、合同交易、劳动用工、数据合规、融资担保、退出及跨境争议法律服务。",
});

const services = [
  {
    code: "MARKET ENTRY",
    title: "市场进入",
    description:
      "围绕经营范围、主体、场地、许可、治理与跨境架构，为企业进入越南设计可执行的法律路径。",
    items: [
      "营业范围审查与设定",
      "人事、采购与组织安排",
      "经营场地审查与设定",
      "经营主体选定与设计",
      "境外架构、关联交易与利润汇回安排",
      "公司章程、治理与授权文件",
      "跨境并购尽调与交易流程",
      "ERC、IRC及专项许可证",
    ],
  },
  {
    code: "COMPLIANCE OPERATIONS",
    title: "合规经营",
    description:
      "把劳动、关联交易、供应链、数据与内部控制要求纳入企业在越南的日常经营。",
    items: [
      "跨境劳动、薪酬、社保与个税",
      "关联交易及公司治理",
      "进出口、海关及供应链",
      "跨境数据与个人信息",
      "反舞弊、反腐败、内部举报及跨境报告机制",
    ],
  },
  {
    code: "FINANCE & TAX",
    title: "财税与经营优化",
    description:
      "从法律与合规角度协调财务、税务及经营安排，支持企业识别风险并衔接适当的专业资源。",
    items: [
      "记账、审计及税务机构的选聘与协调",
      "财务报告、税务申报与代理流程审查协调",
      "财务、税务合规风险法律支持",
      "税务安排、税收优惠申请及材料协助",
    ],
  },
  {
    code: "CREDIT, FINANCING & IPO",
    title: "企业信贷与融资IPO",
    description:
      "就借贷、担保、其他融资路径、资本运作和证券市场法律程序提供审查、协调与支持。",
    items: [
      "在越企业境内外借贷、担保与融资文件",
      "中国金融机构向在越企业提供信贷的跨境安排",
      "其他融资路径、资本运作与信息披露",
      "越南证券市场参与、收购及融资",
      "IPO及上市相关法律程序",
    ],
  },
  {
    code: "OVERSEAS OPERATIONS INSURANCE",
    title: "企业境外经营保险",
    description:
      "就企业境外经营中的保险安排、相关合同文件及跨境衔接提供法律审查和协调支持。",
    items: [
      "企业境外经营保险安排的法律审查",
      "保险合同及配套文件审阅",
      "跨境保险事项协调",
      "保险争议的法律支持",
    ],
  },
  {
    code: "EXIT & DEREGISTRATION",
    title: "企业退出（含注销）",
    description:
      "为股权或企业出售、清算、税务清缴、注销和解散设计退出路径并协调执行。",
    items: [
      "股权或企业出售的法律尽调与交易结构设计",
      "清算、税务清缴与债权债务处理",
      "企业注销、解散及相关法律程序",
    ],
  },
  {
    code: "CROSS-BORDER DISPUTES",
    title: "跨境争议解决与维权",
    description:
      "就谈判、调解、仲裁、诉讼、证据保全、执行及跨境协同提供法律服务，并根据案件需要组织相关专业资源。",
    items: [
      "商务谈判与和解",
      "跨境债务追收与调解",
      "仲裁、诉讼与证据保全",
      "判决、裁决承认与执行",
      "跨境项目协同与资源组织",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema("/services", "在越南的中国企业法律服务", metadata.description || "", false)} />
      <PageHero
        eyebrow="PROFESSIONAL SERVICES"
        title="中国企业在越南经营，每个阶段都有法律支持。"
        lead="服务在越南的中国公司和中国企业家：围绕合同履行、用工管理、经营合规、投融资及争议处理，衔接中国总部决策与越南业务执行，并保留投资设立和退出阶段的支持。"
      />
      <section className="content-section content-section--sand">
        <div className="container service-detail-grid">
          {services.map((item, index) => (
            <article className="service-detail-card" id={`service-${index + 1}`} key={item.title}>
              <span>
                0{index + 1} / {item.code}
              </span>
              <h2 id={item.code === "COMPLIANCE OPERATIONS" ? "compliance-operations" : undefined}>{item.title}</h2>
              {item.code === 'CREDIT, FINANCING & IPO' && <p><Link href="/services/international-guarantees">国际工程保函：业务介绍与实务顾问 →</Link></p>}
              <p>{item.description}</p>
              <ul>
                {item.items.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
              {vietnamServices.filter((service) => service.stageCode === item.code).map((service) => (
                <p key={service.slug}><Link className="text-link" href={vietnamServicePath(service.slug)}>{service.title}：范围与接洽说明</Link></p>
              ))}
            </article>
          ))}
        </div>
      </section>
      <section className="content-section"><div className="container audience-content">
        <h2>在越南的中国企业可以就哪些问题联系律师？</h2>
        <p>合同履行或货款出现争议、员工管理和劳动内规需要落地、越南公司治理及授权需要调整、融资担保文件需要审查，或准备退出及注销时，都可以先说明问题、涉及主体、地点和关键期限，再确定具体服务范围。</p>
        <h2>中国总部与越南业务团队如何协同？</h2>
        <p>我们先明确总部和越南企业各自的目标、文件及责任，由中方律师与越南律师根据法律适用和执业条件协同。法律意见、财税专业工作和实际执行事项分别确定负责人及交付方式。</p>
        <h2>首次联系需要提供什么？</h2>
        <p>先提供公司名称、所在城市、业务类型、事项概况和关键时间节点。正式接收机密材料前，需完成利益冲突审查并确认接收方式及服务范围。</p>
        <Link className="button button--dark" href="/contact" {...consultationLink('service', 'zh', 'content')}>联系在越南的企业法律服务团队 →</Link>
      </div></section>
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <p className="eyebrow eyebrow--light">SCOPE BEFORE SOLUTION</p>
            <h2>先确认商业目标、事实和边界。</h2>
          </div>
          <div>
            <p>
              每项服务均须根据具体事实、届时有效的越南法律及主管机关实践确定范围和交付方式。本所仅提供法律服务；证券、投资、保险或融资产品的选择和推介不属于本网站服务内容，也不构成个性化投资建议。
            </p>
            <Link className="button button--gold" href="/contact" {...consultationLink('service', 'zh', 'closing')}>
              联系项目团队 <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
