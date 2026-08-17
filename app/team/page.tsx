import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "专业团队",
  description:
    "越南和义观达律师事务所由具有中越跨境、公司治理、劳动、并购、财税与企业经营经验的律师共同服务。",
};

const corePeople = [
  {
    initials: "陈",
    name: "陈金林律师",
    role: "主任 · 高级合伙人",
    bio: "具备中国律师资格，并持有越南司法部颁发的在越南执业许可，可使用中文、越南语工作。自2019年起持续深耕越南市场，主要从事中越跨境投资、劳动与人力资源、商业秘密、建设工程及争议解决，是中文专业内容与在地服务的主要负责人。",
    portrait: "/images/chen-jinlin-portrait.webp",
    href: "/professionals/chen-jinlin",
  },
  {
    initials: "张",
    name: "张建立律师",
    role: "高级合伙人",
    bio: "具有二十余年中国律师执业经验及美国学习经历，重点处理跨境投资并购、境内外投融资、重组、治理和复杂商事争议。主要承担中国端交易结构与重大项目协同，不以常驻越南为定位。",
    portrait: "/images/zhang-jianli-portrait.webp",
    href: "/professionals/zhang-jianli",
  },
  {
    initials: "刘",
    name: "刘锋律师",
    role: "高级合伙人 · 联席主任律师",
    bio: "具有技术、多年企业核心高管（CFO/COO）、Big Four审计、PE/VC及跨境法律背景，侧重英文客户、财务资本、交易、管理层决策和AI治理。",
    portrait: "/images/franc-liu-speaking.webp",
    href: "/professionals/feng-liu",
  },
];

const academicSupport = [
  {
    initials: "张",
    name: "张黄娥律师、法学博士",
    role: "越南法律与学术顾问",
    bio: "中正大学法学博士，现任河内国家大学所属法律大学讲师、硕士生导师。长期研究越南法律体系、民商法与投资法，为本地法律研究、司法实务理解、专业资源连接和人才培养提供支持。",
    href: "/professionals/zhang-huange",
  },
  {
    initials: "廖",
    name: "廖晓颖博士",
    role: "跨境法律研究顾问",
    bio: "华东政法大学法学博士，现任河内国家大学所属法律大学访问学者，兼具中国法与越南法研究背景，关注中越比较法、跨境法律服务及国际贸易与投资合规。",
    href: "/professionals/liao-xiaoying",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="PROFESSIONAL TEAM"
        title="理解中国企业，也理解越南如何真正运行。"
        lead="国际律师与越南本地法律专业人士共同协作。中文服务与专业传播由陈金林律师重点负责；张建立律师主要参与中国端交易与复杂项目协同；刘锋律师侧重英文客户、财务资本、企业经营和AI治理。具体项目团队根据事项范围、所在法域与依法执业要求确定。"
      />
      <section className="content-section">
        <div className="container team-grid">
          {corePeople.map((person) => (
            <article className="person-card" key={person.name}>
              {person.portrait ? (
                <img
                  className="person-card__portrait"
                  src={person.portrait}
                  alt={person.name}
                />
              ) : (
                <div className="person-card__mark" aria-hidden="true">
                  {person.initials}
                </div>
              )}
              <h2>{person.name}</h2>
              <p className="person-card__role">{person.role}</p>
              <p className="person-card__bio">{person.bio}</p>
              {person.href ? (
                <Link href={person.href}>
                  查看完整介绍 <span aria-hidden="true">↗</span>
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      <section className="content-section content-section--sand">
        <div className="container section-heading">
          <div>
            <p className="eyebrow">ACADEMIC SUPPORT</p>
            <h2>学术支持：以越南法与比较法研究增强项目判断</h2>
          </div>
          <p>
            学术支持用于深化规则研究、比较法分析和本地专业资源连接；具体法律服务仍根据项目范围、执业资格与正式委托安排提供。
          </p>
        </div>
        <div className="container team-grid team-grid--academic">
          {academicSupport.map((person) => (
            <article className="person-card person-card--academic" key={person.name}>
              <div className="person-card__mark" aria-hidden="true">
                {person.initials}
              </div>
              <h2>{person.name}</h2>
              <p className="person-card__role">{person.role}</p>
              <p className="person-card__bio">{person.bio}</p>
              <Link href={person.href}>
                查看学术介绍 <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <div className="container content-grid">
          <aside className="content-grid__aside">
            <p className="eyebrow">HOW WE WORK</p>
            <h2>一个项目团队，一套事实与风险口径。</h2>
          </aside>
          <div className="content-grid__body">
            <p>
              跨境项目最常见的问题不是“缺少一个答案”，而是中国总部、本地公司、律师、会计师、税务师和业务团队使用不同的事实版本。我们的第一步，是确定问题、主体、法域、时间点与交付边界。
            </p>
            <h2>项目协同原则</h2>
            <ul>
              <li>关键风险以中文解释，同时保留越南法依据和越文文件链条；</li>
              <li>法律规则、主管机关实践与团队经验判断分开表达；</li>
              <li>重大假设、地区差异和待确认问题及时升级；</li>
              <li>以文件、步骤、责任人和时间表作为交付标准；</li>
              <li>正式收案前完成利益冲突、服务范围与委托程序。</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
