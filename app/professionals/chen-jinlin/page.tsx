import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/professionals/chen-jinlin", {
  title: "陈金林律师｜越南投资、劳动与争议解决",
  description:
    "陈金林律师是越南和义观达律师事务所主任、高级合伙人，具备中国律师资格并持有越南司法部颁发的在越南执业许可，可使用中文和越南语工作。",
  alternates: {
    canonical: "/professionals/chen-jinlin",
    languages: {
      "zh-CN": "/professionals/chen-jinlin",
      vi: "/vi/chuyen-gia/chen-jinlin",
    },
  },
});

const focusAreas = [
  ["越南投资与落地", "从准入、投资结构、设立和许可，到项目建设及持续经营，协助中国总部与越南执行团队形成同一套决策口径。"],
  ["劳动与人力资源", "处理劳动制度、招聘与解雇、外籍人员、工伤、集体关系及内部调查，关注程序、证据与经营连续性。"],
  ["商业秘密与内部治理", "围绕商业秘密体系、关键人员管理、内部不当行为及企业权益保护，建立预防、调查和争议应对路径。"],
  ["建设工程与争议解决", "处理建设项目合同、履约风险、商务谈判、仲裁及诉讼协同，并连接越南本地律师与专业机构。"],
];

export default function ChenJinlinPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/chen-jinlin/#person",
      name: "Jinlin Chen",
      alternateName: ["陈金林", "Chen Jinlin"],
      jobTitle: "Director and Senior Partner",
      description:
        "China–Vietnam cross-border lawyer focusing on Vietnam investment, employment, trade secrets, construction projects and dispute resolution.",
      image: "/images/chen-jinlin-portrait.webp",
      worksFor: {
        "@type": "LegalService",
        "@id": "/#organization",
        name: "越南和义观达律师事务所",
        alternateName: "Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam",
      },
      knowsLanguage: ["zh-CN", "vi"],
      knowsAbout: [
        "Vietnam foreign investment",
        "Vietnam employment law",
        "Trade secrets",
        "Construction projects",
        "Commercial arbitration",
      ],
    },
  };

  return (
    <>
      <JsonLd data={personSchema} />
      <section className="profile-hero">
        <div className="container profile-hero__grid">
          <SiteImage loading="eager" fetchPriority="high" src="/images/chen-jinlin-portrait.webp" alt="陈金林律师正式职业照" />
          <div>
            <p className="eyebrow eyebrow--light">JINLIN CHEN · 陈金林</p>
            <h1>
              <span>DIRECTOR · SENIOR PARTNER · VIETNAM-BASED</span>
              陈金林律师
            </h1>
            <p className="profile-hero__lead">
              长期在越南工作、能够直接使用中文和越南语沟通的中越跨境律师，重点服务中国企业在越南的投资落地、人员管理、经营合规与争议解决。
            </p>
            <div className="profile-stats">
              <div>
                <strong>2008</strong>
                <span>开始独立律师执业</span>
              </div>
              <div>
                <strong>2019</strong>
                <span>持续深耕越南市场</span>
              </div>
              <div>
                <strong>中 · 越</strong>
                <span>跨境执业与工作语言</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container content-grid">
          <div className="content-grid__aside">
            <p className="eyebrow">PROFESSIONAL PROFILE</p>
            <h2>从劳动者权益，到企业经营，再到跨境项目</h2>
          </div>
          <div className="content-grid__body">
            <p>
              陈金林律师担任越南和义观达律师事务所主任、高级合伙人。其职业实践起步于劳动者工资、工伤等权益保护，随后逐步延伸至企业劳动人事、经营管理、商业秘密及内部不当行为治理，并自2019年起持续投入越南法律与商业环境研究。
            </p>
            <p>
              这一职业路径使其能够同时理解员工权利、企业治理与跨境总部的管理要求。在越南项目中，他不仅解释规则，也重视主管机关程序、越文文件、证据链、本地沟通和实际执行顺序。
            </p>
            <blockquote className="quote-block">
              跨境法律服务的价值，不只是告诉客户规则是什么，更要让总部决策能够在越南被准确理解并真正执行。
            </blockquote>
            <h2>专业身份</h2>
            <ul>
              <li>越南和义观达律师事务所主任、高级合伙人；</li>
              <li>中国律师资格及越南司法部颁发的在越南执业许可；</li>
              <li>越中国际商事仲裁中心仲裁员；</li>
              <li>浙江省法学会社会法学研究会理事（本届任期至2026年12月）；</li>
              <li>入选宁波市商业秘密领域专家人才库；</li>
              <li>曾获聘为第六届宁波仲裁委员会仲裁员；</li>
              <li>曾获聘为最高人民检察院民事行政检察专家咨询网专家（2021—2023）；</li>
              <li>曾任浙江省律师协会劳动与社会保障专业委员会副主任（2020—2024）；</li>
              <li>曾任宁波市高层次人才法务专员（2020—2023）。</li>
            </ul>
            <p className="source-note">
              上述现任与曾任身份已按现有证书日期区分；如相关机构发布续任或更新信息，以最新证明为准。
            </p>
          </div>
        </div>
      </section>

      <section className="content-section content-section--sand">
        <div className="container section-heading">
          <div>
            <p className="eyebrow">SELECTED FOCUS</p>
            <h2>将越南规则转化为企业可以执行的工作方案</h2>
          </div>
        </div>
        <div className="container service-detail-grid">
          {focusAreas.map(([title, text], index) => (
            <article className="service-detail-card profile-focus-card" key={title}>
              <span>0{index + 1}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="container profile-activity">
          <figure>
            <SiteImage
              src="/images/chen-jinlin-training.webp"
              alt="陈金林律师为企业团队讲授越南劳动与经营法律专题"
            />
            <figcaption>企业培训现场 · 越南法律专题分享</figcaption>
          </figure>
          <div>
            <p className="eyebrow">RECENT PROFESSIONAL ACTIVITY</p>
            <h2>面向企业管理层的一线法律培训与交流</h2>
            <p>
              2026年，陈金林律师受邀面向企业人力资源、法务及越南业务团队开展越南法律专题培训，并在越南投资主题活动中分享企业落地与持续经营问题。相关活动体现其中文专业传播重点：从真实业务场景出发，解释越南规则、程序和管理责任。
            </p>
            <p>
              其长期服务对象涵盖制造、金融、保险及跨国企业。具体客户或项目名称仅在取得授权后公开。
            </p>
            <Link className="button button--dark" href="/contact">
              联系陈金林律师 <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="content-section"><div className="container"><Link href="/credentials">查看执业许可证信息与核对方式</Link></div></section>
    </>
  );
}
