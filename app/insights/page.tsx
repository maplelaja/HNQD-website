import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "越南法律与企业决策洞察",
  description:
    "面向中国企业董事长、总经理、CFO与法务的越南投资、公司治理、交易、数据合规与经营决策内容。",
};

const items = [
  {
    tag: "越南经营者案头书",
    title: "进入越南前，管理层应先回答的七个问题",
    excerpt: "建立商业目标、准入、地点、控制、资金、团队和退出之间的决策顺序。",
    href: "/insights/vietnam-market-entry-decision-sequence",
  },
  {
    tag: "越南数据法观察",
    title: "越南数据项目为什么必须从业务场景出发",
    excerpt: "从数据流、角色、目的、地点和生命周期识别责任与合规动作。",
    href: "/insights/vietnam-data-compliance",
  },
  {
    tag: "CFO看越南",
    title: "法律尽调与财税尽调如何进入同一张交易矩阵",
    excerpt: "把风险发现、估值影响、交易文件、交割条件和投后整改连接起来。",
    href: "/contact",
  },
  {
    tag: "公司治理",
    title: "为什么中国总部授权制度不能直接复制到越南",
    excerpt: "董事会、法定代表人、印章、账户、合同和内部审批需要形成可执行闭环。",
    href: "/contact",
  },
  {
    tag: "劳动与经营",
    title: "越南组织调整：管理层应如何拆分事实、程序与沟通",
    excerpt: "先定义组织目标，再处理合同、岗位、证据、时间表与员工沟通。",
    href: "/contact",
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="INSIGHTS"
        title="为企业决策而写的越南法律与经营洞察。"
        lead="内容以真实管理问题为起点，区分法律规则、主管机关实践与专业判断，并标示适用对象、日期和边界。"
      />
      <section className="content-section">
        <div className="container insight-list">
          {items.map((item) => (
            <Link className="insight-list__item" href={item.href} key={item.title}>
              <span>{item.tag}</span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.excerpt}</p>
              </div>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

