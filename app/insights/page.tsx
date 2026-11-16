import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = pageMetadata("/insights", {
 alternates: { canonical: "/insights", languages: { 'zh-CN': '/insights', vi: '/vi/goc-nhin' }, },
  title: "越南法律与企业决策洞察",
  description:
    "面向中国企业董事长、总经理、CFO与法务的越南投资、公司治理、交易、数据合规与经营决策内容。",
});

const items = [
  {tag: "法律连载 · 证券与融资",title: "越南证券与资本市场",excerpt: "银行信贷、跨境融资、公司债券、IPO、并购与资本战略的系统实务连载。",href: "/insights/vietnam-securities"},
  {tag: "法律连载 · 税法实务",title: "越南税法",excerpt: "从企业设立、税种判断与跨境交易，到税务管理、申报证据与争议解决。",href: "/insights/vietnam-tax"},
  {
    tag: "优先上线 · 越南数据法系列",
    title: "越南数据法与个人信息保护：企业合规系列导读",
    excerpt: "围绕数据角色、跨境传输、员工与客户数据、供应商审查、事件响应及AI使用建立持续更新的知识体系。",
    href: "/insights/vietnam-data-compliance",
  },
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
    tag: "市场进入 · 设立实务",
    title: "在越设立外资企业：先把资料、项目和许可顺序放进同一张清单",
    excerpt: "让投资者资料、项目方案、场地、行业许可、资金与治理安排从一开始就相互对应。",
    href: "/insights/vietnam-foreign-investment-establishment",
  },
  {
    tag: "合规经营 · 人员派驻",
    title: "在越南派驻中国员工：工作许可、豁免程序、签证与居留如何同步安排",
    excerpt: "先判断岗位和资格，再将许可路径、劳动关系、签证居留与持续维护放进同一条时间线。",
    href: "/insights/vietnam-foreign-employee-permit-residency",
  },
  {
    tag: "合规经营 · 劳动管理",
    title: "越南劳动内规：为什么中文版员工手册不能替代可执行的本地内规",
    excerpt: "把制度内容、程序、版本控制、员工告知和纪律证据链一起设计。",
    href: "/insights/vietnam-internal-labor-regulations",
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
