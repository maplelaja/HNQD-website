import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "刘锋律师｜英文法律服务、财务资本与企业经营",
  description:
    "刘锋律师是越南和义观达高级合伙人、联席主任律师，具有技术、多年企业核心高管（CFO/COO）、Big Four审计、PE/VC和跨境法律背景。",
  alternates: {
    canonical: "/professionals/feng-liu",
    languages: {
      "zh-CN": "/professionals/feng-liu",
      vi: "/vi/chuyen-gia/feng-liu",
    },
  },
};

export default function FengLiuPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/feng-liu/#person",
      name: "刘锋",
      alternateName: ["Franc Liu"],
      jobTitle: "Senior Partner and Co-Managing Partner",
      description:
        "Senior partner with extensive experience in core corporate leadership roles, including CFO/COO positions, Big Four audit, private equity and cross-border law.",
      affiliation: {
        "@type": "LegalService",
        "@id": "/#organization",
        name: "越南和义观达律师事务所",
        alternateName: "HNQD Vietnam Law Firm",
      },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Peking University" },
        {
          "@type": "CollegeOrUniversity",
          name: "University of Southern California",
        },
      ],
      knowsAbout: [
        "Vietnam business",
        "Mergers and acquisitions",
        "Corporate finance",
        "CFO leadership",
        "Data and AI governance",
      ],
    },
  };

  return (
    <>
      <JsonLd data={personSchema} />
      <section className="profile-hero">
        <div className="container profile-hero__grid">
          <img src="/images/franc-liu-speaking.webp" alt="刘锋律师在中国企业出海主题活动上发言" />
          <div>
            <p className="eyebrow eyebrow--light">FRANC LIU · 刘锋</p>
            <h1>
              <span>SENIOR PARTNER · CO-MANAGING PARTNER</span>
              懂经营、财务与资本的越南跨境律师
            </h1>
            <p className="profile-hero__lead">
              以跨境法律、财务资本与企业经营经验，协助企业管理层处理越南投资、交易、治理、财税协同与AI问题。
            </p>
            <div className="profile-stats">
              <div>
                <strong>多年</strong>
                <span>企业核心高管（CFO/COO）经验</span>
              </div>
              <div>
                <strong>5年</strong>
                <span>PE/VC经历</span>
              </div>
              <div>
                <strong>中·越·美</strong>
                <span>法律、财税与国际教育视角</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container content-grid">
          <aside className="content-grid__aside">
            <p className="eyebrow">PROFESSIONAL PROFILE</p>
            <h2>从企业经营走向法律服务</h2>
          </aside>
          <div className="content-grid__body">
            <p>
              刘锋律师担任越南和义观达高级合伙人、联席主任律师。自2024年5月起，他主要常驻河内开展越南业务，同时保留与上海瀛东律师事务所（英文名：Shanghai Winglobal Law Firm）的中国法执业关系。他具有技术、多年企业核心高管（CFO/COO）、Big Four审计、PE/VC、跨境法律及AI实施背景。
            </p>
            <blockquote className="quote-block">
              “专业意见的终点，不是展示规则，而是帮助管理层作出更好的决定。”
            </blockquote>
            <h2>主要关注领域</h2>
            <ul>
              <li>越南投资、公司治理、授权与持续经营；</li>
              <li>股权架构、并购、融资、尽职调查与投后管理；</li>
              <li>跨境财税、现金流、内部控制与CFO领导力；</li>
              <li>越南数据合规、AI治理及专业服务工作流；</li>
              <li>董事会、管理层和财务团队的决策框架与培训。</li>
            </ul>

            <h2>教育、资格与著作</h2>
            <p>
              刘锋律师毕业于北京大学，并取得美国南加州大学MBA学位；为U.S. CPA（AICPA），并具有中国税务师背景。他持有越南司法部颁发的在越南执业许可。其英文货币政策权威著作体现了英文研究、跨学科分析及政策冲击研究能力。<a href="https://www.amazon.com/dp/3659394726" target="_blank" rel="noreferrer">查看Amazon图书页面</a>。
            </p>

            <h2>英文法律服务与企业经营经验</h2>
            <p>
              在律所中，他重点参与英文客户、财务资本、并购投资、董事会决策、数据与AI治理，以及需要法律、财务和运营共同判断的事项。具体法律服务由相应承接主体及适格专业人员依正式委托提供。
            </p>
          </div>
        </div>
      </section>

      <section className="content-section content-section--sand">
        <div className="container section-heading">
          <div>
            <p className="eyebrow">KNOWLEDGE THEMES</p>
            <h2>刘锋律师的四条内容主线</h2>
          </div>
        </div>
        <div className="container proof-grid">
          {[
            ["越南经营者案头书", "回答董事长、总经理、CFO与法务的越南决策问题。"],
            ["越南数据法观察", "以业务场景、责任链与更新日志构建数据合规知识中心。"],
            ["CFO看越南", "连接许可、税务、现金流、估值、治理与投后管理。"],
            ["AI与专业服务", "讨论AI在财务、税务和法律工作中的治理、验证与责任。"],
          ].map(([title, text], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="container" style={{ marginTop: 44 }}>
          <Link className="button button--dark" href="/insights">
            浏览专业洞察 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
