import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FirmIdentity } from "@/components/FirmIdentity";

export const metadata: Metadata = pageMetadata("/about", {
 alternates: { canonical: "/about", languages: { 'zh-CN': '/about', vi: '/vi/gioi-thieu' }, },
  title: "关于我们",
  description:
    "了解越南和义观达律师事务所的在地服务方式、中越律师协同机制、发展历程与东南亚专业网络。",
});

const timeline = [
  {
    year: "2019",
    title: "开始持续深耕越南市场",
    text: "核心律师持续进入越南开展专业交流与项目服务，逐步建立与本地律师、仲裁、学术及跨专业机构的工作联系。",
  },
  {
    year: "2024",
    title: "越南实体获批设立并正式运营",
    text: "事务所经越南司法主管机关批准设立，办公室设于河内，形成长期在地工作的团队与交付机制。",
  },
  {
    year: "2025",
    title: "深化政府、贸易促进与专业机构交流",
    text: "围绕中越经贸投资、工业园区、新能源与跨境服务，与越南驻华机构、贸易促进机构及专业人士持续交流。",
  },
  {
    year: "2026",
    title: "企业培训、国别研讨与区域网络并行",
    text: "面向大型企业开展越南法与财税培训，参加跨境投资研讨，并继续连接印度尼西亚等东南亚专业机构。",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT HNQD VIETNAM"
        title="本地律师的在地能力，中国团队的跨境理解。"
        lead="我们希望成为企业管理层和中国合作律所在越南可以长期依赖的专业团队：把客户目标翻译成越南当地可执行的方案，并对实施过程持续负责。"
        meta="页面更新：2026年11月21日；活动年份按原记录保留"
      />

      <FirmIdentity />
      <section className="content-section content-section--sand">
        <div className="container content-grid">
          <div className="content-grid__aside">
            <p className="eyebrow">WHY VIETNAM</p>
            <h2>越南不仅是经营所在地，也是区域连接点</h2>
          </div>
          <div className="content-grid__body">
            <p>
              越南的价值，不应仅被概括为土地、劳动力或人口红利。它位于东盟关键位置，与中国经贸联系紧密，并通过区域和双边经贸安排连接主要市场。对跨境投资者而言，越南既是经营所在地，也是供应链、贸易和资本流动的重要连接点。
            </p>
            <p>
              因此，我们关注的不只是企业设立或单一交易，而是中国企业在跨境分工、供应链协同、投资合作与长期经营中的法律、合规和商业需求。涉及法规、政策、数据或市场事实的具体表述，应以发布时可核验的权威资料为准。
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container content-grid">
          <div className="content-grid__aside">
            <p className="eyebrow">OUR POSITION</p>
            <h2>扎根越南，连接中国资源，以国际标准工作。</h2>
          </div>
          <div className="content-grid__body">
            <p>
              中国企业进入越南，面对的往往不是一个孤立问题，而是投资准入、选址、公司设立、税务与资金、劳动、数据、供应链、合同和政府程序同时发生。律所的价值，在于把这些问题放进同一张决策地图。
            </p>
            <p>
              越南和义观达由中国律师与越南律师组成服务团队。中方律师负责理解中国企业的决策方式、项目目标与中文沟通；越南律师负责越南法核验、越文文件、本地程序以及依法应由越南律师办理的事项。
            </p>
            <p>
              跨境经营的基础不仅是商业机会，更是对规则的理解、设计与执行。我们从客户的具体业务目标出发，兼顾法律、商业、财税及执行层面的协调，协助识别风险、搭建路径并推动方案落地；在客户需要时，也协助组织与协调相应的越南专业服务资源。
            </p>

            <div className="fact-grid">
              <article className="fact-card">
                <span>01</span>
                <h3>正式许可</h3>
                <p>越南实体经司法主管机关批准设立，公开表述以可核验登记与执业信息为准。</p>
              </article>
              <article className="fact-card">
                <span>02</span>
                <h3>持续在地</h3>
                <p>团队在河内长期工作，不以短期出差或简单转包代替本地交付。</p>
              </article>
              <article className="fact-card">
                <span>03</span>
                <h3>共同判断</h3>
                <p>中越律师共同分析、共同执行，减少跨语言和跨专业的信息损耗。</p>
              </article>
            </div>

            <h2>我们如何理解“关系”与“专业”</h2>
            <p>
              本地网络可以帮助项目更快找到正确入口、理解真实执行环境并组织跨专业协作，但不能替代法律分析、正式程序或主管机关决定。对不确定、存在地区差异或需要进一步确认的问题，我们会明确标示假设与边界。
            </p>
          </div>
        </div>
      </section>

      <section className="content-section content-section--sand">
        <div className="container content-grid">
          <div className="content-grid__aside">
            <p className="eyebrow">MILESTONES</p>
            <h2>从越南项目经验到稳定的在地交付体系</h2>
          </div>
          <div className="content-grid__body">
            <div className="timeline">
              {timeline.map((item) => (
                <article className="timeline-item" key={item.year}>
                  <strong>{item.year}</strong>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="content-section" id="activities">
        <div className="container section-heading">
          <div>
            <p className="eyebrow">RECENT EXCHANGES</p>
            <h2>近期专业交流</h2>
          </div>
        </div>
        <div className="container activity-grid">
          <article className="activity-card">
            <SiteImage
              src="/images/enterprise-exchange-hanoi.webp"
              alt="企业代表在越南和义观达河内办公室交流"
            />
            <div>
              <time>2026 · HANOI</time>
              <h3>企业代表到访河内办公室</h3>
              <p>围绕越南经营环境、项目落地及企业服务需求进行工作交流。</p>
            </div>
          </article>
          <article className="activity-card">
            <SiteImage
              src="/images/regional-network-abnr.webp"
              alt="越南和义观达团队拜访印度尼西亚ABNR律师事务所"
            />
            <div>
              <time>2026 · JAKARTA</time>
              <h3>拜访印度尼西亚ABNR律师事务所</h3>
              <p>持续构建以越南为核心、覆盖东南亚的跨境项目协作网络。</p>
            </div>
          </article>
          <article className="activity-card">
            <SiteImage
              src="/images/southeast-asia-usc.webp"
              alt="陈金林律师与刘锋律师参加印度尼西亚USC校友活动"
            />
            <div>
              <time>2026 · INDONESIA</time>
              <h3>连接国际校友与商业社群</h3>
              <p>通过真实专业关系拓展企业、学术和跨境合作的长期连接。</p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
