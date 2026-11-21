import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import shareImage from "@/lib/share-image.json";
import { ArticleNextSteps, ArticleSources } from "@/components/ArticleNextSteps";
import { articleSources } from "@/lib/article-sources";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/insights/vietnam-market-entry-decision-sequence", {
 alternates: { canonical: "/insights/vietnam-market-entry-decision-sequence",  },
  title: "进入越南前，管理层应先回答的七个问题",
  description:
    "中国企业进入越南的管理层决策顺序：商业目标、准入、地点、控制、资金、团队与退出。",
});

export default function MarketEntryArticle() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_ORIGIN}/insights/vietnam-market-entry-decision-sequence#article`,
    url: `${SITE_ORIGIN}/insights/vietnam-market-entry-decision-sequence`,
    mainEntityOfPage: `${SITE_ORIGIN}/insights/vietnam-market-entry-decision-sequence`,
    image: `${SITE_ORIGIN}${shareImage.url}`,
    headline: "进入越南前，管理层应先回答的七个问题",
    inLanguage: "zh-CN",
    datePublished: "2026-07-24",
    dateModified: "2026-11-21",
    author: {
      "@type": "Organization",
      name: "越南和义观达律师事务所",
      "@id": `${SITE_ORIGIN}/#organization`,
      url: `${SITE_ORIGIN}/about`,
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
        eyebrow="越南经营者案头书"
        title="进入越南前，管理层应先回答的七个问题"
        lead="公司设立不是项目的第一步。真正的第一步，是把商业目标、法律路径、资金、控制和退出放进同一套决策顺序。"
        meta="作者：越南和义观达律师事务所 · 发布及核验：2026年7月24日"
      />
      <article className="article-shell">
        <div className="article-meta">
          <div>
            <span>司法辖区</span>
            <strong>越南</strong>
          </div>
          <div>
            <span>适用对象</span>
            <strong>拟赴越南投资企业</strong>
          </div>
          <div>
            <span>内容类型</span>
            <strong>管理层决策框架</strong>
          </div>
          <div>
            <span>原文核验</span>
            <strong>2026-07-24</strong>
          </div>
        </div>
        <div className="article-body">
          <p>
            很多企业从“注册什么公司、需要多久”开始讨论越南项目。这个顺序容易把设立手续误当成商业决策。更稳健的做法，是先回答七个相互关联的问题，再让法律、财税与执行团队据此设计方案。
          </p>

          <h2>一、企业为什么进入越南？</h2>
          <p>
            是服务当地市场、承接中国供应链、满足客户本地化要求、利用贸易协定，还是建设区域生产基地？不同目标会改变地点、经营范围、投资规模、合同关系和管理模式。
          </p>

          <h2>二、行业准入与许可是否支持目标模式？</h2>
          <p>
            不应只确认“外资能否进入”，还要核对经营范围、条件经营行业、前置审批、外资比例、专业人员和后续许可。法律上可设立，不等于商业模式可以完整落地。
          </p>

          <h2>三、地点选择与法律条件是否一致？</h2>
          <p>
            工业园区、土地厂房、建设条件、基础设施、劳动力、物流和地方执行环境会共同影响项目。选址尽调应与业务计划、产能和供应链验证同步。
          </p>

          <h2>四、总部如何保持有效控制？</h2>
          <p>
            股权比例只是控制的一部分。章程、法定代表人、董事会、授权、印章、银行账户、合同签署和内部审批需要形成闭环，并与越南公司日常运营相匹配。
          </p>

          <h2>五、资金如何进入、使用并退出？</h2>
          <p>
            注册资本、项目资金、股东贷款、银行融资、担保、关联交易、税务与利润汇回应在设立前共同规划。只看初始设立成本，可能把问题留到运营和退出阶段。
          </p>

          <h2>六、谁来运营这家公司？</h2>
          <p>
            中方派驻、本地管理层、劳动合同、工作许可、薪酬税务、数据权限和业务连续性都需要明确。组织和人员方案应早于大规模招聘或派驻。
          </p>

          <h2>七、如果计划变化，企业如何保留选择？</h2>
          <p>
            股东分歧、政策变化、客户流失、扩产、并购或退出都可能发生。交易文件、治理机制和项目结构应预留增资、转让、重组、清算与争议处理的路径。
          </p>

          <div className="article-note">
            <strong>管理层输出物：</strong>
            <p>
              在聘请专业团队前，建议形成一页项目决策说明：商业目标、计划活动、地点、股东与控制、资金、人员、关键日期、已知假设和不可接受风险。
            </p>
          </div>

          <p>
            本文为一般决策框架，不构成针对具体项目的法律、税务或投资意见。越南项目应根据具体行业、地点、投资者身份、届时有效法律及主管机关实践另行核验。
          </p>
          <ArticleSources sources={articleSources.investment} />
          <ArticleNextSteps
            context="在确定越南项目的行业、股东、地点和资金安排后，可把七个问题整理成项目事实表，用于讨论准入和落地步骤。"
            service={{"href":"/services/vietnam-company-establishment","label":"了解越南公司设立与投资落地服务"}}
            related={[{"href":"/insights/vietnam-foreign-investment-establishment","label":"延伸阅读：设立外资企业的资料与许可准备"},{"href":"/insights/vietnam-foreign-employee-permit-residency","label":"延伸阅读：中国员工的派驻与工作许可安排"}]}
            contactLabel="咨询越南投资与公司设立事项"
          />
        </div>
      </article>
    </>
  );
}

