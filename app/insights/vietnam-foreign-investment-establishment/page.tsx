import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import shareImage from "@/lib/share-image.json";
import { ArticleNextSteps, ArticleSources } from "@/components/ArticleNextSteps";
import { articleSources } from "@/lib/article-sources";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/insights/vietnam-foreign-investment-establishment", {
 alternates: { canonical: "/insights/vietnam-foreign-investment-establishment",  },
  title: "在越设立外资企业：先把资料、项目和许可顺序放进同一张清单",
  description:
    "中国企业在越南设立外资企业时，如何把投资者资料、项目方案、场地、行业许可与公司设立安排放进同一条决策链。",
});

export default function ForeignInvestmentEstablishmentArticle() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_ORIGIN}/insights/vietnam-foreign-investment-establishment#article`,
    url: `${SITE_ORIGIN}/insights/vietnam-foreign-investment-establishment`,
    mainEntityOfPage: `${SITE_ORIGIN}/insights/vietnam-foreign-investment-establishment`,
    image: `${SITE_ORIGIN}${shareImage.url}`,
    headline: "在越设立外资企业：先把资料、项目和许可顺序放进同一张清单",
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
        eyebrow="市场进入 · 设立实务"
        title="在越设立外资企业：先把资料、项目和许可顺序放进同一张清单"
        lead="公司注册不是一张表格的工作。投资者身份、项目内容、场地、行业许可、资金和治理安排如果没有同步设计，后续补救往往更慢、更难。"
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
            <strong>拟在越投资的企业及投资人</strong>
          </div>
          <div>
            <span>内容类型</span>
            <strong>市场进入准备框架</strong>
          </div>
          <div>
            <span>原文核验</span>
            <strong>2026-07-27</strong>
          </div>
        </div>
        <div className="article-body">
          <p>
            企业常把“设立越南公司”理解为单一的登记流程。对外国投资者而言，更准确的理解是：先确认项目能否按拟定方式落地，再让投资、公司、税务、劳动和行业许可文件彼此衔接。越南《投资法》对外国投资者项目的投资登记安排作出规定；具体路径仍会因行业、地点、项目规模和投资者结构而不同。
          </p>

          <h2>一、先定义项目，而不是先选择公司名称</h2>
          <p>
            管理层应先写清项目的商业目标、计划活动、产品或服务、预计规模、地点、客户与供应链假设。特别是经营范围、实际业务模式和许可证要求，不能只凭中国公司既有的经营表述直接复制。法律上可以设立某一主体，并不必然表示拟开展的全部业务已经具备准入条件。
          </p>

          <h2>二、把投资者资料和项目资料分开准备</h2>
          <p>
            投资者一侧通常需要能够说明主体身份、授权链、注册信息及资金能力的材料；项目一侧则需要说明投资者拟在越南做什么、在哪里做、以何种资本与节奏推进。两类材料必须相互一致：股东、出资、项目目标、场地和授权文件出现不一致，往往会在审查或后续银行、税务、许可环节被放大。
          </p>

          <h2>三、先核对场地和行业条件，再承诺固定资产投入</h2>
          <p>
            对生产、仓储、零售、教育、医疗、餐饮、物流、建设等项目，场地属性、园区规则、消防、环保、建设及行业许可可能共同决定项目能否按计划运营。签署长期租赁、采购设备或向客户作出交付承诺前，应将场地文件、地方执行口径与许可顺序放入同一份核验清单。
          </p>

          <h2>四、将投资登记、企业登记与后续运营动作连成一条线</h2>
          <p>
            外国投资项目通常涉及投资登记；设立公司后，还需要围绕公司治理、印章与授权、银行及资本安排、税务登记、劳动用工和行业许可继续完成运营准备。应由同一项目负责人管理文件版本、前提条件、责任人和关键日期，避免“证照已出、业务仍无法启动”的断层。
          </p>

          <h2>五、不要把治理与资金问题留到设立之后</h2>
          <p>
            公司章程、法定代表人安排、签约授权、印章与账户权限、出资计划、关联交易和总部审批机制，应与实际运营模式相匹配。尤其在合资、代持敏感安排、集团资金支持或需要后续融资的项目中，设立文件是风险分配的一部分，而非纯行政文件。
          </p>

          <div className="article-note">
            <strong>建议形成的管理层底稿：</strong>
            <p>
              在递交任何申请前，形成一页“项目基础事实表”：投资者与控制结构、业务活动、地点、经营范围、预计投入、资金来源、人员安排、需取得的许可、关键合同及不可接受风险。此表应成为中越团队共同使用的版本源。
            </p>
          </div>

          <h2>资料来源与适用边界</h2>
          <p>
            本文根据陈金林律师微信公众号文章《在越设立外资企业的信息材料及流程和程序》整理改写。原文核验日期见上方；本次补充官方来源，并将投资法引用更新为《投资法（143/2025/QH15）》。其第51—52条涉及生效、旧法替代与过渡安排，历史项目不能只凭旧法或新法名称直接判断适用规则。具体项目仍须按行业、地点、申请及实施时间核对届时有效法规和主管机关要求。
          </p>
          <p>
            本文仅作一般信息分享，不构成针对任何项目的法律、税务、投资或商业意见，也不替代对行业准入、土地场地、投资者身份及地方实践的专项核验。
          </p>
          <ArticleSources sources={articleSources.investment} editNote="补充法源、更新投资法引用与相关阅读" />
          <ArticleNextSteps
            context="准备设立公司或启动项目时，可先说明投资者、行业、拟选场地和时间节点，识别应当先核验的条件与资料。"
            service={{"href":"/services/vietnam-company-establishment","label":"了解越南公司设立与投资落地服务"}}
            related={[{"href":"/insights/vietnam-market-entry-decision-sequence","label":"延伸阅读：进入越南前的七个管理层问题"},{"href":"/insights/vietnam-foreign-employee-permit-residency","label":"延伸阅读：让公司筹备与员工派驻同步推进"}]}
            contactLabel="咨询越南公司设立的前期准备"
          />
        </div>
      </article>
    </>
  );
}
