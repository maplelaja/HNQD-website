import { contactAction } from "@/lib/a7s-events";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import "./contact.css";

export const metadata: Metadata = pageMetadata("/contact", {
 alternates: { canonical: "/contact", languages: { 'zh-CN': '/contact', vi: '/vi/lien-he' }, },
  title: "联系越南律师团队｜越南事务与AI法律解决方案",
  description:
    "与陈金林、刘锋律师讨论您的越南事务，联系越南律师团队；AI法律解决方案可单独邮件联系刘锋律师。首次联系请勿发送机密信息或附件。",
});

export default function ContactPage() {
  return (
    <>
      <section className="contact-intro">
        <div className="container">
          <p className="eyebrow">联系河内办公室</p>
          <h1>与陈金林、刘锋律师讨论您的越南事务</h1>
          <p className="contact-intro__lead">为在越南的中国企业家提供越南律师服务对接，以及投资、企业经营与争议解决法律支持。</p>
          <nav className="contact-intro__actions" aria-label="联系律师团队接洽越南事务">
            <a {...contactAction('zh', 'phone')} className="button button--dark" href={`tel:${site.phoneVietnam.replace(/\s/g, "")}`} data-contact-channel="phone">拨打越南电话</a>
            <a {...contactAction('zh', 'email')} className="button contact-intro__email" href={`mailto:${site.email}`} data-contact-channel="email">发送邮件</a>
          </nav>
          <p className="contact-intro__notice">首次联系请简述企业、事项和关键日期，请勿发送机密文件或附件。</p>
        </div>
      </section>
      <section className="content-section" aria-labelledby="ai-legal-contact">
        <div className="container">
          <h2 id="ai-legal-contact">与刘锋律师讨论您的AI法律解决方案</h2>
          <p>围绕法律研究、文档复核与知识管理，讨论适合团队的AI方案及客户自主控制数据的要求。具体功能与交付方式按项目评估和约定。</p>
          <a {...contactAction('zh', 'email', 'ai_legal')} className="button button--dark" href="mailto:Franc.f.LIU@Gmail.com" data-contact-channel="email" data-contact-purpose="ai-legal-solutions">发送邮件</a>
        </div>
      </section>
      <section className="content-section content-section--sand">
        <div className="container contact-grid">
          <article className="contact-card">
            <p className="eyebrow">LEGAL & BUSINESS MATTERS</p>
            <h2>法律与企业事项</h2>
            <p>
              适用于越南投资、公司设立、持续经营、并购融资、数据合规、劳动、争议及中国律所合作事项。
            </p>
            <div className="contact-list">
              <div>
                <span>联系人</span>
                <strong>陈金林律师</strong>
              </div>
              <div>
                <span>电子邮箱</span>
                <a {...contactAction('zh', 'email')} href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div>
                <span>越南电话</span>
                <a {...contactAction('zh', 'phone')} href={`tel:${site.phoneVietnam.replace(/\s/g, "")}`}>
                  {site.phoneVietnam}
                </a>
              </div>
              <div>
                <span>中国电话</span>
                <a {...contactAction('zh', 'phone')} href={`tel:${site.phoneChina.replace(/\s/g, "")}`}>
                  {site.phoneChina}
                </a>
              </div>
            </div>
            <div className="contact-notice">
              <strong>保密与委托提示</strong>
              <p>
                联系律所不会自动建立律师—客户关系。正式服务须完成利益冲突审查、服务范围确认与书面委托。未经确认请勿提交机密信息。
              </p>
            </div>
            <h3>首次联系后的安排</h3>
            <ol>
              <li>说明企业、涉及地区、事项类型与关键截止日期。</li>
              <li>完成利益冲突审查，确认能否受理以及所需资料。</li>
              <li>书面确认服务范围、商业安排和委托后开展工作。</li>
            </ol>
            <p>河内时间为 UTC+7，比北京时间晚一小时。具体沟通时间请与联系人约定；如有临近期限，请在首次联系时说明。</p>
          </article>

          <article className="contact-card">
            <p className="eyebrow">HANOI OFFICE</p>
            <h2>河内办公室</h2>
            <p>
              {site.vietnameseName}
              <br />
              {site.englishName}
            </p>
            <div className="contact-list">
              <div>
                <span>地址</span>
                <strong>{site.address}</strong>
              </div>
              <div>
                <span>建议提供</span>
                <strong>公司名称、网址、联系人职务、事项类型、涉及地区、关键截止日期</strong>
              </div>
              <div>
                <span>请勿提供</span>
                <strong>客户文件、个人数据、交易底稿或其他机密附件</strong>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

