import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import shareImage from "@/lib/share-image.json";
import { ArticleNextSteps, ArticleSources } from "@/components/ArticleNextSteps";
import { articleSources } from "@/lib/article-sources";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/insights/vietnam-data-compliance", {
 alternates: { canonical: "/insights/vietnam-data-compliance",  },
  title: "越南数据项目为什么必须从业务场景出发",
  description:
    "越南数据合规的业务场景方法：识别数据流、角色、目的、跨境位置、供应商与生命周期，再确定规则和文件。",
});

export default function DataComplianceArticle() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_ORIGIN}/insights/vietnam-data-compliance#article`,
    url: `${SITE_ORIGIN}/insights/vietnam-data-compliance`,
    mainEntityOfPage: `${SITE_ORIGIN}/insights/vietnam-data-compliance`,
    image: `${SITE_ORIGIN}${shareImage.url}`,
    headline: "越南数据项目为什么必须从业务场景出发",
    inLanguage: "zh-CN",
    datePublished: "2026-07-24",
    dateModified: "2026-11-21",
    author: {
      "@type": "Organization",
      name: "越南和义观达律师事务所",
      "@id": `${SITE_ORIGIN}/#organization`,
      url: `${SITE_ORIGIN}/about`,
    },
  };

  return (
    <>
      <JsonLd data={article} />
      <PageHero
        eyebrow="HNQD越南数据法观察"
        title="越南数据项目为什么必须从业务场景出发"
        lead="合规清单不能替代数据地图。先理解员工、消费者、供应商、系统与跨境链条，再确定责任、规则和文件。"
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
            <strong>在越经营企业</strong>
          </div>
          <div>
            <span>内容类型</span>
            <strong>数据治理方法</strong>
          </div>
          <div>
            <span>原文核验</span>
            <strong>2026-07-24</strong>
          </div>
        </div>
        <div className="article-body">
          <p>
            数据合规经常从寻找一套隐私政策或同意书开始。问题在于，同一家公司可能同时处理员工考勤、消费者注册、供应商联系人、监控录像、跨境集团系统和并购数据室。业务场景不同，责任主体、处理目的、数据位置和风险也不同。
          </p>

          <h2>第一步：按场景画出数据流</h2>
          <p>
            每个场景至少应回答：谁收集、收集什么、为何使用、存放在哪里、谁可以访问、是否跨境、与谁共享、保留多久以及如何删除。没有这张地图，文件往往与真实系统不一致。
          </p>

          <h2>第二步：区分企业在数据链条中的角色</h2>
          <p>
            集团总部、越南子公司、SaaS供应商、人力资源服务商、电商平台与物流商可能分别决定目的、执行处理或共同参与。合同和内部责任必须与实际角色一致。
          </p>

          <h2>第三步：把跨境传输拆成具体路径</h2>
          <p>
            “数据上云”并不是足够精确的描述。应明确服务器、备份、远程访问、集团报表、技术支持和第三方子处理者的位置及访问方式，再判断适用要求。
          </p>

          <h2>第四步：建立可证明的治理证据</h2>
          <ul>
            <li>业务场景与数据资产清单；</li>
            <li>角色、责任人与审批链；</li>
            <li>通知、同意、合同与内部制度；</li>
            <li>供应商尽调与跨境安排；</li>
            <li>访问、保留、删除和事件响应记录；</li>
            <li>规则变更与文件更新日志。</li>
          </ul>

          <div className="article-note">
            <strong>AI项目的额外问题：</strong>
            <p>
              还应核对训练或提示数据、模型供应商、输出用途、人工复核、权限、日志、知识产权以及模型是否把信息用于进一步训练。
            </p>
          </div>

          <p>
            越南数据与个人信息规则处于持续发展中。本文提供治理方法，不代替根据具体数据、行业、系统、传输路径和届时有效法律进行的专项审查。
          </p>
          <ArticleSources sources={articleSources.officialLookup} />
          <ArticleNextSteps
            context="如果集团系统、员工或客户数据涉及越南业务，可先整理数据流、使用目的、访问方与跨境路径，再讨论需要核验的责任和文件。"
            service={{"href":"/services#compliance-operations","label":"查看越南经营合规与数据事项服务"}}
            related={[{"href":"/insights/vietnam-internal-labor-regulations","label":"延伸阅读：劳动内规如何衔接保密、数据与权限管理"}]}
            contactLabel="咨询越南业务的数据合规事项"
          />
        </div>
      </article>
    </>
  );
}
