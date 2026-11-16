import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/professionals/zhang-jianli", {
 alternates: { canonical: "/professionals/zhang-jianli",  },
  title: "张建立律师｜跨境并购、投融资与复杂商事项目",
  description:
    "张建立律师是越南和义观达高级合伙人，拥有二十余年中国律师执业经验，重点处理跨境投资并购、投融资、重组、治理与复杂商事争议。",
});

export default function ZhangJianliPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/zhang-jianli/#person",
      name: "Jianli Zhang",
      alternateName: ["张建立", "Zhang Jianli"],
      jobTitle: "Senior Partner",
      description:
        "Cross-border lawyer focusing on investment, mergers and acquisitions, financing, restructuring, corporate governance and complex commercial disputes.",
      affiliation: {
        "@type": "LegalService",
        "@id": "/#organization",
        name: "越南和义观达律师事务所",
      },
      knowsAbout: [
        "Cross-border investment",
        "Mergers and acquisitions",
        "Corporate finance",
        "Restructuring",
        "Commercial disputes",
      ],
    },
  };

  return (
    <>
      <JsonLd data={personSchema} />
      <section className="profile-hero">
        <div className="container profile-hero__grid">
          <SiteImage loading="eager" fetchPriority="high" src="/images/zhang-jianli-portrait.webp" alt="张建立律师" />
          <div>
            <p className="eyebrow eyebrow--light">JIANLI ZHANG · 张建立</p>
            <h1>
              <span>SENIOR PARTNER · TRANSACTIONS · DISPUTES</span>
              张建立律师
            </h1>
            <p className="profile-hero__lead">
              以二十余年中国律师执业经验支持跨境投资、并购、投融资、重组与复杂商事项目，重点承担中国端结构设计、谈判与跨法域协同。
            </p>
            <div className="profile-stats">
              <div>
                <strong>20+</strong>
                <span>中国律师执业经验</span>
              </div>
              <div>
                <strong>中 · 越</strong>
                <span>律师资格背景</span>
              </div>
              <div>
                <strong>中国端</strong>
                <span>交易结构与项目协同</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container content-grid">
          <div className="content-grid__aside">
            <p className="eyebrow">PROFESSIONAL PROFILE</p>
            <h2>重大跨境项目的中国端结构与协同</h2>
          </div>
          <div className="content-grid__body">
            <p>
              张建立律师是越南和义观达高级合伙人，拥有二十余年中国律师执业经验及美国学习经历。其工作重点包括跨境投资并购、境内外融资、收购重组、破产重整、公司治理及复杂商事争议。
            </p>
            <p>
              在越南相关项目中，张建立律师主要从中国端参与交易结构、重大合同、总部决策和跨法域协调；越南当地的持续沟通、程序执行及日常响应由河内团队负责。其角色不是“常驻越南律师”，网站也不以常驻越南作为宣传口径。
            </p>
            <h2>主要关注领域</h2>
            <ul>
              <li>中国企业对越南投资的境内决策、交易结构及治理安排；</li>
              <li>跨境并购、股权收购、资产交易与尽职调查统筹；</li>
              <li>境内外融资、担保、债务重组及破产重整；</li>
              <li>重大商务谈判、公司治理与复杂商事争议；</li>
              <li>中国律师、越南律师与财税顾问之间的项目协同。</li>
            </ul>
            <h2>服务边界</h2>
            <p>
              张建立律师根据项目需要参与越南业务，但不以长期常驻越南为定位。涉及越南法的正式意见与本地程序，由具备相应资格的专业人员依照正式委托安排提供。
            </p>
            <Link className="button button--dark" href="/contact">
              咨询跨境项目协同 <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
