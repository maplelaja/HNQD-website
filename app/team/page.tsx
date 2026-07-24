import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "专业团队",
  description:
    "越南和义观达律师事务所由具有中越跨境、公司治理、劳动、并购、财税与企业经营经验的律师共同服务。",
};

const people = [
  {
    initials: "陈",
    name: "陈金林律师",
    role: "主任 · 高级合伙人",
    bio: "持中国、越南律师执业资质，可使用中文、越南语工作。自2019年起持续深耕越南市场，主要从事中越跨境投资、劳动与人力资源、商业秘密、建设工程及争议解决，是中文专业内容与在地服务的主要负责人。",
    portrait: "/images/chen-jinlin-portrait.webp",
    href: "/professionals/chen-jinlin",
  },
  {
    initials: "张",
    name: "张建立律师",
    role: "高级合伙人",
    bio: "持中国、越南律师执业资质，拥有二十余年中国律师执业经验及美国学习经历，重点处理跨境投资并购、境内外投融资、重组、治理和复杂商事争议。主要承担中国端交易结构与重大项目协同，不以常驻越南为定位。",
    href: "/professionals/zhang-jianli",
  },
  {
    initials: "刘",
    name: "刘锋律师",
    role: "跨境业务合伙人",
    bio: "跨境律师、前CFO/COO及PE/VC专业人士，同时具备美国注册会计师和中国税务师背景。其中国律师执业机构为上海瀛东律师事务所；在越南和义观达参与跨境业务、英文内容与越南语专业传播。",
    portrait: "/images/liufeng-portrait.webp",
    href: "/professionals/feng-liu",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="PROFESSIONAL TEAM"
        title="理解中国企业，也理解越南如何真正运行。"
        lead="中文服务与专业传播由长期在越南工作的陈金林律师重点负责；张建立律师主要提供中国端交易与复杂项目协同；刘锋律师侧重英文沟通、财务资本和企业经营视角。具体项目团队根据事项范围、所在法域与依法执业要求确定。"
      />
      <section className="content-section">
        <div className="container team-grid">
          {people.map((person) => (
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
