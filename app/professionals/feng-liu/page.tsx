import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "刘锋律师｜英文法律服务、财务资本与企业经营",
  description:
    "刘锋（Feng Liu，英文著作署名Franc Liu）是越南和义观达高级合伙人及英文法律服务负责人，拥有十五年制造业与高科技企业CFO/COO经验。",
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
      name: "Feng Liu",
      alternateName: ["刘锋", "Franc Liu"],
      jobTitle: "Senior Partner and Head of English Legal Services",
      description:
        "Senior partner and head of English legal services with 15 years of CFO/COO experience in manufacturing and high-technology enterprises, focusing on cross-border finance, tax, operations and AI governance.",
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
          <div className="profile-monogram" aria-hidden="true">刘</div>
          <div>
            <p className="eyebrow eyebrow--light">FENG LIU · 刘锋 · FRANC LIU</p>
            <h1>
              <span>SENIOR PARTNER · CROSS-BORDER LAWYER · FORMER CFO/COO</span>
              懂经营、财务与资本的越南跨境律师
            </h1>
            <p className="profile-hero__lead">
              以跨境法律、财务资本与企业经营经验，协助企业管理层处理越南投资、交易、治理、财税协同与AI问题。
            </p>
            <div className="profile-stats">
              <div>
                <strong>15年</strong>
                <span>CFO/COO经历</span>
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
              刘锋律师的职业路径横跨PE/VC、企业CFO/COO、法律、财务税务与AI。这使他能够从董事会和经营者的角度理解项目，而不是把企业问题压缩成单一法条。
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
              刘锋律师毕业于北京大学，并取得美国南加州大学MBA学位；具有美国注册会计师及中国税务师背景。其英文著作以
              Franc Liu署名，《法币改革与美国白银政策：从历史的角度看中美货币政策的互动》在美国Amazon网站有售，是研究20世纪30年代中美货币政策互动的权威著作。
            </p>

            <h2>英文法律服务与企业经营经验</h2>
            <p>
              刘锋律师是越南和义观达律师事务所英文法律服务的负责人。此外，他担任制造业和高科技企业的CFO/COO长达15年，对企业从研发、供应链管理、生产制造到投融资的各个环节均非常熟悉。对跨境财税问题有着丰富的处理经验，擅长将财税法律问题与企业经营结合起来，设计结合客户实际情况的最优方案。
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
