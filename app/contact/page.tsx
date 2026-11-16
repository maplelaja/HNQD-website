import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/contact", {
 alternates: { canonical: "/contact", languages: { 'zh-CN': '/contact', vi: '/vi/lien-he' }, },
  title: "联系越南和义观达",
  description:
    "联系越南和义观达律师事务所河内办公室。首次联系请提供企业、事项类型和关键时间节点，请勿发送机密信息或附件。",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="从一次清晰的事项研判开始。"
        lead="首次联系请简要说明企业、业务所在地、事项类型与关键时间节点。请勿发送机密信息、客户文件或附件。"
      />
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
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div>
                <span>越南电话</span>
                <a href={`tel:${site.phoneVietnam.replace(/\s/g, "")}`}>
                  {site.phoneVietnam}
                </a>
              </div>
              <div>
                <span>中国电话</span>
                <a href={`tel:${site.phoneChina.replace(/\s/g, "")}`}>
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

