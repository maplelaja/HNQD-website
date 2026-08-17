import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "张黄娥律师、法学博士｜越南法律与投资法研究",
  description: "张黄娥律师系中正大学法学博士，现任河内国家大学所属法律大学讲师、硕士生导师，关注越南法律体系、民商法与投资法。",
  alternates: { canonical: "/professionals/zhang-huange", languages: { "zh-CN": "/professionals/zhang-huange", vi: "/vi/chuyen-gia/zhang-huange" } },
};

export default function ZhangHuangePage() {
  const schema = { "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", "@id": "/professionals/zhang-huange/#person", name: "Zhang Huang'e", alternateName: ["张黄娥"], jobTitle: "Vietnam Law and Academic Advisor", affiliation: { "@type": "LegalService", "@id": "/#organization", name: "越南和义观达律师事务所" }, knowsAbout: ["Vietnamese law", "Civil and commercial law", "Investment law", "Legal education"] } };
  return <><JsonLd data={schema} /><section className="profile-hero profile-hero--monogram"><div className="container profile-hero__grid"><div className="profile-monogram" aria-hidden="true">张</div><div><p className="eyebrow eyebrow--light">ZHANG HUANG&apos;E · 张黄娥</p><h1><span>VIETNAM LAW · ACADEMIC ADVISOR</span>张黄娥律师、法学博士</h1><p className="profile-hero__lead">以越南本地法学研究、教学与专业资源连接，支持事务所深化对越南法律体系、司法实务与投资环境的理解。</p><div className="profile-stats"><div><strong>法学博士</strong><span>中正大学</span></div><div><strong>讲师</strong><span>河内国家大学所属法律大学</span></div><div><strong>硕导</strong><span>法律研究与人才培养</span></div></div></div></div></section><section className="content-section"><div className="container content-grid"><aside className="content-grid__aside"><p className="eyebrow">PROFESSIONAL PROFILE</p><h2>连接越南法学研究、本地实践与跨境项目</h2></aside><div className="content-grid__body"><p>张黄娥律师系中正大学法学博士，现任河内国家大学所属法律大学讲师、硕士生导师，长期深耕越南法学领域。</p><p>作为越南本土法学学者，她对越南法律体系、司法实务及法学界专业资源具有深入了解，可为事务所在越南的本地化运营、法律研究、专业协作和人才培养提供支持。</p><h2>主要关注领域</h2><ul><li>越南法律体系及司法实务研究；</li><li>越南民商法与投资法；</li><li>跨境项目中的本地法律研究支持；</li><li>越南法学界资源连接与专业人才培养。</li></ul><Link className="button button--dark" href="/contact">联系项目团队 <span aria-hidden="true">↗</span></Link></div></div></section></>;
}
