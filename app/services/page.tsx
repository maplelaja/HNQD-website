import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "专业服务",
  description:
    "越南投资准入、公司设立、工业地产、并购交易、公司治理、劳动用工、数据合规、融资与争议解决服务。",
};

const services = [
  {
    code: "MARKET ENTRY",
    title: "投资进入与公司设立",
    description:
      "从商业目标和控制要求出发，设计投资路径、经营范围、许可、治理、资本金与授权体系。",
    items: [
      "行业准入与条件经营行业",
      "IRC与ERC",
      "章程、治理与授权",
      "资本金、账户与外汇",
      "前置审批与专项许可",
      "设立后持续合规清单",
    ],
  },
  {
    code: "DUE DILIGENCE",
    title: "尽职调查与工业地产",
    description:
      "围绕目标行业、合作方、公司、土地厂房及跨境争议执行前景开展风险调查与决策支持。",
    items: [
      "市场与政策环境调查",
      "公司并购尽调",
      "工业园区与厂房租购",
      "土地与建设条件",
      "合作方与项目可行性",
      "争议与执行可行性",
    ],
  },
  {
    code: "TRANSACTIONS",
    title: "并购、融资与交易",
    description:
      "把法律结构、财税影响、控制权、资金路径与交割条件纳入同一交易方案。",
    items: [
      "股权与资产并购",
      "交易架构与谈判",
      "交易文件与交割",
      "融资与跨境担保",
      "股东贷款与债务重组",
      "并购后整合与治理",
    ],
  },
  {
    code: "OPERATIONS",
    title: "持续经营与常年顾问",
    description:
      "帮助管理层把越南法律要求嵌入合同、用工、授权、供应链与日常运营。",
    items: [
      "公司治理与合同管理",
      "劳动用工与外籍员工",
      "裁员与组织重组",
      "经销、代工与特许经营",
      "反商业贿赂与舞弊调查",
      "管理层专项培训",
    ],
  },
  {
    code: "DATA & IP",
    title: "数据、网络安全与知识产权",
    description:
      "从业务场景识别数据流、责任主体和跨境链条，同时保护品牌、技术与商业秘密。",
    items: [
      "个人数据与数据分类",
      "跨境数据传输",
      "员工与消费者数据",
      "商标、专利与著作权",
      "商业秘密保护",
      "知识产权维权协同",
    ],
  },
  {
    code: "DISPUTES",
    title: "争议解决、债务追收与退出",
    description:
      "评估证据、管辖、执行与商业目标，选择谈判、仲裁、诉讼、重组或退出路径。",
    items: [
      "商务谈判与和解",
      "跨境债务追收",
      "越南诉讼与仲裁协调",
      "判决与裁决承认执行",
      "清算、撤资与终止",
      "危机响应与证据保全",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="PROFESSIONAL SERVICES"
        title="从进入越南到退出，每个阶段都围绕企业决策。"
        lead="我们不把服务割裂为互不相干的法条问题，而是把许可、治理、财税、合同、人员、数据与交易结果放在同一项目框架中。"
      />
      <section className="content-section content-section--sand">
        <div className="container service-detail-grid">
          {services.map((item, index) => (
            <article className="service-detail-card" key={item.title}>
              <span>
                0{index + 1} / {item.code}
              </span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <ul>
                {item.items.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <p className="eyebrow eyebrow--light">SCOPE BEFORE SOLUTION</p>
            <h2>先确认商业目标、事实和边界。</h2>
          </div>
          <div>
            <p>
              每项服务均须根据具体事实、届时有效的越南法律及主管机关实践确定范围和交付方式。
            </p>
            <Link className="button button--gold" href="/contact">
              联系项目团队 <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

