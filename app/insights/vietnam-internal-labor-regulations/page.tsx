import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import shareImage from "@/lib/share-image.json";
import { ArticleNextSteps, ArticleSources } from "@/components/ArticleNextSteps";
import { articleSources } from "@/lib/article-sources";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/insights/vietnam-internal-labor-regulations", {
 alternates: { canonical: "/insights/vietnam-internal-labor-regulations",  },
  title: "越南劳动内规：为什么中文版员工手册不能替代可执行的本地内规",
  description:
    "中国企业在越南建立劳动内规时，应如何处理法定内容、员工代表意见、登记或备案、发布送达、双语版本与纪律执行证据。",
});

export default function InternalLaborRegulationsArticle() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_ORIGIN}/insights/vietnam-internal-labor-regulations#article`,
    url: `${SITE_ORIGIN}/insights/vietnam-internal-labor-regulations`,
    mainEntityOfPage: `${SITE_ORIGIN}/insights/vietnam-internal-labor-regulations`,
    image: `${SITE_ORIGIN}${shareImage.url}`,
    headline: "越南劳动内规：为什么中文版员工手册不能替代可执行的本地内规",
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
        eyebrow="合规经营 · 劳动管理"
        title="越南劳动内规：为什么中文版员工手册不能替代可执行的本地内规"
        lead="劳动内规不是总部制度的翻译稿。它既是日常管理工具，也是发生纪律、保密、财产损失或劳动争议时的证据与程序基础。"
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
            <strong>在越雇佣员工的企业</strong>
          </div>
          <div>
            <span>内容类型</span>
            <strong>劳动合规与争议预防</strong>
          </div>
          <div>
            <span>原文核验</span>
            <strong>2026-07-27</strong>
          </div>
        </div>
        <div className="article-body">
          <p>
            中国总部常有成熟的员工手册、审批制度和处罚规则，但直接翻译后在越南使用，未必能成为可依赖的劳动管理依据。越南《劳动法典（2019）》要求用人单位发布劳动内规；达到法定用工规模时，内规须采用书面形式，并对内容、员工代表意见、登记及公布作出要求。企业应把它视为本地劳动治理的一部分，而非行政附件。
          </p>

          <h2>一、内规应先服务于真实的管理场景</h2>
          <p>
            一份可执行的内规，应覆盖企业实际会遇到的问题：工作时间与休息、工作场所秩序、职业安全卫生、职场性骚扰防治、财产与商业秘密保护、岗位调整、违纪行为、纪律处理、物质责任及有权处理纪律事项的主体。只有在制度文字与岗位、流程、系统权限相匹配时，后续管理才有事实基础。
          </p>

          <h2>二、纪律条款必须具体、合法并可证明</h2>
          <p>
            “严重违纪”“损害公司利益”等抽象表述，难以替代对行为、适用范围、处理方式和程序的清晰规定。企业也不能以不符合劳动法的罚款、任意扣减报酬或强制加班等方式解决管理问题。设计纪律条款时，应同时考虑证据来源、调查权限、员工陈述机会和书面记录，而不是只列出结果。
          </p>

          <h2>三、保密、数据和财产保护需要与其他文件联动</h2>
          <p>
            内规可以建立员工的基础行为义务，但不能替代保密协议、知识产权安排、数据权限制度、设备领用记录和离职交接。涉及研发、客户信息、源代码、报价或个人数据的企业，应将劳动内规与岗位权限、IT日志、劳动合同附件和供应商管理机制一并设计。
          </p>

          <h2>四、过程与送达同样重要</h2>
          <p>
            本地内规的形成、征求员工代表意见、向主管机关办理适用程序、向员工通知与在工作场所公示，都是其可执行性的一部分。公司应保存版本记录、意见与回应、提交材料、收悉或培训记录，并在组织、岗位或法律规则变化后安排复核。仅把文件存放在共享盘中，通常不能证明员工已被有效告知。
          </p>

          <h2>五、中越双语版本要明确版本控制</h2>
          <p>
            为便于总部理解，可准备中文辅助版本；但用于越南劳动管理和对外程序的文本必须符合当地语言和法律要求。企业应明确哪个版本用于对外与现场执行、谁有权修改、如何编号、生效后如何同步翻译，并确保劳动合同、集体协商文件和员工手册之间没有相互矛盾。
          </p>

          <div className="article-note">
            <strong>管理层核验问题：</strong>
            <p>
              如果明天发生严重违纪、商业秘密泄露或员工拒绝岗位安排，公司能否从一套连续文件中证明：规则存在、员工被告知、事实被记录、处理者有权限、程序符合要求？若答案不确定，内规项目就尚未完成。
            </p>
          </div>

          <h2>资料来源与适用边界</h2>
          <p>
            本文根据陈金林律师微信公众号文章《内部劳动规则（中越双语版）》整理改写，并依据《越南劳动法典（45/2019/QH14）》第118条及相关公开法规作一般性核验。行业特别规则、企业规模、员工代表组织状况和地方主管机关实践，可能影响具体操作。
          </p>
          <p>
            本文仅作一般信息分享，不构成劳动争议、解雇、纪律处分或员工手册项目的专项法律意见。实施前应基于企业实际用工、现有合同、集体协商安排和届时有效法规进行审查。
          </p>
          <ArticleSources sources={articleSources.laborRules} />
          <ArticleNextSteps
            context="准备发布或调整员工手册、处理违纪或商业秘密问题时，可先说明实际用工、现有制度版本和处理期限。"
            service={{"href":"/services/vietnam-employment","label":"了解越南劳动用工与劳动内规服务"}}
            related={[{"href":"/insights/vietnam-foreign-employee-permit-residency","label":"延伸阅读：外籍员工许可与持续管理"},{"href":"/insights/vietnam-data-compliance","label":"延伸阅读：员工数据、权限与治理证据"},{"href":"/services/vietnam-commercial-disputes","label":"了解涉及合同履行与商业秘密的商事争议服务"}]}
            contactLabel="咨询越南劳动内规与用工管理事项"
          />
        </div>
      </article>
    </>
  );
}
