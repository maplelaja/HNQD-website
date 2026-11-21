import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import shareImage from "@/lib/share-image.json";
import { ArticleNextSteps, ArticleSources } from "@/components/ArticleNextSteps";
import { articleSources } from "@/lib/article-sources";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/insights/vietnam-foreign-employee-permit-residency", {
 alternates: { canonical: "/insights/vietnam-foreign-employee-permit-residency",  },
  title: "在越南派驻中国员工：工作许可、豁免程序、签证与居留如何同步安排",
  description:
    "面向在越经营企业的外籍员工合规框架：先判断岗位和资格，再协调工作许可或豁免、劳动关系、签证居留与持续维护。",
});

export default function ForeignEmployeePermitResidencyArticle() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_ORIGIN}/insights/vietnam-foreign-employee-permit-residency#article`,
    url: `${SITE_ORIGIN}/insights/vietnam-foreign-employee-permit-residency`,
    mainEntityOfPage: `${SITE_ORIGIN}/insights/vietnam-foreign-employee-permit-residency`,
    image: `${SITE_ORIGIN}${shareImage.url}`,
    headline: "在越南派驻中国员工：工作许可、豁免程序、签证与居留如何同步安排",
    inLanguage: "zh-CN",
    datePublished: "2026-07-27",
    dateModified: "2026-11-21",
    author: {
      "@type": "Person",
      name: "陈金林律师",
      "@id": `${SITE_ORIGIN}/professionals/chen-jinlin/#person`,
      url: `${SITE_ORIGIN}/professionals/chen-jinlin`,
    },
    publisher: {
      "@type": "LegalService",
      name: "越南和义观达律师事务所",
    },
  };

  return (
    <>
      <JsonLd data={article} />
      <PageHero
        eyebrow="合规经营 · 人员派驻"
        title="在越南派驻中国员工：工作许可、豁免程序、签证与居留如何同步安排"
        lead="外派员工管理不是只办一份工作许可。岗位性质、资格材料、企业项目、劳动关系、签证居留和后续变更，必须按同一条时间线推进。"
        meta="作者：陈金林律师 · 发布及核验：2026年7月27日"
      />
      <article className="article-shell">
        <div className="article-meta">
          <div>
            <span>司法辖区</span>
            <strong>越南</strong>
          </div>
          <div>
            <span>适用对象</span>
            <strong>派驻或聘用外籍员工的企业</strong>
          </div>
          <div>
            <span>内容类型</span>
            <strong>劳动与出入境协同</strong>
          </div>
          <div>
            <span>原文核验</span>
            <strong>2026-07-27</strong>
          </div>
        </div>
        <div className="article-body">
          <p>
            很多企业在员工抵达越南后才开始准备文件，导致项目启动、职位安排和居留计划彼此冲突。更稳妥的做法，是在任命、入境和实际到岗前，先把外籍员工的工作性质、雇主或接收主体、资格证明、许可路径与居留安排串起来。越南现行外籍员工规则已由2025年发布的第219/2025/NĐ-CP号法令规范，具体材料与程序应按届时有效要求办理。
          </p>

          <h2>一、先判断员工以什么法律身份在越南工作</h2>
          <p>
            不同职位、派驻方式、集团关系和在越工作内容，可能对应工作许可、工作许可豁免及其他不同安排。不能仅以“商务访问”“短期支持”或员工在中国的职务名称来替代实质判断。企业需要清楚说明员工在越南实际承担的工作、管理关系、工作地点及预计期间。
          </p>

          <h2>二、让岗位说明与资格证据相互支持</h2>
          <p>
            岗位的管理职责、专业性质或技术要求，应与学历、专业经历、任命文件及集团内部关系等材料形成一致的证据链。最常见的问题不是缺少某一份材料，而是岗位描述过于笼统，或材料之间无法解释员工为何适合在越南担任该职位。
          </p>

          <h2>三、同步处理企业端前提条件</h2>
          <p>
            企业自身的设立状态、项目文件、岗位需求、用工计划和授权安排，通常会影响外籍人员手续。项目尚未具备实际运营基础、职位与公司登记事项不一致，或由错误主体提出申请，都会增加补正与延误风险。人员方案应与公司设立、开业、生产或服务上线计划同步更新。
          </p>

          <h2>四、不要把工作许可与签证、居留割裂处理</h2>
          <p>
            员工能否在越南从事工作，与其出入境、签证和居留身份并非同一个问题。工作资格路径确定后，还应逐项核对入境目的、签证安排、临时居留、住所申报、护照有效期、随行家属及文件到期日。人力资源、行政和法务应使用同一份到期日与变更事件清单。
          </p>

          <h2>五、把“变更”当作持续合规事件</h2>
          <p>
            职位、工作地点、雇主或接收主体、护照信息、期限和实际工作内容发生变化时，不应只在内部人事系统中更新。企业应先评估这些事实变化是否影响既有许可、豁免、劳动文件或居留安排，并在适用时完成必要的程序和留档。
          </p>

          <div className="article-note">
            <strong>建议建立外派员工档案卡：</strong>
            <p>
              对每位员工集中记录：岗位与职责、用工或派驻关系、许可或豁免依据、签证与居留状态、关键证明文件、到期日、住所登记、变更触发点及内部责任人。它应服务于业务连续性，而不仅是行政归档。
            </p>
          </div>

          <h2>资料来源与适用边界</h2>
          <p>
            本文根据陈金林律师微信公众号文章《全解：中国人在越南办理工作许可证和居留证》整理改写，并根据越南政府法库发布的第219/2025/NĐ-CP号法令作时效核验。原文中可能随主管机关要求变化的操作细节及个人联络信息未予转载。
          </p>
          <p>
            本文为一般信息分享，不构成对个人或企业的移民、劳动或税务意见。每位外籍员工的岗位、国籍、入境记录、资格材料、雇佣关系及企业项目情况均应单独核验。
          </p>
          <ArticleSources sources={articleSources.workPermit} />
          <ArticleNextSteps
            context="如果员工即将赴越、岗位或雇主发生变化，或许可与居留临近到期，可先整理岗位、派驻关系、工作地点和关键日期。"
            service={{"href":"/services/vietnam-employment","label":"了解越南劳动用工与外派人员服务"}}
            related={[{"href":"/insights/vietnam-internal-labor-regulations","label":"延伸阅读：劳动内规与本地管理程序"},{"href":"/insights/vietnam-foreign-investment-establishment","label":"延伸阅读：项目设立与用工前提如何衔接"}]}
            contactLabel="咨询中国员工赴越派驻与用工安排"
          />
        </div>
      </article>
    </>
  );
}
